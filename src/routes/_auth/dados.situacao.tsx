import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ChartCard } from "@/components/analytics/ChartCard";
import { KpiCard } from "@/components/analytics/KpiCard";
import { useAnalytics } from "@/hooks/use-analytics";
import { useSession } from "@/hooks/use-session";
import type { AnalyticsSnapshot } from "@/lib/analytics";

export const Route = createFileRoute("/_auth/dados/situacao")({
  component: SituacaoPage,
});

type SortKey = "name" | "groups" | "specials" | "status";
type SortDir = "asc" | "desc";
type BetCoverageRow = AnalyticsSnapshot["betCoverage"][number];

function SortableHeader({
  label,
  active,
  dir,
  onClick,
  className = "",
}: {
  label: string;
  active: boolean;
  dir: SortDir;
  onClick: () => void;
  className?: string;
}) {
  return (
    <th className={`pb-3 pr-4 ${className}`}>
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-1 font-medium text-muted-foreground transition hover:text-foreground"
      >
        {label}
        <span className="text-xs opacity-70">{active ? (dir === "asc" ? "▲" : "▼") : "↕"}</span>
      </button>
    </th>
  );
}

function SituacaoPage() {
  const { user, ready } = useSession();
  const { data } = useAnalytics();
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const sortedRows = useMemo(() => {
    if (!data) return [];

    const rows = [...data.betCoverage];

    rows.sort((a, b) => {
      let cmp = 0;

      switch (sortKey) {
        case "name":
          cmp = a.user.name.localeCompare(b.user.name, "pt-BR");
          break;
        case "groups":
          cmp = a.groupBets - b.groupBets;
          break;
        case "specials":
          cmp = a.specialBets - b.specialBets;
          break;
        case "status":
          cmp = Number(a.complete) - Number(b.complete);
          break;
      }

      return sortDir === "asc" ? cmp : -cmp;
    });

    return rows;
  }, [data, sortKey, sortDir]);

  if (!ready) return null;

  if (!user?.isAdmin) {
    return <Navigate to="/dados/inteligencia" replace />;
  }

  if (!data) return null;

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"));
      return;
    }

    setSortKey(key);
    setSortDir("asc");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl">Situação das Apostas</h2>
        <p className="text-sm text-muted-foreground">
          Acompanhe quem completou palpites da fase de grupos e especiais.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard
          icon="✅"
          label="Bolões Completos"
          value={data.coverageSummary.complete}
          hint="Grupos + especiais"
        />
        <KpiCard
          icon="⚠️"
          label="Bolões Incompletos"
          value={data.coverageSummary.incomplete}
        />
        <KpiCard
          icon="⭐"
          label="Especiais Preenchidas"
          value={data.coverageSummary.specialsFilled}
          hint={`de ${data.participants}`}
        />
      </div>

      <ChartCard title="Status por Participante">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <SortableHeader
                  label="Nome"
                  active={sortKey === "name"}
                  dir={sortDir}
                  onClick={() => toggleSort("name")}
                />
                <SortableHeader
                  label="Grupos"
                  active={sortKey === "groups"}
                  dir={sortDir}
                  onClick={() => toggleSort("groups")}
                />
                <SortableHeader
                  label="Especiais"
                  active={sortKey === "specials"}
                  dir={sortDir}
                  onClick={() => toggleSort("specials")}
                />
                <SortableHeader
                  label="Status"
                  active={sortKey === "status"}
                  dir={sortDir}
                  onClick={() => toggleSort("status")}
                  className="pb-3"
                />
              </tr>
            </thead>
            <tbody>
              {sortedRows.map((row: BetCoverageRow) => (
                <tr key={row.user.id} className="border-b border-border/50">
                  <td className="py-3 pr-4 font-medium">{row.user.name}</td>
                  <td className="py-3 pr-4">
                    {row.groupBets}/{row.groupTotal}
                  </td>
                  <td className="py-3 pr-4">
                    {row.specialBets}/{row.specialTotal}
                  </td>
                  <td className="py-3">{row.complete ? "✅" : "⚠️"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  );
}
