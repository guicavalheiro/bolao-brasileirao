import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartCard } from "@/components/analytics/ChartCard";
import {
  buildChartConfig,
  CHART_COLORS,
  getVerticalBarChartLayout,
  withChartColors,
} from "@/components/analytics/chart-colors";
import { KpiCard } from "@/components/analytics/KpiCard";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Flag } from "@/components/Flag";
import { useIsMobile } from "@/hooks/use-mobile";
import { useWcupStats } from "@/hooks/use-wcup-stats";

export const Route = createFileRoute("/_auth/dados/copa")({
  head: () => ({
    meta: [
      { title: "Estatísticas da Copa — Bolão 2026" },
      {
        name: "description",
        content: "Artilheiros, seleções mais goleadoras, melhores defesas e jogos com mais gols.",
      },
    ],
  }),
  component: CopaStatsPage,
});

function formatMatchDate(dateKey: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
  }).format(new Date(`${dateKey}T12:00:00`));
}

function TeamBarChart({
  title,
  subtitle,
  data,
  dataKey,
  valueLabel,
}: {
  title: string;
  subtitle: string;
  data: Array<{ team: string; fill: string; scored?: number; conceded?: number }>;
  dataKey: "scored" | "conceded";
  valueLabel: string;
}) {
  const isMobile = useIsMobile();
  const layout = getVerticalBarChartLayout(
    data.map((d) => d.team),
    { compact: isMobile },
  );
  const chartConfig = buildChartConfig(
    data.map((d, i) => ({ key: `team-${i}`, label: d.team, color: d.fill })),
    { key: dataKey, label: valueLabel, color: CHART_COLORS[0] },
  );

  return (
    <ChartCard title={title} subtitle={subtitle}>
      {data.length === 0 ? (
        <p className="text-sm text-muted-foreground">Sem jogos encerrados ainda.</p>
      ) : (
        <ChartContainer config={chartConfig} className="w-full min-w-0" style={{ height: layout.height }}>
          <BarChart data={data} layout="vertical" margin={{ left: isMobile ? 0 : 8, right: 8 }}>
            <CartesianGrid horizontal={false} stroke="rgba(255,255,255,0.06)" />
            <XAxis type="number" tickLine={false} axisLine={false} allowDecimals={false} />
            <YAxis
              type="category"
              dataKey="team"
              tickLine={false}
              axisLine={false}
              width={layout.yAxisWidth}
              tick={{ fontSize: isMobile ? 10 : 12 }}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey={dataKey} radius={4} />
          </BarChart>
        </ChartContainer>
      )}
    </ChartCard>
  );
}

function CopaStatsPage() {
  const { data, loading, error, refresh } = useWcupStats();
  const isMobile = useIsMobile();

  if (loading && !data) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
        Carregando estatísticas da Copa...
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
        <button
          type="button"
          onClick={() => refresh()}
          className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  if (!data) return null;

  const attackData = withChartColors(
    data.topAttackingTeams.map((row, i) => ({
      key: `attack-${i}`,
      team: row.team,
      scored: row.scored,
      conceded: row.conceded,
    })),
  );
  const defenseData = withChartColors(
    data.topDefensiveTeams.map((row, i) => ({
      key: `defense-${i}`,
      team: row.team,
      scored: row.scored,
      conceded: row.conceded,
    })),
  );

  return (
    <div className="min-w-0 space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl">Copa em Números</h2>
        <p className="text-sm text-muted-foreground">
          Estatísticas reais do Mundial — artilheiros, ataques, defesas e jogos mais movimentados.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard icon="⚽" label="Gols no torneio" value={data.totalGoals} />
        <KpiCard icon="🏟" label="Jogos disputados" value={data.matchesPlayed} />
        <KpiCard
          icon="📊"
          label="Média de gols/jogo"
          value={data.avgGoalsPerMatch.toFixed(2).replace(".", ",")}
        />
        <KpiCard
          icon="👟"
          label="Artilheiro"
          value={data.topScorers[0]?.goals ?? "—"}
          hint={
            data.topScorers[0]
              ? `${data.topScorers[0].name} (${data.topScorers[0].goals} gols)`
              : undefined
          }
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="👟 Artilheiros" subtitle="Chuteira de Ouro — ranking ao vivo">
          {data.topScorers.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nenhum gol registrado ainda.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[280px] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-muted-foreground">
                    <th className="pb-2 pr-3 font-medium">#</th>
                    <th className="pb-2 pr-3 font-medium">Jogador</th>
                    <th className="pb-2 pr-3 font-medium">Seleção</th>
                    <th className="pb-2 text-right font-medium">Gols</th>
                  </tr>
                </thead>
                <tbody>
                  {data.topScorers.map((row) => (
                    <tr key={`${row.name}-${row.team}`} className="border-b border-border/50">
                      <td className="py-2.5 pr-3 text-muted-foreground">{row.rank}</td>
                      <td className="py-2.5 pr-3 font-medium">{row.name}</td>
                      <td className="py-2.5 pr-3">
                        <span className="inline-flex items-center gap-2">
                          {row.teamCode && <Flag code={row.teamCode} />}
                          <span className={isMobile ? "sr-only" : ""}>{row.team}</span>
                        </span>
                      </td>
                      <td className="py-2.5 text-right font-semibold tabular-nums">{row.goals}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </ChartCard>

        <ChartCard title="🎆 Jogos com mais gols" subtitle="Partidas mais movimentadas">
          {data.highestScoringMatches.length === 0 ? (
            <p className="text-sm text-muted-foreground">Sem jogos encerrados ainda.</p>
          ) : (
            <ul className="space-y-3">
              {data.highestScoringMatches.map((match) => (
                <li
                  key={match.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/60 bg-muted/20 px-3 py-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-medium">
                      {match.homeCode && <Flag code={match.homeCode} />}
                      <span>{match.homeTeam}</span>
                      <span className="tabular-nums text-primary">
                        {match.homeScore} × {match.awayScore}
                      </span>
                      <span>{match.awayTeam}</span>
                      {match.awayCode && <Flag code={match.awayCode} />}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {match.round} · {formatMatchDate(match.date)}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
                    {match.totalGoals} gols
                  </span>
                </li>
              ))}
            </ul>
          )}
        </ChartCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <TeamBarChart
          title="🔥 Seleções que mais marcaram"
          subtitle="Gols marcados no torneio (fase de grupos + mata-mata)"
          data={attackData}
          dataKey="scored"
          valueLabel="Gols marcados"
        />
        <TeamBarChart
          title="🛡 Melhores defesas"
          subtitle="Menos gols sofridos no torneio"
          data={defenseData}
          dataKey="conceded"
          valueLabel="Gols sofridos"
        />
      </div>
    </div>
  );
}
