import {
  MATCHES,
  TEAMS,
  compareMatchesByKickoff,
  getMatchKickoffMs,
  getMatchStatus,
  sortMatchesByKickoff,
  type Group,
  type Match,
  type MatchStatus,
} from "./matches";

export { getMatchKickoffMs, getMatchStatus, type MatchStatus };

const dateKeyFmt = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Sao_Paulo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const timeFmt = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Sao_Paulo",
});

const dayLabelFmt = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  day: "2-digit",
  month: "short",
  timeZone: "America/Sao_Paulo",
});

const weekdayShortFmt = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  timeZone: "America/Sao_Paulo",
});

const dateShortFmt = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  timeZone: "America/Sao_Paulo",
});

const fullDayFmt = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "2-digit",
  month: "long",
  timeZone: "America/Sao_Paulo",
});

export function getDateKeyFromMs(ms: number): string {
  return dateKeyFmt.format(new Date(ms));
}

export function getTodayDateKey(now = Date.now()): string {
  return getDateKeyFromMs(now);
}

export function getYesterdayDateKey(now = Date.now()): string {
  const todayKey = getTodayDateKey(now);
  const d = new Date(`${todayKey}T12:00:00-03:00`);
  d.setDate(d.getDate() - 1);
  return dateKeyFmt.format(d);
}

export function getMatchDateKey(match: Match): string {
  return dateKeyFmt.format(new Date(match.dateBR));
}

export function getMatchTimeLabel(match: Match): string {
  return timeFmt.format(new Date(match.dateBR));
}

export function getMatchDayLabel(dateKey: string): string {
  return dayLabelFmt.format(new Date(`${dateKey}T12:00:00-03:00`));
}

export function getWeekdayShortLabel(dateKey: string): string {
  return weekdayShortFmt.format(new Date(`${dateKey}T12:00:00-03:00`));
}

export function getDateShortLabel(dateKey: string): string {
  return dateShortFmt.format(new Date(`${dateKey}T12:00:00-03:00`));
}

export function getMatchFullDayLabel(dateKey: string): string {
  return fullDayFmt.format(new Date(`${dateKey}T12:00:00-03:00`));
}

export function getNextMatch(now = Date.now()): Match | null {
  let next: Match | null = null;
  let nextKickoff = Infinity;

  for (const match of MATCHES) {
    const kickoff = getMatchKickoffMs(match);
    if (kickoff > now && kickoff < nextKickoff) {
      next = match;
      nextKickoff = kickoff;
    }
  }

  return next;
}

export function isBrazilMatch(match: Match): boolean {
  return match.home === "Brazil" || match.away === "Brazil";
}

export function getMatchGroup(match: Match): Group | null {
  if (match.stage !== "group" || !match.home) return null;
  return TEAMS[match.home]?.group ?? null;
}

export function getCalendarDates(): string[] {
  const dates = new Set(MATCHES.map(getMatchDateKey));
  return [...dates].sort();
}

export function groupMatchesByDate(matches: Match[]): Map<string, Match[]> {
  const map = new Map<string, Match[]>();

  for (const match of sortMatchesByKickoff(matches)) {
    const key = getMatchDateKey(match);
    (map.get(key) ?? map.set(key, []).get(key)!)!.push(match);
  }

  return map;
}

export function getDefaultCalendarDate(now = Date.now()): string {
  const dates = getCalendarDates();
  if (dates.length === 0) return "";

  const todayKey = dateKeyFmt.format(new Date(now));

  if (dates.includes(todayKey)) return todayKey;

  const next = dates.find((d) => new Date(`${d}T23:59:59-03:00`).getTime() >= now);
  return next ?? dates[dates.length - 1]!;
}

export type CalendarFilters = {
  dateKey?: string;
  matchday?: number | "all";
  group?: Group | "all";
  teamQuery?: string;
  matchIncludesTeamQuery?: (match: Match, query: string) => boolean;
};

export function filterCalendarMatches(filters: CalendarFilters): Match[] {
  const query = filters.teamQuery?.trim().toLowerCase() ?? "";

  return MATCHES.filter((match) => {
    if (filters.dateKey && getMatchDateKey(match) !== filters.dateKey) return false;
    if (filters.matchday && filters.matchday !== "all" && match.matchday !== filters.matchday) {
      return false;
    }
    if (filters.group && filters.group !== "all") {
      const group = getMatchGroup(match);
      if (group !== filters.group) return false;
    }
    if (query) {
      if (filters.matchIncludesTeamQuery) {
        if (!filters.matchIncludesTeamQuery(match, query)) return false;
      } else if (match.stage === "group" && match.home && match.away) {
        const home = TEAMS[match.home]!.name.toLowerCase();
        const away = TEAMS[match.away]!.name.toLowerCase();
        if (!home.includes(query) && !away.includes(query)) return false;
      } else {
        return false;
      }
    }
    return true;
  }).sort(compareMatchesByKickoff);
}

export const GROUP_COLORS: Record<Group, string> = {
  A: "oklch(0.72 0.19 145)",
  B: "oklch(0.65 0.22 25)",
  C: "oklch(0.7 0.18 60)",
  D: "oklch(0.55 0.18 250)",
  E: "oklch(0.68 0.2 330)",
  F: "oklch(0.62 0.16 200)",
  G: "oklch(0.7 0.15 170)",
  H: "oklch(0.66 0.2 40)",
  I: "oklch(0.58 0.18 280)",
  J: "oklch(0.74 0.14 120)",
  K: "oklch(0.6 0.22 15)",
  L: "oklch(0.64 0.17 220)",
};
