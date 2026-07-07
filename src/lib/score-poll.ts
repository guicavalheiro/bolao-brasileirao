import {
  MATCHES,
  MATCH_HIDE_MS_AFTER_KICKOFF,
  WORLD_CUP_END_BR,
  WORLD_CUP_START_BR,
  getMatchKickoffMs,
} from "@/lib/data/matches";

/** Intervalo durante jogos ao vivo (3 min; ~20 syncs por janela de ~2h45 por partida). */
export const LIVE_SCORE_SYNC_MS = 3 * 60_000;

/** Revalida se entrou janela de jogo (sem chamar API). */
export const SCORE_SYNC_RECHECK_MS = 60_000;

const PRE_KICKOFF_MS = 30 * 60_000;

function dateKeyInBrasilia(at: number): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(at));
}

function isMatchLiveWindow(matchKickoff: number, at: number): boolean {
  return at >= matchKickoff && at < matchKickoff + MATCH_HIDE_MS_AFTER_KICKOFF;
}

/** Há jogo nosso em andamento agora? */
export function hasLiveBolaoMatch(at = Date.now()): boolean {
  return MATCHES.some((m) => isMatchLiveWindow(getMatchKickoffMs(m), at));
}

/** Há jogo nosso hoje (horário de Brasília)? */
export function hasBolaoMatchToday(at = Date.now()): boolean {
  const today = dateKeyInBrasilia(at);
  return MATCHES.some((m) => dateKeyInBrasilia(getMatchKickoffMs(m)) === today);
}

/** Algum jogo começa nos próximos 30 min? */
export function hasBolaoMatchStartingSoon(at = Date.now()): boolean {
  return MATCHES.some((m) => {
    const kickoff = getMatchKickoffMs(m);
    return at < kickoff && kickoff - at <= PRE_KICKOFF_MS;
  });
}

export function isWorldCupSeason(at = Date.now()): boolean {
  return (
    at >= new Date(WORLD_CUP_START_BR).getTime() &&
    at <= new Date(WORLD_CUP_END_BR).getTime()
  );
}

const POST_MATCH_MS = 15 * 60_000;

/** Janela de sync por partida: 30 min antes → 2h15 depois do apito. */
function isInMatchSyncWindow(matchKickoff: number, at: number): boolean {
  const windowStart = matchKickoff - PRE_KICKOFF_MS;
  const windowEnd = matchKickoff + MATCH_HIDE_MS_AFTER_KICKOFF + POST_MATCH_MS;
  return at >= windowStart && at <= windowEnd;
}

/**
 * Quando devemos chamar a API externa de placares.
 * Só perto de cada jogo (pré-partida até pouco após o fim) — não o dia inteiro.
 */
export function shouldFetchExternalScores(at = Date.now()): boolean {
  if (!isWorldCupSeason(at)) return false;
  return MATCHES.some((m) => isInMatchSyncWindow(getMatchKickoffMs(m), at));
}

/** Intervalo até o próximo sync que pode chamar API. */
export function getScoreSyncIntervalMs(at = Date.now()): number {
  if (!isWorldCupSeason(at)) return SCORE_SYNC_RECHECK_MS;
  if (hasLiveBolaoMatch(at) || hasBolaoMatchStartingSoon(at)) {
    return LIVE_SCORE_SYNC_MS;
  }
  return SCORE_SYNC_RECHECK_MS;
}

/** Dia civil UTC (API-Football usa timezone UTC). */
export function dateKeyUtc(at: number): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "UTC",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(at));
}

/** Data UTC para o parâmetro `date` da API (1 req por sync). */
export function getApiFootballFetchDates(at = Date.now()): string[] {
  return [dateKeyUtc(at)];
}
