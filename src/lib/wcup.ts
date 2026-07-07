import { dateKeyUtc } from "@/lib/score-poll";

export const WCUP_API_BASE = "https://wcup2026.org/api/data.php";

export type WcupMatchStatus = "scheduled" | "live" | "finished";
export type WcupMatchWinner = "team1" | "team2" | "draw" | null;

export interface WcupMatch {
  id: number;
  round: string;
  group: string;
  team1: string;
  team2: string;
  status: WcupMatchStatus;
  score: [number, number] | null;
  penalties?: [number, number] | null;
  winner?: WcupMatchWinner;
  live_minute: number | null;
  date: string;
  time: string;
  datetime: number;
  ground: string;
}

export interface WcupScorer {
  name: string;
  team: string;
  goals: number;
}

export interface WcupResponse {
  ok: boolean;
  action: string;
  updated?: number;
  matches?: WcupMatch[];
  scorers?: WcupScorer[];
  error?: string;
}

function getWcupHeaders(): Record<string, string> {
  const headers: Record<string, string> = { Accept: "application/json" };
  // User-Agent é header proibido no fetch do browser (Safari/iOS falha com "Load failed").
  if (typeof window === "undefined") {
    headers["User-Agent"] = "BolaoDosGuri/1.0 (+https://github.com/bolao-dos-guri)";
  }
  return headers;
}

async function fetchWcupJson(action: string, params?: Record<string, string>): Promise<WcupResponse> {
  const search = new URLSearchParams({ action, ...params });
  const url = `${WCUP_API_BASE}?${search}`;
  const res = await fetch(url, { headers: getWcupHeaders() });

  if (!res.ok) {
    throw new Error(`wcup2026 HTTP ${res.status}`);
  }

  const data = (await res.json()) as WcupResponse;

  if (!data.ok) {
    throw new Error(data.error ?? "wcup2026 resposta inválida");
  }

  return data;
}

export async function fetchWcupMatches(
  action: "today" | "live" | "all" = "today",
): Promise<WcupMatch[]> {
  const data = await fetchWcupJson(action);

  if (!data.matches) {
    throw new Error(data.error ?? "wcup2026 resposta inválida");
  }

  return data.matches;
}

export async function fetchWcupScorers(): Promise<WcupScorer[]> {
  const data = await fetchWcupJson("scorers");
  return data.scorers ?? [];
}

export async function fetchWcupAllMatches(): Promise<WcupMatch[]> {
  return fetchWcupMatches("all");
}

/** Placar para estatísticas: jogos encerrados com score na API. */
export function getWcupFinishedScore(match: WcupMatch): [number, number] | null {
  if (match.status !== "finished" || !match.score) return null;
  return match.score;
}

/** wcup2026 inclui gols da prorrogação em `score` quando `live_minute` > 90. */
function isWcupPastRegularTime(match: WcupMatch): boolean {
  return match.live_minute != null && match.live_minute > 90;
}

export function getWcupWinnerTeamName(match: WcupMatch): string | null {
  if (match.winner === "team1") return match.team1;
  if (match.winner === "team2") return match.team2;
  return null;
}

/** Placar efetivo: ao vivo sem score na API assume 0×0. Jogos encerrados usam o placar do tempo regulamentar. */
export function getWcupEffectiveScore(match: WcupMatch): [number, number] | null {
  if (isWcupPastRegularTime(match)) return null;
  if (match.score) return match.score;
  if (match.status === "live") return [0, 0];
  return null;
}

function withEffectiveScore(match: WcupMatch): WcupMatch {
  const score = getWcupEffectiveScore(match);
  return score ? { ...match, score } : match;
}

function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

function dateKeyInBrasilia(at: number): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(at));
}

/** Datas civis recentes (BR + UTC) para incluir jogos já encerrados no fallback. */
export function getWcupRecentDateKeys(at = Date.now()): Set<string> {
  const brToday = dateKeyInBrasilia(at);
  const utcToday = dateKeyUtc(at);
  return new Set([
    brToday,
    addDays(brToday, -1),
    addDays(brToday, 1),
    utcToday,
    addDays(utcToday, -1),
  ]);
}

function isRecentWcupMatch(match: WcupMatch, at: number): boolean {
  return getWcupRecentDateKeys(at).has(match.date);
}

function mergeScoredWcupMatch(
  byId: Map<number, WcupMatch>,
  match: WcupMatch,
  at: number,
  options?: { requireRecentDate?: boolean },
): void {
  if (match.status !== "live" && match.status !== "finished") return;
  if (options?.requireRecentDate && !isRecentWcupMatch(match, at)) return;

  const score = getWcupEffectiveScore(match);
  if (!score) return;

  byId.set(match.id, withEffectiveScore(match));
}

/** Jogos com placar disponível (ao vivo ou encerrados). */
export async function fetchWcupScoredMatches(at = Date.now()): Promise<WcupMatch[]> {
  const [today, live, all] = await Promise.all([
    fetchWcupMatches("today"),
    fetchWcupMatches("live").catch(() => [] as WcupMatch[]),
    fetchWcupMatches("all").catch(() => [] as WcupMatch[]),
  ]);

  const byId = new Map<number, WcupMatch>();

  for (const match of [...today, ...live]) {
    mergeScoredWcupMatch(byId, match, at);
  }

  for (const match of all) {
    mergeScoredWcupMatch(byId, match, at, { requireRecentDate: true });
  }

  return [...byId.values()];
}
