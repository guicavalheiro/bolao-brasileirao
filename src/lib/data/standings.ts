import { GROUPS, MATCHES, TEAMS, getMatchKickoffMs, MATCH_HIDE_MS_AFTER_KICKOFF, type Group, type Match } from "./matches";

export interface MatchResultRow {
  home_score: number;
  away_score: number;
  status?: string | null;
  /** Vencedor no mata-mata quando o placar do tempo regulamentar empata (prorrogação/pênaltis). */
  winner_key?: string | null;
}

export interface TeamStanding {
  teamKey: string;
  group: Group;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  points: number;
  position: number;
}

export interface ThirdPlaceStanding extends TeamStanding {
  qualifies: boolean;
}

function isResultFinal(match: Match, result: MatchResultRow, at = Date.now()): boolean {
  if (result.status === "live") {
    return at >= getMatchKickoffMs(match) + MATCH_HIDE_MS_AFTER_KICKOFF;
  }
  return true;
}

function emptyStanding(teamKey: string, group: Group): Omit<TeamStanding, "position"> {
  return {
    teamKey,
    group,
    played: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDiff: 0,
    points: 0,
  };
}

function compareStandings(a: TeamStanding, b: TeamStanding): number {
  if (b.points !== a.points) return b.points - a.points;
  if (b.goalDiff !== a.goalDiff) return b.goalDiff - a.goalDiff;
  if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
  return TEAMS[a.teamKey]!.name.localeCompare(TEAMS[b.teamKey]!.name, "pt-BR");
}

export function computeGroupStandings(
  group: Group,
  results: Record<string, MatchResultRow>,
): TeamStanding[] {
  const table = new Map<string, Omit<TeamStanding, "position">>();

  for (const teamKey of GROUPS[group]) {
    table.set(teamKey, emptyStanding(teamKey, group));
  }

  const groupMatches = MATCHES.filter((m) => m.stage === "group" && TEAMS[m.home]?.group === group);

  for (const match of groupMatches) {
    const result = results[match.id];
    if (!result || !isResultFinal(match, result)) continue;

    const home = table.get(match.home)!;
    const away = table.get(match.away)!;

    home.played += 1;
    away.played += 1;
    home.goalsFor += result.home_score;
    home.goalsAgainst += result.away_score;
    away.goalsFor += result.away_score;
    away.goalsAgainst += result.home_score;
    home.goalDiff = home.goalsFor - home.goalsAgainst;
    away.goalDiff = away.goalsFor - away.goalsAgainst;

    if (result.home_score > result.away_score) {
      home.wins += 1;
      home.points += 3;
      away.losses += 1;
    } else if (result.home_score < result.away_score) {
      away.wins += 1;
      away.points += 3;
      home.losses += 1;
    } else {
      home.draws += 1;
      away.draws += 1;
      home.points += 1;
      away.points += 1;
    }
  }

  return [...table.values()]
    .sort(compareStandings)
    .map((row, index) => ({ ...row, position: index + 1 }));
}

export function computeAllGroupStandings(
  results: Record<string, MatchResultRow>,
): Record<Group, TeamStanding[]> {
  const groups = Object.keys(GROUPS) as Group[];
  const entries = groups.map((g) => [g, computeGroupStandings(g, results)] as const);
  return Object.fromEntries(entries) as Record<Group, TeamStanding[]>;
}

export function getTeamAtGroupRank(
  standings: Record<Group, TeamStanding[]>,
  group: Group,
  rank: 1 | 2 | 3 | 4,
): string | null {
  const row = standings[group]?.[rank - 1];
  if (!row || row.played === 0) return null;
  return row.teamKey;
}

export function computeThirdPlaceRace(
  standings: Record<Group, TeamStanding[]>,
): ThirdPlaceStanding[] {
  const thirdPlaces: ThirdPlaceStanding[] = [];

  for (const group of Object.keys(GROUPS) as Group[]) {
    const third = standings[group]?.[2];
    if (!third || third.played === 0) continue;
    thirdPlaces.push({ ...third, qualifies: false });
  }

  thirdPlaces.sort(compareStandings);

  return thirdPlaces.map((row, index) => ({
    ...row,
    qualifies: index < 8,
  }));
}

export function countFinishedGroupMatches(results: Record<string, MatchResultRow>): number {
  return MATCHES.filter((m) => m.stage === "group" && results[m.id] && isResultFinal(m, results[m.id]!))
    .length;
}

export function isGroupStageComplete(results: Record<string, MatchResultRow>): boolean {
  const groupMatches = MATCHES.filter((m) => m.stage === "group");
  return groupMatches.every((m) => {
    const r = results[m.id];
    return r && isResultFinal(m, r);
  });
}

export function getMatchWinner(
  match: Match,
  result: MatchResultRow,
): string | null {
  if (!isResultFinal(match, result)) return null;
  if (result.home_score > result.away_score) return match.home;
  if (result.away_score > result.home_score) return match.away;
  if (match.stage !== "group" && result.winner_key) return result.winner_key;
  return null;
}
