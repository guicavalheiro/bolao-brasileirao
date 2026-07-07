import { getApiFootballFetchDates } from "@/lib/score-poll";
import type { ScoredMatch, ScoredMatchStatus } from "@/lib/scored-match";

const API_HOST = "v3.football.api-sports.io";
const WORLD_CUP_LEAGUE = 1;
const WORLD_CUP_SEASON = 2026;

const LIVE_STATUS = new Set(["1H", "HT", "2H", "ET", "BT", "P", "LIVE", "INT"]);
const FINISHED_STATUS = new Set(["FT", "AET", "PEN"]);
/** Status em que `goals` já inclui gols da prorrogação — usar `score.fulltime`. */
const PAST_REGULAR_TIME_STATUS = new Set(["ET", "BT", "P", "AET", "PEN"]);

type ApiScoreSide = { home?: number | null; away?: number | null };

function pickRegularTimeScore(
  statusShort: string,
  goals: ApiScoreSide | undefined,
  score: { fulltime?: ApiScoreSide; extratime?: ApiScoreSide } | undefined,
): { home: number; away: number } {
  const ftHome = score?.fulltime?.home;
  const ftAway = score?.fulltime?.away;
  const etHome = score?.extratime?.home;
  const etAway = score?.extratime?.away;

  const pastRegularTime =
    PAST_REGULAR_TIME_STATUS.has(statusShort) ||
    (typeof etHome === "number" && typeof etAway === "number");

  if (pastRegularTime) {
    if (typeof ftHome === "number" && typeof ftAway === "number") {
      return { home: ftHome, away: ftAway };
    }

    const goalHome = goals?.home;
    const goalAway = goals?.away;
    if (
      typeof goalHome === "number" &&
      typeof goalAway === "number" &&
      typeof etHome === "number" &&
      typeof etAway === "number"
    ) {
      return { home: goalHome - etHome, away: goalAway - etAway };
    }
  }

  return {
    home: typeof goals?.home === "number" ? goals.home : 0,
    away: typeof goals?.away === "number" ? goals.away : 0,
  };
}

/** Dia civil UTC do fixture (ex.: `2026-06-17T04:00:00+00:00` → `2026-06-17`). */
function fixtureDateUtc(iso: string): string {
  return iso.slice(0, 10);
}

function mapApiStatus(short: string): ScoredMatchStatus | null {
  if (LIVE_STATUS.has(short)) return "live";
  if (FINISHED_STATUS.has(short)) return "finished";
  return null;
}

function parseFixture(item: Record<string, unknown>): ScoredMatch | null {
  const fixture = item.fixture as Record<string, unknown> | undefined;
  const teams = item.teams as
    | Record<string, { name?: string; winner?: boolean | null }>
    | undefined;
  const goals = item.goals as ApiScoreSide | undefined;
  const score = item.score as
    | { fulltime?: ApiScoreSide; extratime?: ApiScoreSide; penalty?: ApiScoreSide }
    | undefined;
  const status = fixture?.status as { short?: string; elapsed?: number | null } | undefined;

  const homeTeam = teams?.home?.name?.trim();
  const awayTeam = teams?.away?.name?.trim();
  const dateIso = fixture?.date as string | undefined;

  if (!homeTeam || !awayTeam || !dateIso) return null;

  const mapped = mapApiStatus(status?.short ?? "");
  if (!mapped) return null;

  const { home: homeScore, away: awayScore } = pickRegularTimeScore(
    status?.short ?? "",
    goals,
    score,
  );

  let winnerTeam: string | null = null;
  if (teams?.home?.winner) winnerTeam = homeTeam;
  else if (teams?.away?.winner) winnerTeam = awayTeam;

  if (!winnerTeam && mapped === "finished") {
    const penHome = score?.penalty?.home;
    const penAway = score?.penalty?.away;
    if (
      typeof penHome === "number" &&
      typeof penAway === "number" &&
      penHome !== penAway
    ) {
      winnerTeam = penHome > penAway ? homeTeam : awayTeam;
    }
  }

  if (!winnerTeam && mapped === "finished") {
    const etHome = score?.extratime?.home;
    const etAway = score?.extratime?.away;
    if (
      homeScore === awayScore &&
      typeof etHome === "number" &&
      typeof etAway === "number" &&
      etHome !== etAway
    ) {
      winnerTeam = etHome > etAway ? homeTeam : awayTeam;
    }
  }

  return {
    homeTeam,
    awayTeam,
    date: fixtureDateUtc(dateIso),
    homeScore,
    awayScore,
    status: mapped,
    liveMinute: typeof status?.elapsed === "number" ? status.elapsed : null,
    winnerTeam,
  };
}

async function fetchFixturesByDate(apiKey: string, date: string): Promise<ScoredMatch[]> {
  const url = `https://${API_HOST}/fixtures?league=${WORLD_CUP_LEAGUE}&season=${WORLD_CUP_SEASON}&date=${date}`;

  const res = await fetch(url, {
    headers: {
      "x-apisports-key": apiKey,
      Accept: "application/json",
    },
  });

  if (!res.ok) {
    throw new Error(`API-Football HTTP ${res.status}`);
  }

  const data = (await res.json()) as {
    errors?: Record<string, string> | unknown[];
    response?: Record<string, unknown>[];
  };

  if (data.errors && Object.keys(data.errors).length > 0) {
    throw new Error(`API-Football: ${JSON.stringify(data.errors)}`);
  }

  const matches: ScoredMatch[] = [];

  for (const item of data.response ?? []) {
    const parsed = parseFixture(item);
    if (parsed) matches.push(parsed);
  }

  return matches;
}

export async function fetchApiFootballScoredMatches(
  apiKey: string,
  at = Date.now(),
): Promise<{ matches: ScoredMatch[]; apiRequests: number }> {
  const dates = getApiFootballFetchDates(at);
  const byKey = new Map<string, ScoredMatch>();

  for (const date of dates) {
    const batch = await fetchFixturesByDate(apiKey, date);
    for (const match of batch) {
      const key = `${match.date}|${match.homeTeam}|${match.awayTeam}`;
      byKey.set(key, match);
    }
  }

  return { matches: [...byKey.values()], apiRequests: dates.length };
}
