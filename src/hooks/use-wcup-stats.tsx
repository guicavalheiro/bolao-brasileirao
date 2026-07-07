import { useCallback, useEffect, useState } from "react";
import type { WcupStatsSnapshot } from "@/lib/wcup-stats";
import { getWcupStats } from "@/lib/wcup-stats.server";

const STALE_MS = 15 * 60 * 1000;

export function useWcupStats() {
  const [data, setData] = useState<WcupStatsSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setError(null);

    try {
      setData(await getWcupStats());
    } catch (err) {
      console.error(err);
      const message = err instanceof Error ? err.message : "";
      setError(
        message === "Load failed" || message === "Failed to fetch"
          ? "Não foi possível carregar as estatísticas da Copa. Verifique sua conexão e tente novamente."
          : message || "Erro ao carregar estatísticas da Copa",
      );
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();

    const id = setInterval(() => {
      refresh(true).catch(() => {});
    }, STALE_MS);

    return () => clearInterval(id);
  }, [refresh]);

  return { data, loading, error, refresh };
}
