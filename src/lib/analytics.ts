import { getMatchDateKey, getMatchFullDayLabel, getYesterdayDateKey } from "@/lib/data/calendar";
import {
  buildResolvedBracketById,
  getMatchSides,
  toResultsMap,
} from "@/lib/data/match-display";
import { resolveBracket } from "@/lib/data/knockout-resolve";
import { MATCHES, STAGES, TEAMS, compareMatchIdsByKickoff, compareMatchIdsByKickoffDesc, compareMatchesByKickoff, getMatchKickoffMs, type Match, type Stage } from "@/lib/data/matches";
import { PLAYERS } from "@/lib/data/players";
import {
  getBets,
  getMatchResults,
  getSpecialResults,
  getUsers,
  type Bet,
  type User,
} from "@/lib/store";
import { dedupeByKey, supabase, fetchAllPages } from "@/lib/supabase";
import {
  ACTIVE_SPECIAL_CATEGORIES,
  assignCompetitionRanks,
  compareRankingByPointsAndExactHits,
  scoreMatchPrediction,
  scoreSpecialPrediction,
} from "@/lib/scoring";

export function formatSpecialPredictionLabel(value: string): string {
  const raw = value.trim();
  if (!raw) return raw;

  const player = PLAYERS.find((p) => p.id === raw);
  if (player) return player.name;

  const teamByCode = Object.values(TEAMS).find((t) => t.code === raw);
  if (teamByCode) return teamByCode.name;

  const teamByName = Object.values(TEAMS).find((t) => t.name.toLowerCase() === raw.toLowerCase());
  if (teamByName) return teamByName.name;

  return raw;
}

export const SPECIAL_LABELS: Record<string, string> = {
  champion: "Campeão",
  runner_up: "Vice-Campeão",
  third_place: "3º Lugar",
  golden_boot: "Artilheiro",
  golden_ball: "Bola de Ouro",
  golden_glove: "Melhor Goleiro",
};

type RawSpecial = { id?: string; user_id: string; category: string; prediction: string };
type RawResult = {
  match_id: string;
  home_score: number;
  away_score: number;
  winner_key?: string | null;
};
type RawSpecialResult = { category: string; result: string };

export type MemberStats = {
  user: User;
  points: number;
  matchPoints: number;
  specialPoints: number;
  exactHits: number;
  correctHits: number;
  misses: number;
  rank: number;
  positionChange: number;
  pointsByStage: Record<Stage, number>;
  pointsByCategory: Record<string, number>;
  breakdown: Array<{
    matchId: string;
    stage?: Stage;
    label: string;
    points: number;
    dateBR?: string;
    type: "match" | "special";
  }>;
};

export type MemberBetOutcome =
  | "exact"
  | "correct"
  | "miss"
  | "pending"
  | "special_hit"
  | "special_miss"
  | "special_pending";

export type MemberBetEntry = {
  id: string;
  type: "match" | "special";
  label: string;
  group?: string;
  stage?: Stage;
  matchday?: number;
  dateBR?: string;
  prediction: string;
  official?: string;
  points: number | null;
  outcome: MemberBetOutcome;
};

export type MatchOutcomePick = "home" | "away" | "draw";

export type MatchConsensusEntry = {
  matchId: string;
  matchday: number;
  label: string;
  homeTeam: string;
  awayTeam: string;
  homeCode: string;
  awayCode: string;
  totalBets: number;
  consensus: MatchOutcomePick;
  consensusLabel: string;
  consensusCount: number;
  consensusPct: number;
  homePct: number;
  awayPct: number;
  drawPct: number;
  homeCount: number;
  awayCount: number;
  drawCount: number;
  divided: boolean;
  hasResult: boolean;
  officialScore?: string;
  actualOutcome?: MatchOutcomePick;
  actualLabel?: string;
  consensusHit?: boolean;
};

export type DayConsensusSnapshot = {
  dateKey: string;
  dayLabel: string;
  matches: MatchConsensusEntry[];
  finishedCount: number;
  consensusHits: number;
  consensusMisses: number;
  topZebra: MatchConsensusEntry | null;
  topConsensusHit: MatchConsensusEntry | null;
  topPendingConsensus: MatchConsensusEntry | null;
};

