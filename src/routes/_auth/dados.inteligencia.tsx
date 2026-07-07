import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from "recharts";
import { DayConsensusSection } from "@/components/analytics/DayConsensus";
import { ChartCard } from "@/components/analytics/ChartCard";
import { CHART_COLORS } from "@/components/analytics/chart-colors";
import { KpiCard } from "@/components/analytics/KpiCard";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useAnalytics } from "@/hooks/use-analytics";
import { useIsMobile } from "@/hooks/use-mobile";
import { SPECIAL_LABELS } from "@/lib/analytics";

export const Route = createFileRoute("/_auth/dados/inteligencia")({
  component: InteligenciaPage,
});

const PIE_COLORS = CHART_COLORS;

const SPECIAL_CARDS = [
  { key: "champion", title: "Campeão Mais Apostado", icon: "🏆" },
  { key: "runner_up", title: "Vice Mais Apostado", icon: "🥈" },
  { key: "third_place", title: "3º Colocado Mais Apostado", icon: "🥉" },
  { key: "golden_boot", title: "Artilheiro Mais Apostado", icon: "👟" },
  { key: "golden_ball", title: "Bola de Ouro Mais Apostada", icon: "⚽" },
  { key: "golden_glove", title: "Melhor Goleiro Mais Apostado", icon: "🧤" },
] as const;

function DonutPanel({
  title,
  icon,
  items,
}: {
  title: string;
  icon: string;
  items: Array<{ label: string; count: number; pct: number }>;
}) {
  const pieData = items.slice(0, 5).map((item, i) => ({
    name: item.label,
    value: item.count,
    fill: PIE_COLORS[i % PIE_COLORS.length],
  }));

  const chartConfig = Object.fromEntries(
    pieData.map((d) => [d.name, { label: d.name, color: d.fill }]),
  );

  return (
    <ChartCard title={`${icon} ${title}`}>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">Sem apostas registradas.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-[180px_1fr]">
          <ChartContainer config={chartConfig} className="mx-auto h-[180px] w-[180px]">
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={78}>
                {pieData.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ChartContainer>

          <div className="space-y-2">
            {items.slice(0, 5).map((item, i) => (
              <div key={item.label} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: PIE_COLORS[i % PIE_COLORS.length] }}
                  />
                  <span>{item.label}</span>
                </div>
                <span className="text-muted-foreground">
                  {item.count} · {item.pct}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </ChartCard>
  );
}

function InteligenciaPage() {
  const { data } = useAnalytics();
  const isMobile = useIsMobile();
  if (!data) return null;

  const topChampion = data.specialConsensus.champion?.[0];
  const topScorer = data.specialConsensus.golden_boot?.[0];

  const teamBarData = data.teamMentions.map((item, i) => ({
    ...item,
    fill: PIE_COLORS[i % PIE_COLORS.length],
  }));

  const teamBarConfig = Object.fromEntries([
    ["count", { label: "Menções", color: PIE_COLORS[0] }],
    ...teamBarData.map((d) => [d.team, { label: d.team, color: d.fill }]),
  ]);

  const heatmapTeams = [
    ...new Set(data.championRunnerHeatmap.flatMap((h) => [h.champion, h.runnerUp])),
  ].slice(0, 6);

  return (
    <div className="min-w-0 space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl">Inteligência das Apostas</h2>
        <p className="text-sm text-muted-foreground">
          Veja como os participantes estão apostando nas categorias especiais e principais.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard icon="👥" label="Participantes" value={data.participants} />
        <KpiCard
          icon="🎯"
          label="Consenso no Campeão"
          value={topChampion ? `${topChampion.pct}%` : "—"}
          hint={topChampion?.label}
        />
        <KpiCard
          icon="👟"
          label="Consenso no Artilheiro"
          value={topScorer ? `${topScorer.pct}%` : "—"}
          hint={topScorer?.label}
        />
        <KpiCard
          icon="🌍"
          label="Seleções Citadas"
          value={data.teamMentions.length}
          hint="Em campeão, vice e 3º"
        />
      </div>

      <DayConsensusSection
        dayConsensus={data.dayConsensus}
        consensusDates={data.consensusDates}
      />

      <div className="grid gap-6 xl:grid-cols-2">
        {SPECIAL_CARDS.map((card) => (
          <DonutPanel
            key={card.key}
            title={card.title}
            icon={card.icon}
            items={data.specialConsensus[card.key] ?? []}
          />
        ))}
      </div>

      <div className="grid min-w-0 gap-6 xl:grid-cols-2">
        <ChartCard title="Seleções Mais Citadas (Geral)">
          <div className="min-w-0 overflow-x-auto">
          <ChartContainer config={teamBarConfig} className="h-[320px] w-full min-w-[260px]">
            <BarChart data={teamBarData} layout="vertical" margin={{ left: isMobile ? 0 : 24, right: 8 }}>
              <CartesianGrid horizontal={false} stroke="rgba(255,255,255,0.06)" />
              <XAxis type="number" tickLine={false} axisLine={false} />
              <YAxis
                type="category"
                dataKey="team"
                tickLine={false}
                axisLine={false}
                width={isMobile ? 64 : 100}
                tick={{ fontSize: isMobile ? 10 : 12 }}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="count" radius={4}>
                {teamBarData.map((entry) => (
                  <Cell key={entry.team} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
          </div>
        </ChartCard>

        <ChartCard
          title="Heatmap Campeão × Vice"
          subtitle="Combinações mais apostadas entre os participantes"
        >
          {data.championRunnerHeatmap.length === 0 ? (
            <p className="text-sm text-muted-foreground">Sem combinações registradas.</p>
          ) : (
            <div className="-mx-1 overflow-x-auto px-1">
              <table className="w-full min-w-[300px] text-xs">
                <thead>
                  <tr>
                    <th className="p-2 text-left">Campeão \ Vice</th>
                    {heatmapTeams.map((team) => (
                      <th key={team} className="p-2 text-center">
                        {team.split(" ")[0]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {heatmapTeams.map((champion) => (
                    <tr key={champion}>
                      <td className="p-2 font-medium">{champion.split(" ")[0]}</td>
                      {heatmapTeams.map((runnerUp) => {
                        const cell = data.championRunnerHeatmap.find(
                          (h) => h.champion === champion && h.runnerUp === runnerUp,
                        );
                        const count = cell?.count ?? 0;
                        const intensity = count
                          ? Math.min(0.85, 0.15 + count * 0.12)
                          : 0;

                        return (
                          <td key={runnerUp} className="p-1">
                            <div
                              className="flex h-10 items-center justify-center rounded-md text-xs font-medium"
                              style={{
                                background: count
                                  ? `rgba(34, 197, 94, ${intensity})`
                                  : "rgba(255,255,255,0.04)",
                              }}
                            >
                              {count || ""}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </ChartCard>
      </div>

      <ChartCard title="Insights Principais">
        <div className="grid gap-3 md:grid-cols-2">
          {data.insights.map((insight) => (
            <div
              key={insight}
              className="rounded-lg border border-border/60 bg-background/40 px-4 py-3 text-sm"
            >
              {insight}
            </div>
          ))}
        </div>
      </ChartCard>

      <p className="text-center text-xs text-muted-foreground">
        Os dados são atualizados ao clicar em Atualizar ou ao recarregar a página.
      </p>
    </div>
  );
}
