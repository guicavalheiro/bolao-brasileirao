import { TEAMS } from "@/lib/data/matches";
import { resolveWcupTeamKey } from "@/lib/wcup-match-map";
import {
  fetchWcupAllMatches,
  fetchWcupScorers,
  getWcupFinishedScore,
  type WcupMatch,
  type WcupScorer,
} from "@/lib/wcup";

export type WcupScorerRow = {
  name: string;
  team: string;
  teamCode: string | null;
  goals: number;
  rank: number;
};

export type WcupTeamRecord = {
  team: string;
  teamCode: string | null;
  scored: number;
  conceded: number;
};

export type WcupHighScoringMatch = {
  id: number;
  homeTeam: string;
  awayTeam: string;
  homeCode: string | null;
  awayCode: string | null;
  homeScore: number;
  awayScore: number;
  totalGoals: number;
  round: string;
  date: string;
};

export type WcupStatsSnapshot = {
  updatedAt: number;
  totalGoals: number;
  matchesPlayed: number;
  avgGoalsPerMatch: number;
  topScorers: WcupScorerRow[];
  topAttackingTeams: WcupTeamRecord[];
  topDefensiveTeams: WcupTeamRecord[];
  highestScoringMatches: WcupHighScoringMatch[];
};

const TOP_SCORERS = 15;
const TOP_TEAMS = 10;
const TOP_MATCHES = 8;

function teamDisplayName(wcupName: string): string {
  const key = resolveWcupTeamKey(wcupName);
  if (key && TEAMS[key]) return TEAMS[key].name;
  return wcupName;
}

function teamCode(wcupName: string): string | null {
  const key = resolveWcupTeamKey(wcupName);
  return key && TEAMS[key] ? TEAMS[key].code : null;
}

function formatRoundLabel(round: string): string {
  const trimmed = round.trim();
  if (!trimmed) return "Mata-mata";

  const r32 = trimmed.match(/^Round of (\d+)$/i);
  if (r32) {
    const n = Number(r32[1]);
    if (n === 32) return "32-avos de final";
    if (n === 16) return "Oitavas de final";
    if (n === 8) return "Quartas de final";
    if (n === 4) return "Semifinal";
    if (n === 2) return "Final";
    return `Fase de ${n}`;
  }

  const matchday = trimmed.match(/^Matchday (\d+)$/i);
  if (matchday) return `Rodada ${matchday[1]}`;

  if (/^third[- ]place/i.test(trimmed)) return "Disputa de 3º lugar";
  if (/^final$/i.test(trimmed)) return "Final";
  if (/^semi[- ]?final/i.test(trimmed)) return "Semifinal";
  if (/^quarter[- ]?final/i.test(trimmed)) return "Quartas de final";

  return trimmed;
}

function buildScorerRows(scorers: WcupScorer[]): WcupScorerRow[] {
  const sorted = [...scorers].sort((a, b) => b.goals - a.goals || a.name.localeCompare(b.name));

  return sorted.slice(0, TOP_SCORERS).map((row, index) => ({
    name: row.name,
    team: teamDisplayName(row.team),
    teamCode: teamCode(row.team),
    goals: row.goals,
    rank: index + 1,
  }));
}

function buildTeamRecords(matches: WcupMatch[]): WcupTeamRecord[] {
  const totals = new Map<string, { scored: number; conceded: number }>();

  function bump(teamName: string, scored: number, conceded: number) {
    const key = resolveWcupTeamKey(teamName) ?? teamName;
    const current = totals.get(key) ?? { scored: 0, conceded: 0 };
    totals.set(key, {
      scored: current.scored + scored,
      conceded: current.conceded + conceded,
    });
  }

  for (const match of matches) {
    const score = getWcupFinishedScore(match);
    if (!score) continue;
    bump(match.team1, score[0], score[1]);
    bump(match.team2, score[1], score[0]);
  }

  const rows: WcupTeamRecord[] = [];

  for (const [key, stats] of totals) {
    const wcupName = TEAMS[key]?.name ?? key;
    const display = TEAMS[key]?.name ?? teamDisplayName(key);
    rows.push({
      team: display || wcupName,
      teamCode: TEAMS[key]?.code ?? teamCode(key),
      scored: stats.scored,
      conceded: stats.conceded,
    });
  }

  return rows;
}

function buildHighScoringMatches(matches: WcupMatch[]): WcupHighScoringMatch[] {
  const rows: WcupHighScoringMatch[] = [];

  for (const match of matches) {
    const score = getWcupFinishedScore(match);
    if (!score) continue;

    rows.push({
      id: match.id,
      homeTeam: teamDisplayName(match.team1),
      awayTeam: teamDisplayName(match.team2),
      homeCode: teamCode(match.team1),
      awayCode: teamCode(match.team2),
      homeScore: score[0],
      awayScore: score[1],
      totalGoals: score[0] + score[1],
      round: formatRoundLabel(match.round),
      date: match.date,
    });
  }

  return rows
    .sort(
      (a, b) =>
        b.totalGoals - a.totalGoals ||
        b.homeScore + b.awayScore - (a.homeScore + a.awayScore) ||
        b.date.localeCompare(a.date),
    )
    .slice(0, TOP_MATCHES);
}

export function buildWcupStats(
  scorers: WcupScorer[],
  matches: WcupMatch[],
  updatedAt = Date.now(),
): WcupStatsSnapshot {
  const finished = matches.filter((m) => getWcupFinishedScore(m) != null);
  const totalGoals = finished.reduce((sum, match) => {
    const score = getWcupFinishedScore(match)!;
    return sum + score[0] + score[1];
  }, 0);
  const matchesPlayed = finished.length;

  const teamRecords = buildTeamRecords(matches);
  const topAttackingTeams = [...teamRecords]
    .sort((a, b) => b.scored - a.scored || a.conceded - b.conceded || a.team.localeCompare(b.team))
    .slice(0, TOP_TEAMS);
  const topDefensiveTeams = [...teamRecords]
    .sort((a, b) => a.conceded - b.conceded || b.scored - a.scored || a.team.localeCompare(b.team))
    .slice(0, TOP_TEAMS);

  return {
    updatedAt,
    totalGoals,
    matchesPlayed,
    avgGoalsPerMatch: matchesPlayed > 0 ? Math.round((totalGoals / matchesPlayed) * 100) / 100 : 0,
    topScorers: buildScorerRows(scorers),
    topAttackingTeams,
    topDefensiveTeams,
    highestScoringMatches: buildHighScoringMatches(matches),
  };
}

export async function fetchWcupStats(): Promise<WcupStatsSnapshot> {
  const [scorers, matches] = await Promise.all([fetchWcupScorers(), fetchWcupAllMatches()]);
  return buildWcupStats(scorers, matches);
}

export { formatRoundLabel };