export type PreviousDayHighlights = {
  dateKey: string;
  dayLabel: string;
  topZebra: MatchConsensusEntry | null;
  topConsensusHit: MatchConsensusEntry | null;
  consensusHits: number;
  consensusMisses: number;
  finishedCount: number;
};

export type AnalyticsSnapshot = {
  updatedAt: string;
  users: User[];
  bets: Bet[];
  specialPredictions: RawSpecial[];
  matchResults: RawResult[];
  specialResults: RawSpecialResult[];
  participants: number;
  finishedMatches: number;
  remainingMatches: number;
  averagePoints: number;
  leader: MemberStats | null;
  ranking: MemberStats[];
  top10: MemberStats[];
  pointsDistribution: Array<{ range: string; count: number }>;
  leaderEvolution: Array<{ label: string; [userId: string]: string | number }>;
  recentResults: Array<{
    match: Match;
    homeScore: number;
    awayScore: number;
  }>;
  betCoverage: Array<{
    user: User;
    groupBets: number;
    groupTotal: number;
    specialBets: number;
    specialTotal: number;
    complete: boolean;
  }>;
  coverageSummary: {
    complete: number;
    incomplete: number;
    specialsFilled: number;
  };
  specialConsensus: Record<
    string,
    Array<{ label: string; count: number; pct: number }>
  >;
  championRunnerHeatmap: Array<{ champion: string; runnerUp: string; count: number }>;
  teamMentions: Array<{ team: string; count: number; pct: number }>;
  insights: string[];
  dayConsensus: Record<string, DayConsensusSnapshot>;
  consensusDates: string[];
  previousDayHighlights: PreviousDayHighlights | null;
};

const GROUP_MATCHES = MATCHES.filter((m) => m.stage === "group");
const GROUP_CALENDAR_DATES = [...new Set(GROUP_MATCHES.map(getMatchDateKey))].sort();

function getOutcomeFromScore(homeScore: number, awayScore: number): MatchOutcomePick {
  if (homeScore > awayScore) return "home";
  if (awayScore > homeScore) return "away";
  return "draw";
}

type ResolvedBracketById = Map<string, ReturnType<typeof resolveBracket>[number]>;

function buildResolvedByIdFromResults(matchResults: RawResult[]): ResolvedBracketById {
  return buildResolvedBracketById(toResultsMap(Object.fromEntries(matchResults.map((r) => [r.match_id, r]))));
}

function formatMatchLabel(match: Match, resolvedById: ResolvedBracketById): string {
  const { home, away } = getMatchSides(match, resolvedById);
  return `${home.name} x ${away.name}`;
}

function getMatchOutcomeLabel(
  match: Match,
  outcome: MatchOutcomePick,
  resolvedById: ResolvedBracketById,
): string {
  const sides = getMatchSides(match, resolvedById);
  if (outcome === "home") return sides.home.name;
  if (outcome === "away") return sides.away.name;
  return "Empate";
}

function buildMatchConsensus(
  match: Match,
  bets: Bet[],
  resolvedById: ResolvedBracketById,
  result?: RawResult,
): MatchConsensusEntry | null {
  const matchBets = bets.filter((b) => b.matchId === match.id);
  if (matchBets.length === 0) return null;

  let homeCount = 0;
  let awayCount = 0;
  let drawCount = 0;

  for (const bet of matchBets) {
    const outcome = getOutcomeFromScore(bet.homeScore, bet.awayScore);
    if (outcome === "home") homeCount++;
    else if (outcome === "away") awayCount++;
    else drawCount++;
  }

  const total = matchBets.length;
  const ranked = [
    { pick: "home" as const, count: homeCount },
    { pick: "away" as const, count: awayCount },
    { pick: "draw" as const, count: drawCount },
  ].sort((a, b) => b.count - a.count);

  const top = ranked[0]!;
  const divided = ranked.length > 1 && ranked[0]!.count === ranked[1]!.count;
  const consensusPct = Math.round((top.count / total) * 1000) / 10;

  const sides = getMatchSides(match, resolvedById);

  const entry: MatchConsensusEntry = {
    matchId: match.id,
    matchday: match.matchday,
    label: formatMatchLabel(match, resolvedById),
    homeTeam: sides.home.name,
    awayTeam: sides.away.name,
    homeCode: sides.home.code ?? "",
    awayCode: sides.away.code ?? "",
    totalBets: total,
    consensus: top.pick,
    consensusLabel: getMatchOutcomeLabel(match, top.pick, resolvedById),
    consensusCount: top.count,
    consensusPct,
    homePct: Math.round((homeCount / total) * 1000) / 10,
    awayPct: Math.round((awayCount / total) * 1000) / 10,
    drawPct: Math.round((drawCount / total) * 1000) / 10,
    homeCount,
    awayCount,
    drawCount,
    divided,
  };

  if (!result) return entry;

  const actualOutcome = getOutcomeFromScore(result.home_score, result.away_score);

  return {
    ...entry,
    hasResult: true,
    officialScore: `${result.home_score} × ${result.away_score}`,
    actualOutcome,
    actualLabel: getMatchOutcomeLabel(match, actualOutcome, resolvedById),
    consensusHit: !divided && top.pick === actualOutcome,
  };
}

