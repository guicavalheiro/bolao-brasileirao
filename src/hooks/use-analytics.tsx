import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getAnalyticsSnapshot, type AnalyticsSnapshot } from "@/lib/analytics";
import { isWorldCupSeason, SCORE_SYNC_RECHECK_MS } from "@/lib/score-poll";
import { subscribe } from "@/lib/store";

type AnalyticsContextValue = {
  data: AnalyticsSnapshot | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
};

const AnalyticsContext = createContext<AnalyticsContextValue | null>(null);

export function AnalyticsProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AnalyticsSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function refresh(silent = false) {
    if (!silent) setLoading(true);
    setError(null);

    try {
      setData(await getAnalyticsSnapshot());
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Erro ao carregar dados");
    } finally {
      if (!silent) setLoading(false);
    }
  }

  useEffect(() => {
    refresh();

    const onChange = () => {
      refresh(true).catch(() => {});
    };

    const unsub = subscribe(onChange);

    if (!isWorldCupSeason()) return unsub;

    const id = setInterval(onChange, SCORE_SYNC_RECHECK_MS);
    return () => {
      unsub();
      clearInterval(id);
    };
  }, []);

  return (
    <AnalyticsContext.Provider value={{ data, loading, error, refresh }}>
      {children}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics() {
  const ctx = useContext(AnalyticsContext);

  if (!ctx) {
    throw new Error("useAnalytics must be used within AnalyticsProvider");
  }

  return ctx;
}
