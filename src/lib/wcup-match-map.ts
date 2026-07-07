import { KNOCKOUT_BRACKET_DEFS } from "@/lib/data/knockout-bracket";
import { resolveBracket } from "@/lib/data/knockout-resolve";
import { MATCHES, TEAMS } from "@/lib/data/matches";
import type { MatchResultRow } from "@/lib/data/standings";

const TEAM_ALIASES: Record<string, string> = {
  "south korea": "Korea Republic",
  "korea republic": "Korea Republic",
  "czech republic": "Czechia",
  czechia: "Czechia",
  "bosnia and herzegovina": "Bosnia-Herzegovina",
  "bosnia herzegovina": "Bosnia-Herzegovina",
  "bosnia & herzegovina": "Bosnia-Herzegovina",
  turkey: "Türkiye",
  turkiye: "Türkiye",
  türkiye: "Türkiye",
  "cote divoire": "Côte d'Ivoire",
  "cote d'ivoire": "Côte d'Ivoire",
  "ivory coast": "Côte d'Ivoire",
  iran: "IR Iran",
  "ir iran": "IR Iran",
  usa: "United States",
  "united states": "United States",
  "dr congo": "Congo DR",
  "congo dr": "Congo DR",
  "democratic republic of congo": "Congo DR",
  curacao: "Curaçao",
  curaçao: "Curaçao",
};

function stripDiacritics(value: string): string {
  return value.normalize("NFD").replace(/\p{M}/gu, "");
}

function normalizeToken(value: string): string {
  return stripDiacritics(value)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const TEAM_LOOKUP = (() => {
  const map = new Map<string, string>();

  for (const [key, team] of Object.entries(TEAMS)) {
    map.set(normalizeToken(key), key);
    map.set(normalizeToken(team.name), key);
    map.set(normalizeToken(team.code), key);
  }

  for (const [alias, key] of Object.entries(TEAM_ALIASES)) {
    map.set(normalizeToken(alias), key);
  }

  return map;
})();

export function resolveWcupTeamKey(name: string): string | null {
  return TEAM_LOOKUP.get(normalizeToken(name)) ?? null;
}

function dateKeyInBrasilia(iso: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(iso));
}

function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

function registerMatchPair(
  map: Map<string, string>,
  dateBR: string,
  home: string,
  away: string,
  matchId: string,
) {
  const date = dateKeyInBrasilia(dateBR);
  map.set(`${date}|${home}|${away}`, matchId);
}

const STATIC_MATCH_LOOKUP = (() => {
  const map = new Map<string, string>();

  for (const match of MATCHES) {
    if (match.home && match.away) {
      registerMatchPair(map, match.dateBR, match.home, match.away, match.id);
    }
  }

  for (const def of KNOCKOUT_BRACKET_DEFS) {
    if (def.home.kind === "team" && def.away.kind === "team") {
      registerMatchPair(map, def.dateBR, def.home.teamKey, def.away.teamKey, def.id);
    }
  }

  return map;
})();

/** Lookup estático + confrontos do mata-mata resolvidos com placares já salvos. */
export function buildMatchLookup(
  results?: Record<string, MatchResultRow & { live_minute?: number | null }>,
): Map<string, string> {
  const map = new Map(STATIC_MATCH_LOOKUP);
  if (!results) return map;

  const shells = MATCHES.filter((m) => m.stage !== "group");
  const resolved = resolveBracket(KNOCKOUT_BRACKET_DEFS, shells, results);

  for (const bracket of resolved) {
    const home = bracket.homeResolved.teamKey;
    const away = bracket.awayResolved.teamKey;
    if (!home || !away) continue;
    registerMatchPair(map, bracket.dateBR, home, away, bracket.id);
  }

  return map;
}

export function resolveInternalMatchId(
  homeKey: string,
  awayKey: string,
  wcupDate: string,
  lookup: Map<string, string> = STATIC_MATCH_LOOKUP,
): string | null {
  const candidates = [wcupDate, addDays(wcupDate, -1), addDays(wcupDate, 1)];

  for (const date of candidates) {
    const id =
      lookup.get(`${date}|${homeKey}|${awayKey}`) ??
      lookup.get(`${date}|${awayKey}|${homeKey}`);
    if (id) return id;
  }

  return null;
}

export function mapTeamsToInternal(
  team1: string,
  team2: string,
  date: string,
  lookup: Map<string, string> = STATIC_MATCH_LOOKUP,
): string | null {
  const home = resolveWcupTeamKey(team1);
  const away = resolveWcupTeamKey(team2);

  if (!home || !away) return null;

  return resolveInternalMatchId(home, away, date, lookup);
}

/** @deprecated use mapTeamsToInternal */
export const mapWcupMatchToInternal = mapTeamsToInternal;
