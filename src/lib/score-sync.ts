import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { fetchApiFootballScoredMatches } from "@/lib/api-football";
import { isWorldCupSeason, shouldFetchExternalScores } from "@/lib/score-poll";
import { buildMatchLookup, mapTeamsToInternal, resolveWcupTeamKey } from "@/lib/wcup-match-map";
import type { MatchResultRow } from "@/lib/data/standings";
import {
  fetchWcupScoredMatches,
  getWcupEffectiveScore,
  getWcupWinnerTeamName,
  type WcupMatch,
} from "@/lib/wcup";
import type { ScoredMatch, ScoreSyncUpdate } from "@/lib/scored-match";

export type { ScoreSyncUpdate } from "@/lib/scored-match";

export type SyncEnv = Record<string, string | undefined>;

export interface ScoreSyncResult {
  ok: boolean;
  source: "api-football" | "wcup2026" | "skipped";
  apiRequests: number;
  checked: number;
  mapped: number;
  updated: number;
  skipped: number;
  errors: string[];
}

function getSupabaseUrl(env: SyncEnv): string | undefined {
  return env.VITE_SUPABASE_URL ?? env.SUPABASE_URL;
}

function getSupabaseKey(env: SyncEnv): string | undefined {
  return env.SUPABASE_SERVICE_ROLE_KEY ?? env.VITE_SUPABASE_ANON_KEY ?? env.SUPABASE_ANON_KEY;
}

function getApiFootballKey(env: SyncEnv): string | undefined {
  return env.APIFOOTBALL_KEY;
}

export function createSyncSupabaseClient(env: SyncEnv = process.env as SyncEnv): SupabaseClient {
  const url = getSupabaseUrl(env);
  const key = getSupabaseKey(env);

  if (!url || !key) {
    throw new Error("Supabase URL/key ausentes para sync de placares");
  }

  return createClient(url, key);
}

const SCORE_SYNC_OVERRIDES: Record<
  string,
  { homeScore: number; awayScore: number; winnerKey?: string }
> = {
  // wcup2026 retorna placar final com ET nestes jogos; no bolão usamos 90 minutos.
  "R32-06": { homeScore: 2, awayScore: 2, winnerKey: "Belgium" },
  "R32-14": { homeScore: 2, awayScore: 2, winnerKey: "Argentina" },
};

function wcupToScored(matches: WcupMatch[]): ScoredMatch[] {
  const scored: ScoredMatch[] = [];

  for (const match of matches) {
    const score = getWcupEffectiveScore(match);
    if (!score) continue;

    scored.push({
      homeTeam: match.team1,
      awayTeam: match.team2,
      date: match.date,
      homeScore: score[0],
      awayScore: score[1],
      status: match.status,
      liveMinute: match.live_minute,
      winnerTeam: getWcupWinnerTeamName(match),
    });
  }

  return scored;
}

export function planScoreUpdates(
  matches: ScoredMatch[],
  lookup?: Map<string, string>,
): ScoreSyncUpdate[] {
  const updates: ScoreSyncUpdate[] = [];

  for (const match of matches) {
    const matchId = mapTeamsToInternal(match.homeTeam, match.awayTeam, match.date, lookup);
    if (!matchId) continue;

    const override = SCORE_SYNC_OVERRIDES[matchId];
    const winnerKey =
      override?.winnerKey ??
      (match.winnerTeam ? resolveWcupTeamKey(match.winnerTeam) : undefined);
    const homeScore = override?.homeScore ?? match.homeScore;
    const awayScore = override?.awayScore ?? match.awayScore;

    updates.push({
      matchId,
      homeScore,
      awayScore,
      status: match.status,
      liveMinute: match.liveMinute,
      ...(winnerKey ? { winnerKey } : {}),
    });
  }

  return updates;
}

async function loadAllMatchResults(
  client: SupabaseClient,
): Promise<Record<string, MatchResultRow>> {
  const { data, error } = await client
    .from("match_results")
    .select("match_id, home_score, away_score, status, winner_key");

  if (error) throw error;

  const results: Record<string, MatchResultRow> = {};
  for (const row of data ?? []) {
    results[row.match_id] = {
      home_score: row.home_score,
      away_score: row.away_score,
      status: row.status,
      winner_key: row.winner_key ?? null,
    };
  }
  return results;
}

async function loadExistingResults(
  client: SupabaseClient,
  matchIds: string[],
): Promise<
  Map<
    string,
    { home_score: number; away_score: number; status?: string | null; winner_key?: string | null }
  >
