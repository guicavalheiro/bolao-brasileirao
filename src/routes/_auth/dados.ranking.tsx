import { createFileRoute, Link } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
import { ChartCard } from "@/components/analytics/ChartCard";
import { buildChartConfig, getVerticalBarChartLayout, withChartColors } from "@/components/analytics/chart-colors";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useAnalytics } from "@/hooks/use-analytics";
import { useIsMobile } from "@/hooks/use-mobile";

export const Route = createFileRoute("/_auth/dados/ranking")({
  component: RankingPage,
});

function RankingPage() {
  const { data } = useAnalytics();
  const isMobile = useIsMobile();
  if (!data) return null;

  const barData = withChartColors(
    data.ranking.map((m) => ({
      key: m.user.id,
      name: m.user.name,
      points: m.points,
    })),
  );
  const barConfig = buildChartConfig(
    barData.map((d) => ({ key: d.key, label: d.name, color: d.fill })),
    { key: "points", label: "Pontos" },
  );
  const barLayout = getVerticalBarChartLayout(barData.map((d) => d.name), { compact: isMobile });

  return (
    <div className="min-w-0 space-y-6">
      <ChartCard title="Ranking Completo">
        <div className="-mx-1 overflow-x-auto px-1">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="pb-3 pr-4">Pos</th>
                <th className="pb-3 pr-4">Nome</th>
                <th className="pb-3 pr-4">Jogos</th>
                <th className="pb-3 pr-4">Especiais</th>
                <th className="pb-3 pr-4">Total</th>
                <th className="pb-3">Variação</th>
              </tr>
            </thead>
            <tbody>
              {data.ranking.map((member) => (
                <tr key={member.user.id} className="border-b border-border/50">
                  <td className="py-3 pr-4 font-semibold">{member.rank}</td>
                  <td className="py-3 pr-4">
                    <Link
                      to="/dados/participante"
                      search={{ userId: member.user.id }}
                      className="font-medium hover:text-primary"
                    >
                      {member.user.name}
                    </Link>
                  </td>
                  <td className="py-3 pr-4">{member.matchPoints}</td>
                  <td className="py-3 pr-4">{member.specialPoints}</td>
                  <td className="py-3 pr-4 font-semibold text-primary">{member.points}</td>
                  <td className="py-3">
                    {member.positionChange > 0 && (
                      <span className="text-primary">▲ {member.positionChange}</span>
                    )}
                    {member.positionChange < 0 && (
                      <span className="text-destructive">▼ {Math.abs(member.positionChange)}</span>
                    )}
                    {member.positionChange === 0 && (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>

      <div className="grid min-w-0 gap-6 xl:grid-cols-2">
        <ChartCard title="Pontuação por Participante">
          <div className="min-w-0 overflow-x-auto">
          <ChartContainer
            config={barConfig}
            className="w-full min-w-[240px] max-h-[640px] overflow-y-auto"
            style={{ height: barLayout.height }}
          >
            <BarChart
              data={barData}
              layout="vertical"
              margin={{ left: 4, right: 12, top: 8, bottom: 8 }}
            >
              <CartesianGrid horizontal={false} stroke="rgba(255,255,255,0.06)" />
              <XAxis type="number" tickLine={false} axisLine={false} />
              <YAxis
                type="category"
                dataKey="name"
                tickLine={false}
                axisLine={false}
                width={barLayout.yAxisWidth}
                interval={0}
                tick={{ fontSize: 11 }}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="points" radius={4} barSize={22}>
                {barData.map((entry) => (
                  <Cell key={entry.key} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
          </div>
        </ChartCard>

        <ChartCard
          title="Variação de Posição"
          subtitle="Comparado ao ranking antes do último jogo computado"
        >
          <div className="space-y-2">
            {data.ranking
              .filter((m) => m.positionChange !== 0)
              .slice(0, 12)
              .map((member) => (
                <div
                  key={member.user.id}
                  className="flex items-center justify-between rounded-lg border border-border/60 px-3 py-2"
                >
                  <span>{member.user.name}</span>
                  {member.positionChange > 0 ? (
                    <span className="text-primary">▲ {member.positionChange}</span>
                  ) : (
                    <span className="text-destructive">▼ {Math.abs(member.positionChange)}</span>
                  )}
                </div>
              ))}
            {data.ranking.every((m) => m.positionChange === 0) && (
              <p className="text-sm text-muted-foreground">
                Ainda não há jogos suficientes para calcular variação.
              </p>
            )}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