function isMatchConsensusVisible(match: Match, results: Map<string, RawResult>): boolean {
  return results.has(match.id);
}

function buildDayConsensus(
  dateKey: string,
  bets: Bet[],
  results: Map<string, RawResult>,
  resolvedById: ResolvedBracketById,
): DayConsensusSnapshot {
  const matches = GROUP_MATCHES.filter(
    (m) => getMatchDateKey(m) === dateKey && isMatchConsensusVisible(m, results),
  )
    .map((match) => buildMatchConsensus(match, bets, resolvedById, results.get(match.id)))
    .filter((entry): entry is MatchConsensusEntry => entry != null && entry.hasResult)
    .sort((a, b) => compareMatchIdsByKickoff(a.matchId, b.matchId));

  const finished = matches.filter((m) => m.hasResult);
  const decisive = (m: MatchConsensusEntry) => !m.divided && m.consensus !== "draw";

  const upsets = finished.filter((m) => decisive(m) && m.consensusHit === false);
  const hits = finished.filter((m) => decisive(m) && m.consensusHit === true);

  const pickTop = (items: MatchConsensusEntry[]) =>
    items.length ? items.reduce((best, item) => (item.consensusPct > best.consensusPct ? item : best)) : null;

  return {
    dateKey,
    dayLabel: getMatchFullDayLabel(dateKey),
    matches,
    finishedCount: finished.length,
    consensusHits: hits.length,
    consensusMisses: upsets.length,
    topZebra: pickTop(upsets),
    topConsensusHit: pickTop(hits),
    topPendingConsensus: null,
  };
}

function buildAllDayConsensus(
  bets: Bet[],
  results: Map<string, RawResult>,
  resolvedById: ResolvedBracketById,
): Record<string, DayConsensusSnapshot> {
  return Object.fromEntries(
    GROUP_CALENDAR_DATES.map((dateKey) => [
      dateKey,
      buildDayConsensus(dateKey, bets, results, resolvedById),
    ]),
  );
}

function buildPreviousDayHighlights(
  dayConsensus: Record<string, DayConsensusSnapshot>,
  now = Date.now(),
): PreviousDayHighlights | null {
  const yesterdayKey = getYesterdayDateKey(now);
  const day = dayConsensus[yesterdayKey];
  if (!day || day.finishedCount === 0) return null;

  return {
    dateKey: yesterdayKey,
    dayLabel: day.dayLabel,
    topZebra: day.topZebra,
    topConsensusHit: day.topConsensusHit,
    consensusHits: day.consensusHits,
    consensusMisses: day.consensusMisses,
    finishedCount: day.finishedCount,
  };
}

export async function getPreviousDayHighlights(
  now = Date.now(),
): Promise<PreviousDayHighlights | null> {
  const [bets, matchResults] = await Promise.all([getBets(), getMatchResults()]);
  const results = new Map(matchResults.map((r) => [r.match_id, r]));
  const resolvedById = buildResolvedByIdFromResults(matchResults);
  const dayConsensus = buildAllDayConsensus(bets, results, resolvedById);
  return buildPreviousDayHighlights(dayConsensus, now);
}

