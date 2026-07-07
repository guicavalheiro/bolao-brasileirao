import { KNOCKOUT_BRACKET_DEFS } from "./knockout-bracket";
import { resolveBracket } from "./knockout-resolve";
import { MATCHES, STAGES, TEAMS, type Match } from "./matches";

export const KNOCKOUT_SHELLS = MATCHES.filter((m) => m.stage !== "group");

export type MatchSide = {
  name: string;
  code?: string;
  abbr: string;
};

export type ResultsMapInput = Record<
  string,
  {
    home_score: number;
    away_score: number;
    status?: string | null;
    live_minute?: number | null;
    winner_key?: string | null;
  }
>;

export function toResultsMap(
  matchResults: Record<
    string,
    {
      home_score: number;
      away_score: number;
      status?: string | null;
      live_minute?: number | null;
      winner_key?: string | null;
    }
  >,
): ResultsMapInput {
  return Object.fromEntries(
    Object.entries(matchResults).map(([id, r]) => [
      id,
      {
        home_score: r.home_score,
        away_score: r.away_score,
        status: r.status,
        live_minute: r.live_minute,
        winner_key: r.winner_key ?? null,
      },
    ]),
  );
}

export function buildResolvedBracketById(resultsMap: ResultsMapInput) {
  const resolved = resolveBracket(KNOCKOUT_BRACKET_DEFS, KNOCKOUT_SHELLS, resultsMap);
  return new Map(resolved.map((match) => [match.id, match]));
}

export function getMatchSides(
  match: Match,
  resolvedById: Map<string, ReturnType<typeof resolveBracket>[number]>,
): { home: MatchSide; away: MatchSide } {
  if (match.stage === "group" && match.home && match.away) {
    const home = TEAMS[match.home]!;
    const away = TEAMS[match.away]!;
    return { home, away };
  }

  const resolved = resolvedById.get(match.id);
  if (!resolved) {
    return {
      home: { name: "A definir", abbr: "—" },
      away: { name: "A definir", abbr: "—" },
    };
  }

  const homeTeam = resolved.homeResolved.teamKey
    ? TEAMS[resolved.homeResolved.teamKey]
    : undefined;
  const awayTeam = resolved.awayResolved.teamKey
    ? TEAMS[resolved.awayResolved.teamKey]
    : undefined;

  return {
    home: homeTeam ?? { name: resolved.homeResolved.label, abbr: "—" },
    away: awayTeam ?? { name: resolved.awayResolved.label, abbr: "—" },
  };
}

export function getMatchStageLabel(match: Match): string {
  return STAGES.find((s) => s.id === match.stage)?.label ?? match.stage;
}

export function isResolvedBrazilMatch(
  match: Match,
  resolvedById: Map<string, ReturnType<typeof resolveBracket>[number]>,
): boolean {
  if (match.stage === "group") {
    return match.home === "Brazil" || match.away === "Brazil";
  }

  const resolved = resolvedById.get(match.id);
  if (!resolved) return false;

  return (
    resolved.homeResolved.teamKey === "Brazil" || resolved.awayResolved.teamKey === "Brazil"
  );
}

export function matchIncludesTeamQuery(
  match: Match,
  query: string,
  resolvedById: Map<string, ReturnType<typeof resolveBracket>[number]>,
): boolean {
  const sides = getMatchSides(match, resolvedById);
  const home = sides.home.name.toLowerCase();
  const away = sides.away.name.toLowerCase();
  return home.includes(query) || away.includes(query);
}
