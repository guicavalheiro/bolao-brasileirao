import { createFileRoute } from "@tanstack/react-router";
import { AnalyticsShell } from "@/components/analytics/AnalyticsShell";

export const Route = createFileRoute("/_auth/dados")({
  component: AnalyticsShell,
});