async function getAllSpecialPredictions(): Promise<RawSpecial[]> {
  return dedupeByKey(
    await fetchAllPages<RawSpecial>((from, to) =>
      supabase
        .from("special_predictions")
        .select("*")
        .order("id", { ascending: true })
        .range(from, to),
    ),
    (row) => row.id ?? `${row.user_id}:${row.category}`,
  );
}

function betsByUser(bets: Bet[]) {
  const map = new Map<string, Set<string>>();

  for (const bet of bets) {
    if (!map.has(bet.userId)) map.set(bet.userId, new Set());
    map.get(bet.userId)!.add(bet.matchId);
  }

  return map;
}

function countStagePoints(
  userId: string,
  bets: Bet[],
  results: Map<string, RawResult>,
  includedMatchIds?: Set<string>,
) {
  const byStage = Object.fromEntries(STAGES.map((s) => [s.id, 0])) as Record<Stage, number>;
  let exactHits = 0;
  let correctHits = 0;
  let misses = 0;

  for (const bet of bets.filter((b) => b.userId === userId)) {
    if (includedMatchIds && !includedMatchIds.has(bet.matchId)) continue;

    const match = MATCHES.find((m) => m.id === bet.matchId);
    const result = results.get(bet.matchId);
    if (!result) continue;

    const scored = scoreMatchPrediction(
      bet.homeScore,
      bet.awayScore,
      result.home_score,
      result.away_score,
      match?.stage ?? "group",
    );

    if (match) byStage[match.stage] += scored.points;

    if (scored.exact) exactHits++;
    else if (scored.correct) correctHits++;
    else misses++;
  }

  return { byStage, exactHits, correctHits, misses };
}

function buildMemberStats(
  user: User,
  bets: Bet[],
  results: Map<string, RawResult>,
  specials: RawSpecial[],
  specialResults: Map<string, string>,
  resolvedById: ResolvedBracketById,
  includedMatchIds?: Set<string>,
): Omit<MemberStats, "rank" | "positionChange"> {
  let matchPoints = 0;
  let specialPoints = 0;
  const pointsByCategory: Record<string, number> = {
    matches: 0,
    champion: 0,
    runner_up: 0,
    third_place: 0,
    golden_boot: 0,
    golden_ball: 0,
    golden_glove: 0,
  };

  const breakdown: MemberStats["breakdown"] = [];

  for (const bet of bets.filter((b) => b.userId === user.id)) {
    if (includedMatchIds && !includedMatchIds.has(bet.matchId)) continue;

    const result = results.get(bet.matchId);
    if (!result) continue;

    const match = MATCHES.find((m) => m.id === bet.matchId);

    const scored = scoreMatchPrediction(
      bet.homeScore,
      bet.awayScore,
      result.home_score,
      result.away_score,
      match?.stage ?? "group",
    );

    matchPoints += scored.points;
    pointsByCategory.matches += scored.points;

    breakdown.push({
      matchId: bet.matchId,
      stage: match?.stage,
      label: match ? formatMatchLabel(match, resolvedById) : bet.matchId,
      points: scored.points,
      dateBR: match?.dateBR,
      type: "match",
    });
  }

  for (const sp of specials.filter((s) => s.user_id === user.id)) {
    if (!ACTIVE_SPECIAL_CATEGORIES.includes(sp.category as any)) continue;

    const official = specialResults.get(sp.category);
    if (!official) continue;

    const gained = scoreSpecialPrediction(sp.category, sp.prediction, official);
    specialPoints += gained;
    pointsByCategory[sp.category] = gained;

    breakdown.push({
      matchId: sp.category,
      label: SPECIAL_LABELS[sp.category] ?? sp.category,
      points: gained,
      type: "special",
    });
  }

  const stageStats = countStagePoints(user.id, bets, results, includedMatchIds);

  return {
    user,
    points: matchPoints + specialPoints,
    matchPoints,
    specialPoints,
    exactHits: stageStats.exactHits,
    correctHits: stageStats.correctHits,
    misses: stageStats.misses,
    pointsByStage: stageStats.byStage,
    pointsByCategory,
    breakdown: breakdown.sort((a, b) => compareMatchIdsByKickoffDesc(a.matchId, b.matchId)),
  };
}

