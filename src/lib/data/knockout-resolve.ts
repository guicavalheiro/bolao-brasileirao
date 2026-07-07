import type { MatchResultRow } from "./standings";
import {
  computeAllGroupStandings,
  getMatchWinner,
  getTeamAtGroupRank,
} from "./standings";
import { TEAMS, MATCHES, sortMatchesByKickoff, type Match, type Stage, type Team } from "./matches";
import {
  formatThirdPoolLabel,
  KNOCKOUT_BRACKET_DEFS,
  type BracketMatchDef,
  type BracketSlot,
  type ResolvedBracketMatch,
  type ResolvedParticipant,
} from "./knockout-bracket";
import type { TeamStanding } from "./standings";

const GROUP_RANK_LABEL: Record<1 | 2, string> = {
  1: "1º",
  2: "2º",
};

function resolveSlot(
  slot: BracketSlot,
  standings: Record<Group, TeamStanding[]>,
  winners: Map<string, string>,
  losers: Map<string, string>,
): ResolvedParticipant {
  if (slot.kind === "group-rank") {
    const teamKey = getTeamAtGroupRank(standings, slot.group, slot.rank);
    return {
      teamKey,
      label: teamKey ? TEAMS[teamKey]!.name : `${GROUP_RANK_LABEL[slot.rank]} Grupo ${slot.group}`,
    };
  }

  if (slot.kind === "third-pool") {
    return {
      teamKey: null,
      label: formatThirdPoolLabel(slot.pools),
    };
  }

  if (slot.kind === "team") {
    return {
      teamKey: slot.teamKey,
      label: TEAMS[slot.teamKey]?.name ?? slot.teamKey,
    };
  }

  if (slot.kind === "winner") {
    const teamKey = winners.get(slot.matchId) ?? null;
    return {
      teamKey,
      label: teamKey ? TEAMS[teamKey]!.name : `Vencedor ${slot.matchId}`,
    };
  }

  const teamKey = losers.get(slot.matchId) ?? null;
  return {
    teamKey,
    label: teamKey ? TEAMS[teamKey]!.name : `Perdedor ${slot.matchId}`,
  };
}

const STAGE_ORDER: Stage[] = ["r32", "r16", "qf", "sf", "third", "final"];

export function resolveBracket(
  defs: BracketMatchDef[],
  shellMatches: Match[],
  results: Record<string, MatchResultRow & { live_minute?: number | null }>,
): ResolvedBracketMatch[] {
  const standings = computeAllGroupStandings(results);
  const winners = new Map<string, string>();
  const losers = new Map<string, string>();
  const matchById = new Map(shellMatches.map((m) => [m.id, m]));

  const sorted = [...defs].sort(
    (a, b) => STAGE_ORDER.indexOf(a.stage) - STAGE_ORDER.indexOf(b.stage),
  );

  const resolved = new Map<string, ResolvedBracketMatch>();

  for (const def of sorted) {
    const homeResolved = resolveSlot(def.home, standings, winners, losers);
    const awayResolved = resolveSlot(def.away, standings, winners, losers);
    const result = results[def.id];
    const shell = matchById.get(def.id);

    let winnerKey: string | null = null;

    if (shell && result && homeResolved.teamKey && awayResolved.teamKey) {
      winnerKey = getMatchWinner(
        { ...shell, home: homeResolved.teamKey, away: awayResolved.teamKey },
        result,
      );
      if (winnerKey) {
        winners.set(def.id, winnerKey);
        const loser =
          winnerKey === homeResolved.teamKey ? awayResolved.teamKey : homeResolved.teamKey;
        if (loser) losers.set(def.id, loser);
      }
    }

    resolved.set(def.id, {
      ...def,
      homeResolved,
      awayResolved,
      homeScore: result?.home_score,
      awayScore: result?.away_score,
      status: result?.status,
      liveMinute: result?.live_minute,
      winnerKey,
    });
  }

  return defs.map((def) => resolved.get(def.id)!);
}

/** Confrontos do mata-mata com os dois times já definidos (via classificação ou jogos anteriores). */
export function buildPlayableKnockoutMatches(
  resolved: ResolvedBracketMatch[],
  shells: readonly Match[],
): Match[] {
  const shellById = new Map(shells.map((m) => [m.id, m]));
  const matches: Match[] = [];

  for (const bracket of resolved) {
    const home = bracket.homeResolved.teamKey;
    const away = bracket.awayResolved.teamKey;
    if (!home || !away) continue;

    const shell = shellById.get(bracket.id);
    if (!shell) continue;

    matches.push({ ...shell, home, away });
  }

  return sortMatchesByKickoff(matches);
}

export type MatchParticipants = { home: Team | null; away: Team | null };

/** Times exibíveis por jogo (grupos direto; mata-mata via chaveamento). */
export function buildMatchParticipantsMap(
  results: Record<string, MatchResultRow & { live_minute?: number | null }>,
): Map<string, MatchParticipants> {
  const map = new Map<string, MatchParticipants>();

  for (const match of MATCHES) {
    if (match.stage === "group" && match.home && match.away) {
      map.set(match.id, { home: TEAMS[match.home], away: TEAMS[match.away] });
    }
  }

  const knockoutShells = MATCHES.filter((m) => m.stage !== "group");
  const resolved = resolveBracket(KNOCKOUT_BRACKET_DEFS, knockoutShells, results);

  for (const bracket of resolved) {
    map.set(bracket.id, {
      home: bracket.homeResolved.teamKey ? TEAMS[bracket.homeResolved.teamKey] : null,
      away: bracket.awayResolved.teamKey ? TEAMS[bracket.awayResolved.teamKey] : null,
    });
  }

  return map;
}
