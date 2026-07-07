import { useEffect, useRef } from "react";
import { isWorldCupSeason, SCORE_SYNC_RECHECK_MS } from "@/lib/score-poll";
import { getMatchResults, type MatchResult } from "@/lib/store";

function notifyBolaoChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("bolao:change"));
  }
}

function resultsSignature(rows: MatchResult[]): string {
  return rows
    .map((r) => `${r.match_id}:${r.home_score}:${r.away_score}:${r.status ?? ""}:${r.live_minute ?? ""}:${r.winner_key ?? ""}`)
    .sort()
    .join("|");
}

/**
 * Poll do Supabase para placares atualizados pelo cron/admin.
 * Não chama API externa — só lê match_results.
 */
export function useMatchResultsPoll() {
  const lastSig = useRef<string | null>(null);

  useEffect(() => {
    if (!isWorldCupSeason()) return;

    let cancelled = false;

    async function poll() {
      try {
        const rows = await getMatchResults();
        if (cancelled) return;

        const sig = resultsSignature(rows);
        if (lastSig.current !== null && sig !== lastSig.current) {
          notifyBolaoChange();
        }
        lastSig.current = sig;
      } catch (error) {
        console.warn("Falha ao buscar placares:", error);
      }
    }

    poll();
    const id = setInterval(poll, SCORE_SYNC_RECHECK_MS);

    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);
}
