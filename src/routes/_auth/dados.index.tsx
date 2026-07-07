import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";
import { buildResolvedBracketById, getMatchSides, toResultsMap } from "@/lib/data/match-display";
import { ChartCard } from "@/components/analytics/ChartCard";
import { buildChartConfig, withChartColors } from "@/components/analytics/chart-colors";
import { KpiCard } from "@/components/analytics/KpiCard";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useAnalytics } from "@/hooks/use-analytics";
import { useMemo } from "react";
import { Flag } from "@/components/Flag";

export const Route = createFileRoute("/_auth/dados/")({
  component: DashboardPage,
});

function DashboardPage() {
  const { data } = useAnalytics();

  const resolvedById = useMemo(
    () =>
      data
        ? buildResolvedBracketById(
            toResultsMap(Object.fromEntries(data.matchResults.map((r) => [r.match_id, r]))),
          )
        : new Map(),
    [data],
  );

  if (!data) return null;

  const distributionData = withChartColors(
    data.pointsDistribution.map((bucket, i) => ({
      key: `bucket-${i}`,
      range: bucket.range,
      count: bucket.count,
    })),
  );
  const distributionConfig = buildChartConfig(
    distributionData.map((d) => ({ key: d.key, label: d.range, color: d.fill })),
    { key: "count", label: "Participantes" },
  );

  const leaderColors = ["#22c55e", "#3b82f6", "#f59e0b", "#a855f7", "#ef4444"];
  const evolutionKeys = data.leaderEvolution[0]
    ? Object.keys(data.leaderEvolution[0]).filter((k) => k !== "label")
    : [];
  const evolutionConfig = Object.fromEntries(
    evolutionKeys.map((key, i) => {
      const member = data.top10[i];
      return [key, { label: member?.user.name ?? key, color: leaderColors[i % leaderColors.length] }];
    }),
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard icon="👥" label="Participantes" value={data.participants} hint="Total cadastrados" />
        <KpiCard
          icon="✅"
          label="Jogos Finalizados"
          value={data.finishedMatches}
          hint={`de ${data.finishedMatches + data.remainingMatches}`}
        />
        <KpiCard icon="⏳" label="Jogos Restantes" value={data.remainingMatches} />
        <KpiCard icon="📊" label="Média de Pontos" value={data.averagePoints} />
        <KpiCard
          icon="👑"
          label="Líder Atual"
          value={data.leader?.user.name ?? "—"}
          hint={data.leader ? `${data.leader.points} pts` : undefined}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Top 10 Ranking">
          <div className="space-y-2">
            {data.top10.map((member) => (
              <Link
                key={member.user.id}
                to="/dados/participante"
                search={{ userId: member.user.id }}
                className="flex items-center justify-between rounded-lg border border-border/60 bg-background/40 px-3 py-2 transition hover:border-primary/40"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                    {member.rank}
                  </span>
                  <span className="font-medium">{member.user.name}</span>
                </div>
                <span className="font-semibold text-primary">{member.points} pts</span>
              </Link>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Distribuição de Pontos">
          <ChartContainer config={distributionConfig} className="h-[320px] w-full">
            <BarChart data={distributionData}>
              <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="range" tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="count" radius={6}>
                {distributionData.map((entry) => (
                  <Cell key={entry.key} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </ChartCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Evolução dos Líderes" subtitle="Pontuação acumulada por jogo computado">
          <ChartContainer config={evolutionConfig} className="h-[300px] w-full">
            <LineChart data={data.leaderEvolution}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="label" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              {evolutionKeys.map((key) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={`var(--color-${key})`}
                  strokeWidth={2}
                  dot={false}
                />
              ))}
            </LineChart>
          </ChartContainer>
        </ChartCard>

        <ChartCard title="Últimos Jogos Computados">
          <div className="space-y-3">
            {data.recentResults.length === 0 && (
              <p className="text-sm text-muted-foreground">Nenhum resultado lançado ainda.</p>
            )}
            {data.recentResults.map(({ match, homeScore, awayScore }) => {
              const sides = getMatchSides(match, resolvedById);
              return (
              <div
                key={match.id}
                className="flex items-center justify-between rounded-lg border border-border/60 bg-background/40 px-3 py-3"
              >
                <div className="flex items-center gap-2 text-sm">
                  {sides.home.code && <Flag code={sides.home.code} />}
                  <span>{sides.home.name}</span>
                  <span className="font-semibold">
                    {homeScore} × {awayScore}
                  </span>
                  <span>{sides.away.name}</span>
                  {sides.away.code && <Flag code={sides.away.code} />}
                </div>
              </div>
            );
            })}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