> {
  if (matchIds.length === 0) return new Map();

  const { data, error } = await client
    .from("match_results")
    .select("match_id, home_score, away_score, status, winner_key")
    .in("match_id", matchIds);

  if (error) throw error;

  return new Map((data ?? []).map((row) => [row.match_id, row]));
}

function needsUpdate(
  existing:
    | { home_score: number; away_score: number; status?: string | null; winner_key?: string | null }
    | undefined,
  update: ScoreSyncUpdate,
): boolean {
  if (!existing) return true;

  if (existing.home_score !== update.homeScore || existing.away_score !== update.awayScore) {
    return true;
  }

  if (update.status && existing.status !== update.status) return true;

  if (update.winnerKey && existing.winner_key !== update.winnerKey) return true;

  return false;
}

export async function applyScoreUpdates(
  client: SupabaseClient,
  updates: ScoreSyncUpdate[],
): Promise<{ updated: number; skipped: number }> {
  if (updates.length === 0) return { updated: 0, skipped: 0 };

  const existing = await loadExistingResults(
    client,
    updates.map((u) => u.matchId),
  );

  let updated = 0;
  let skipped = 0;

  for (const update of updates) {
    const prev = existing.get(update.matchId);

    if (!needsUpdate(prev, update)) {
      skipped++;
      continue;
    }

    const row: Record<string, unknown> = {
      match_id: update.matchId,
      home_score: update.homeScore,
      away_score: update.awayScore,
      status: update.status,
      live_minute: update.liveMinute,
      synced_at: new Date().toISOString(),
    };

    if (update.winnerKey) row.winner_key = update.winnerKey;

    const { error } = await client.from("match_results").upsert(row, { onConflict: "match_id" });

    if (error) {
      const basic: Record<string, unknown> = {
        match_id: update.matchId,
        home_score: update.homeScore,
        away_score: update.awayScore,
      };
      const basicResult = await client.from("match_results").upsert(basic, { onConflict: "match_id" });

      if (basicResult.error) throw basicResult.error;
    }

    updated++;
  }

  return { updated, skipped };
}

async function fetchScoredMatches(
  env: SyncEnv,
  at: number,
): Promise<{ matches: ScoredMatch[]; source: ScoreSyncResult["source"]; apiRequests: number; errors: string[] }> {
  const apiKey = getApiFootballKey(env);
  const errors: string[] = [];

  if (apiKey) {
    try {
      const { matches, apiRequests } = await fetchApiFootballScoredMatches(apiKey, at);
      if (matches.length > 0) {
        return { matches, source: "api-football", apiRequests, errors };
      }
      errors.push("API-Football retornou 0 jogos (possível cota esgotada)");
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
  }

  try {
    const wcupMatches = await fetchWcupScoredMatches(at);
    return { matches: wcupToScored(wcupMatches), source: "wcup2026", apiRequests: 0, errors };
  } catch (error) {
    errors.push(error instanceof Error ? error.message : String(error));
    return { matches: [], source: "wcup2026", apiRequests: 0, errors };
  }
}

export async function runScoreSync(
  env: SyncEnv = process.env as SyncEnv,
  at = Date.now(),
  options?: { force?: boolean },
): Promise<ScoreSyncResult> {
  const result: ScoreSyncResult = {
    ok: true,
    source: "skipped",
    apiRequests: 0,
    checked: 0,
    mapped: 0,
    updated: 0,
    skipped: 0,
    errors: [],
  };

  if (!options?.force) {
    if (!isWorldCupSeason(at)) return result;
    if (!shouldFetchExternalScores(at)) return result;
  }

  try {
    const fetched = await fetchScoredMatches(env, at);
    result.source = fetched.source;
    result.apiRequests = fetched.apiRequests;
    result.errors.push(...fetched.errors);
    result.checked = fetched.matches.length;

    const client = createSyncSupabaseClient(env);
    const existingResults = await loadAllMatchResults(client);
    const lookup = buildMatchLookup(existingResults);
    const updates = planScoreUpdates(fetched.matches, lookup);
    result.mapped = updates.length;

    if (updates.length === 0) return result;

    const { updated, skipped } = await applyScoreUpdates(client, updates);

    result.updated = updated;
    result.skipped = skipped;
  } catch (error) {
    result.ok = false;
    result.errors.push(error instanceof Error ? error.message : String(error));
  }

  return result;
}