function toRanking(
  users: User[],
  bets: Bet[],
  results: Map<string, RawResult>,
  specials: RawSpecial[],
  specialResults: Map<string, string>,
  resolvedById: ResolvedBracketById,
  includedMatchIds?: Set<string>,
): MemberStats[] {
  return assignCompetitionRanks(
    users
      .map((user) =>
        buildMemberStats(user, bets, results, specials, specialResults, resolvedById, includedMatchIds),
      )
      .sort(compareRankingByPointsAndExactHits),
  ).map((member) => ({ ...member, positionChange: 0 }));
}

function computePositionChanges(
  users: User[],
  bets: Bet[],
  results: Map<string, RawResult>,
  specials: RawSpecial[],
  specialResults: Map<string, string>,
  resolvedById: ResolvedBracketById,
): Map<string, number> {
  const finished = MATCHES.filter((m) => results.has(m.id)).sort((a, b) =>
    compareMatchesByKickoff(a, b),
  );

  if (finished.length < 2) return new Map();

  const prevIds = new Set(finished.slice(0, -1).map((m) => m.id));
  const allIds = new Set(finished.map((m) => m.id));

  const prev = toRanking(users, bets, results, specials, specialResults, resolvedById, prevIds);
  const curr = toRanking(users, bets, results, specials, specialResults, resolvedById, allIds);

  const changes = new Map<string, number>();

  for (const member of curr) {
    const before = prev.find((p) => p.user.id === member.user.id);
    if (!before) continue;
    changes.set(member.user.id, before.rank - member.rank);
  }

  return changes;
}

function aggregateSpecials(specials: RawSpecial[], users: User[]) {
  const total = users.length || 1;
  const consensus: AnalyticsSnapshot["specialConsensus"] = {};

  for (const category of ACTIVE_SPECIAL_CATEGORIES) {
    const counts = new Map<string, number>();

    for (const sp of specials.filter((s) => s.category === category && s.prediction.trim())) {
      const label = sp.prediction.trim();
      counts.set(label, (counts.get(label) ?? 0) + 1);
    }

    consensus[category] = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([raw, count]) => ({
        label: formatSpecialPredictionLabel(raw),
        count,
        pct: Math.round((count / total) * 1000) / 10,
      }));
  }

  return consensus;
}

