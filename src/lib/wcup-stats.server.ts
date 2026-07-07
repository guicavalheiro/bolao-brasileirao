import { createServerFn } from "@tanstack/react-start";
import { fetchWcupStats, type WcupStatsSnapshot } from "@/lib/wcup-stats";

export const getWcupStats = createServerFn({ method: "GET" }).handler(
  async (): Promise<WcupStatsSnapshot> => fetchWcupStats(),
);