function buildHeatmap(specials: RawSpecial[]) {
  const champions = specials.filter((s) => s.category === "champion" && s.prediction.trim());
  const runners = specials.filter((s) => s.category === "runner_up" && s.prediction.trim());
  const runnerByUser = new Map(runners.map((r) => [r.user_id, r.prediction.trim()]));

  const counts = new Map<string, number>();

  for (const c of champions) {
    const runner = runnerByUser.get(c.user_id);
    if (!runner) continue;
    const key = `${c.prediction.trim()}|||${runner}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  return [...counts.entries()]
    .map(([key, count]) => {
      const [champion, runnerUp] = key.split("|||");
      return {
        champion: formatSpecialPredictionLabel(champion),
        runnerUp: formatSpecialPredictionLabel(runnerUp),
        count,
      };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 20);
}

function buildTeamMentions(specials: RawSpecial[], users: User[]) {
  const total = users.length || 1;
  const counts = new Map<string, number>();

  for (const sp of specials) {
    if (!["champion", "runner_up", "third_place"].includes(sp.category)) continue;
    const raw = sp.prediction.trim();
    if (!raw) continue;
    const label = formatSpecialPredictionLabel(raw);
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([team, count]) => ({
      team,
      count,
      pct: Math.round((count / total) * 1000) / 10,
    }));
}

function buildInsights(
  ranking: MemberStats[],
  consensus: AnalyticsSnapshot["specialConsensus"],
  averagePoints: number,
) {
  const insights: string[] = [];

  const topChampion = consensus.champion?.[0];
  if (topChampion) {
    insights.push(
      `Alta concentração no campeão: ${topChampion.label} lidera com ${topChampion.pct}% das apostas.`,
    );
  }

  const topScorer = consensus.golden_boot?.[0];
  if (topScorer) {
    insights.push(`${topScorer.label} é o favorito absoluto para artilheiro (${topScorer.pct}%).`);
  }

  insights.push(`A média geral do bolão é de ${averagePoints} pontos por participante.`);

  const topRunner = consensus.runner_up?.[0];
  if (topRunner) {
    insights.push(`${topRunner.label} aparece como vice mais apostado (${topRunner.pct}%).`);
  }

  if (ranking[0]) {
    insights.push(`${ranking[0].user.name} lidera o bolão com ${ranking[0].points} pontos.`);
  }

  return insights.slice(0, 4);
}

export async function getAnalyticsSnapshot(): Promise<AnalyticsSnapshot> {
  const [users, bets, matchResults, specialResultsRaw, specials] = await Promise.all([
    getUsers(),
    getBets(),
    getMatchResults(),
    getSpecialResults(),
    getAllSpecialPredictions(),
  ]);

  const results = new Map(matchResults.map((r) => [r.match_id, r]));
  const resolvedById = buildResolvedByIdFromResults(matchResults);
  const specialResults = new Map(
    (specialResultsRaw ?? []).map((r: RawSpecialResult) => [r.category, r.result]),
  );

  const positionChanges = computePositionChanges(
    users,
    bets,
    results,
    specials,
    specialResults,
    resolvedById,
  );

  const ranking = toRanking(users, bets, results, specials, specialResults, resolvedById).map(
    (member) => ({
    ...member,
    positionChange: positionChanges.get(member.user.id) ?? 0,
  }));

  const totalPoints = ranking.reduce((sum, m) => sum + m.points, 0);
  const averagePoints = ranking.length ? Math.round(totalPoints / ranking.length) : 0;

  const finishedMatches = results.size;
  const remainingMatches = MATCHES.length - finishedMatches;

  const betsMap = betsByUser(bets);
  const betCoverage = users.map((user) => {
    const userBets = betsMap.get(user.id) ?? new Set();
    const groupBets = GROUP_MATCHES.filter((m) => userBets.has(m.id)).length;
    const userSpecials = specials.filter(
      (s) =>
        s.user_id === user.id &&
        ACTIVE_SPECIAL_CATEGORIES.includes(s.category as any) &&
        s.prediction.trim(),
    ).length;

    const complete =
      groupBets === GROUP_MATCHES.length &&
      userSpecials === ACTIVE_SPECIAL_CATEGORIES.length;

    return {
      user,
      groupBets,
      groupTotal: GROUP_MATCHES.length,
      specialBets: userSpecials,
      specialTotal: ACTIVE_SPECIAL_CATEGORIES.length,
      complete,
    };
  });

  const coverageSummary = {
    complete: betCoverage.filter((b) => b.complete).length,
    incomplete: betCoverage.filter((b) => !b.complete).length,
    specialsFilled: betCoverage.filter((b) => b.specialBets === ACTIVE_SPECIAL_CATEGORIES.length)
      .length,
  };

  const specialConsensus = aggregateSpecials(specials, users);
  const championRunnerHeatmap = buildHeatmap(specials);
  const teamMentions = buildTeamMentions(specials, users);
  const dayConsensus = buildAllDayConsensus(bets, results, resolvedById);
  const consensusDates = GROUP_CALENDAR_DATES.filter(
    (dateKey) => (dayConsensus[dateKey]?.matches.length ?? 0) > 0,
  );
  const previousDayHighlights = buildPreviousDayHighlights(dayConsensus);

  const finished = MATCHES.filter((m) => results.has(m.id))
    .sort((a, b) => getMatchKickoffMs(b) - getMatchKickoffMs(a))
    .slice(0, 6);

  const recentResults = finished.map((match) => {
    const r = results.get(match.id)!;
    return { match, homeScore: r.home_score, awayScore: r.away_score };
  });

  const buckets = [
    { range: "0–49", min: 0, max: 49 },
    { range: "50–99", min: 50, max: 99 },
    { range: "100–149", min: 100, max: 149 },
    { range: "150–199", min: 150, max: 199 },
    { range: "200+", min: 200, max: Infinity },
  ];

  const pointsDistribution = buckets.map((bucket) => ({
    range: bucket.range,
    count: ranking.filter((m) => m.points >= bucket.min && m.points <= bucket.max).length,
  }));

  const finishedChrono = MATCHES.filter((m) => results.has(m.id)).sort(compareMatchesByKickoff);

  const leaders = ranking.slice(0, 5);
  const leaderKeys = leaders.map((l, i) => ({
    key: `leader${i}`,
    userId: l.user.id,
    name: l.user.name,
  }));
  const leaderEvolution: AnalyticsSnapshot["leaderEvolution"] = [];

  for (let i = 0; i < finishedChrono.length; i++) {
    const included = new Set(finishedChrono.slice(0, i + 1).map((m) => m.id));
    const snap = toRanking(users, bets, results, specials, specialResults, resolvedById, included);
    const point: AnalyticsSnapshot["leaderEvolution"][number] = {
      label: `J${i + 1}`,
    };

    for (const leader of leaderKeys) {
      const member = snap.find((s) => s.user.id === leader.userId);
      point[leader.key] = member?.points ?? 0;
    }

    leaderEvolution.push(point);
  }

  if (leaderEvolution.length === 0) {
    leaderEvolution.push({
      label: "Início",
      ...Object.fromEntries(leaderKeys.map((l) => [l.key, 0])),
    });
  }

  return {
    updatedAt: new Date().toISOString(),
    users,
    bets,
    specialPredictions: specials,
    matchResults: matchResults,
    specialResults: specialResultsRaw ?? [],
    participants: users.length,
    finishedMatches,
    remainingMatches,
    averagePoints,
    leader: ranking[0] ?? null,
    ranking,
    top10: ranking.slice(0, 10),
    pointsDistribution,
    leaderEvolution,
    recentResults,
    betCoverage,
    coverageSummary,
    specialConsensus,
    championRunnerHeatmap,
    teamMentions,
    insights: buildInsights(ranking, specialConsensus, averagePoints),
    dayConsensus,
    consensusDates,
    previousDayHighlights,
  };
}

export function getMemberAccuracy(member: MemberStats) {
  const total = member.exactHits + member.correctHits + member.misses;
  if (!total) return 0;
  return Math.round(((member.exactHits + member.correctHits) / total) * 1000) / 10;
}

export function buildMemberBetEntries(
  userId: string,
  bets: Bet[],
  matchResults: RawResult[],
  specials: RawSpecial[],
  specialResults: RawSpecialResult[],
): MemberBetEntry[] {
  const results = new Map(matchResults.map((r) => [r.match_id, r]));
  const resolvedById = buildResolvedByIdFromResults(matchResults);
  const officialSpecials = new Map(specialResults.map((r) => [r.category, r.result]));
  const entries: MemberBetEntry[] = [];

  for (const bet of bets.filter((b) => b.userId === userId)) {
    const match = MATCHES.find((m) => m.id === bet.matchId);
    if (!match) continue;

    const result = results.get(bet.matchId);
    const prediction = `${bet.homeScore} × ${bet.awayScore}`;

    if (!result) {
      entries.push({
        id: bet.matchId,
        type: "match",
        label: formatMatchLabel(match, resolvedById),
        group: match.stage === "group" && match.home ? TEAMS[match.home]?.group : undefined,
        stage: match.stage,
        matchday: match.matchday,
        dateBR: match.dateBR,
        prediction,
        points: null,
        outcome: "pending",
      });
      continue;
    }

    const scored = scoreMatchPrediction(
      bet.homeScore,
      bet.awayScore,
      result.home_score,
      result.away_score,
      match.stage,
    );

    entries.push({
      id: bet.matchId,
      type: "match",
      label: formatMatchLabel(match, resolvedById),
      group: match.stage === "group" && match.home ? TEAMS[match.home]?.group : undefined,
      stage: match.stage,
      matchday: match.matchday,
      dateBR: match.dateBR,
      prediction,
      official: `${result.home_score} × ${result.away_score}`,
      points: scored.points,
      outcome: scored.exact ? "exact" : scored.correct ? "correct" : "miss",
    });
  }

  for (const sp of specials.filter((s) => s.user_id === userId)) {
    if (!ACTIVE_SPECIAL_CATEGORIES.includes(sp.category as (typeof ACTIVE_SPECIAL_CATEGORIES)[number])) {
      continue;
    }

    const official = officialSpecials.get(sp.category);
    const label = SPECIAL_LABELS[sp.category] ?? sp.category;
    const prediction = formatSpecialPredictionLabel(sp.prediction);

    if (!official) {
      entries.push({
        id: `special-${sp.category}`,
        type: "special",
        label,
        prediction,
        points: null,
        outcome: "special_pending",
      });
      continue;
    }

    const points = scoreSpecialPrediction(sp.category, sp.prediction, official);

    entries.push({
      id: `special-${sp.category}`,
      type: "special",
      label,
      prediction,
      official: formatSpecialPredictionLabel(official),
      points,
      outcome: points > 0 ? "special_hit" : "special_miss",
    });
  }

  return entries.sort((a, b) => {
    if (a.type !== b.type) return a.type === "match" ? -1 : 1;
    return compareMatchIdsByKickoff(a.id, b.id);
  });
}

export function getOutcomeLabel(outcome: MemberBetOutcome): string {
  switch (outcome) {
    case "exact":
      return "Placar exato";
    case "correct":
      return "Resultado correto";
    case "miss":
      return "Errou";
    case "pending":
      return "Aguardando jogo";
    case "special_hit":
      return "Acertou";
    case "special_miss":
      return "Errou";
    case "special_pending":
      return "Aguardando resultado";
  }
}

export type UserDayMiss = {
  label: string;
  prediction: string;
  official: string;
};

export type UserDaySummary = {
  dateKey: string;
  dayLabel: string;
  points: number;
  exactHits: number;
  correctHits: number;
  misses: number;
  finishedCount: number;
  missedBets: UserDayMiss[];
  message: string;
};

function buildDaySummaryMessage(
  points: number,
  exactHits: number,
  correctHits: number,
  misses: number,
  finishedCount: number,
): string {
  const hits = exactHits + correctHits;

  if (points >= 30) return "Dia excelente! Você arrebentou ontem.";
  if (exactHits >= 2) return "Que precisão! Você acertou vários placares.";
  if (hits === finishedCount && finishedCount > 0) return "Sem erros ontem — dia perfeito!";
  if (points >= 20) return "Bom desempenho ontem. Continue assim!";
  if (hits > misses) return `Você pegou o resultado em ${hits} de ${finishedCount} jogos.`;
  if (hits === misses && hits > 0) return "Ontem foi equilibrado — metade certa, metade errada.";
  if (misses > 0 && hits === 0) return "Ontem foi difícil, mas hoje é outro dia!";
  return "Confira como foi seu dia.";
}

export function buildUserDaySummary(
  userId: string,
  dateKey: string,
  bets: Bet[],
  matchResults: RawResult[],
): UserDaySummary | null {
  const results = new Map(matchResults.map((r) => [r.match_id, r]));
  const resolvedById = buildResolvedByIdFromResults(matchResults);
  const dayMatches = MATCHES.filter((m) => getMatchDateKey(m) === dateKey);

  if (dayMatches.length === 0) return null;

  let points = 0;
  let exactHits = 0;
  let correctHits = 0;
  let misses = 0;
  let finishedCount = 0;
  const missedBets: UserDayMiss[] = [];

  for (const match of dayMatches) {
    const result = results.get(match.id);
    if (!result) continue;

    finishedCount++;
    const bet = bets.find((b) => b.userId === userId && b.matchId === match.id);
    if (!bet) continue;

    const scored = scoreMatchPrediction(
      bet.homeScore,
      bet.awayScore,
      result.home_score,
      result.away_score,
      match.stage,
    );

    points += scored.points;

    if (scored.exact) {
      exactHits++;
    } else if (scored.correct) {
      correctHits++;
    } else {
      misses++;
      missedBets.push({
        label: formatMatchLabel(match, resolvedById),
        prediction: `${bet.homeScore} × ${bet.awayScore}`,
        official: `${result.home_score} × ${result.away_score}`,
      });
    }
  }

  if (finishedCount === 0) return null;

  return {
    dateKey,
    dayLabel: getMatchFullDayLabel(dateKey),
    points,
    exactHits,
    correctHits,
    misses,
    finishedCount,
    missedBets: missedBets.slice(0, 2),
    message: buildDaySummaryMessage(points, exactHits, correctHits, misses, finishedCount),
  };
}

export async function getUserDaySummary(
  userId: string,
  now = Date.now(),
): Promise<UserDaySummary | null> {
  const yesterdayKey = getYesterdayDateKey(now);
  const [bets, matchResults] = await Promise.all([getBets(), getMatchResults()]);
  return buildUserDaySummary(userId, yesterdayKey, bets, matchResults);
}
