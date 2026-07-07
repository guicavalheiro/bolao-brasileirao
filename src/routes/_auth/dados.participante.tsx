import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
import { ChartCard } from "@/components/analytics/ChartCard";
import { buildChartConfig, withChartColors } from "@/components/analytics/chart-colors";
import { KpiCard } from "@/components/analytics/KpiCard";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useAnalytics } from "@/hooks/use-analytics";
import {
  buildMemberBetEntries,
  getMemberAccuracy,
  getOutcomeLabel,
  SPECIAL_LABELS,
  type MemberBetEntry,
  type MemberBetOutcome,
} from "@/lib/analytics";
import { GROUPS, STAGES, type Group } from "@/lib/data/matches";

export const Route = createFileRoute("/_auth/dados/participante")({
  validateSearch: (search: Record<string, unknown>) => ({
    userId: typeof search.userId === "string" ? search.userId : "",
  }),
  component: ParticipantePage,
});

type BetTypeFilter = "all" | "match" | "special";
type OutcomeFilter = "all" | MemberBetOutcome | "scored";

const OUTCOME_OPTIONS: Array<{ value: OutcomeFilter; label: string }> = [
  { value: "all", label: "Todos resultados" },
  { value: "scored", label: "Pontuou" },
  { value: "exact", label: "Placar exato" },
  { value: "correct", label: "Resultado correto" },
  { value: "miss", label: "Errou (jogos)" },
  { value: "pending", label: "Jogos pendentes" },
  { value: "special_hit", label: "Especiais certos" },
  { value: "special_miss", label: "Especiais errados" },
  { value: "special_pending", label: "Especiais pendentes" },
];

function ParticipantePage() {
  const { data } = useAnalytics();
  const navigate = useNavigate();
  const { userId } = Route.useSearch();

  const [typeFilter, setTypeFilter] = useState<BetTypeFilter>("all");
  const [groupFilter, setGroupFilter] = useState<Group | "all">("all");
  const [outcomeFilter, setOutcomeFilter] = useState<OutcomeFilter>("all");

  const member = data
    ? (data.ranking.find((r) => r.user.id === userId) ?? data.ranking[0] ?? null)
    : null;

  const allBets = useMemo(() => {
    if (!data || !member) return [];

    return buildMemberBetEntries(
      member.user.id,
      data.bets,
      data.matchResults,
      data.specialPredictions,
      data.specialResults,
    );
  }, [data, member]);

  const filteredBets = useMemo(() => {
    return allBets.filter((entry) => {
      if (typeFilter === "match" && entry.type !== "match") return false;
      if (typeFilter === "special" && entry.type !== "special") return false;
      if (groupFilter !== "all" && entry.group !== groupFilter) return false;

      if (outcomeFilter === "all") return true;
      if (outcomeFilter === "scored") return (entry.points ?? 0) > 0;
      return entry.outcome === outcomeFilter;
    });
  }, [allBets, typeFilter, groupFilter, outcomeFilter]);

  const stageData = useMemo(
    () =>
      withChartColors(
        STAGES.filter((s) => s.id !== "third").map((stage) => ({
          key: stage.id,
          stage: stage.label.replace("Fase de Grupos", "Grupos").replace(" de Final", ""),
          points: member?.pointsByStage[stage.id] ?? 0,
        })),
      ),
    [member],
  );

  const stageChartConfig = useMemo(
    () =>
      buildChartConfig(
        stageData.map((d) => ({ key: d.key, label: d.stage, color: d.fill })),
        { key: "points", label: "Pontos" },
      ),
    [stageData],
  );

  const participantsAlphabetical = useMemo(
    () =>
      [...(data?.ranking ?? [])].sort((a, b) =>
        a.user.name.localeCompare(b.user.name, "pt-BR", { sensitivity: "base" }),
      ),
    [data],
  );

  if (!data) return null;

  if (!member) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
        Nenhum participante encontrado.
      </div>
    );
  }

  const accuracy = getMemberAccuracy(member);

  const categoryData = [
    { category: "Jogos", points: member.pointsByCategory.matches ?? 0 },
    ...Object.entries(SPECIAL_LABELS).map(([key, label]) => ({
      category: label,
      points: member.pointsByCategory[key] ?? 0,
    })),
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl">{member.user.name}</h2>
          <p className="text-sm text-muted-foreground">Desempenho individual no bolão</p>
        </div>

        <select
          value={member.user.id}
          onChange={(e) => {
            navigate({ to: "/dados/participante", search: { userId: e.target.value } });
          }}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
        >
          {participantsAlphabetical.map((r) => (
            <option key={r.user.id} value={r.user.id}>
              {r.user.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard icon="🏅" label="Posição Atual" value={`${member.rank}º`} />
        <KpiCard icon="⭐" label="Pontos" value={member.points} />
        <KpiCard
          icon="🎯"
          label="Acertos"
          value={member.exactHits + member.correctHits}
          hint={`${member.exactHits} exatos · ${member.correctHits} resultado`}
        />
        <KpiCard icon="📈" label="% Acerto" value={`${accuracy}%`} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Pontos por Fase">
          <ChartContainer config={stageChartConfig} className="h-[280px] w-full">
            <BarChart data={stageData}>
              <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="stage" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="points" radius={6}>
                {stageData.map((entry) => (
                  <Cell key={entry.key} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </ChartCard>

        <ChartCard title="Pontos por Categoria">
          <div className="space-y-2">
            {categoryData.map((item) => (
              <div
                key={item.category}
                className="flex items-center justify-between rounded-lg border border-border/60 px-3 py-2"
              >
                <span>{item.category}</span>
                <span className="font-semibold text-primary">{item.points} pts</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      <ChartCard title="Comparação com a Média">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 text-center">
            <div className="text-sm text-muted-foreground">{member.user.name}</div>
            <div className="mt-2 text-4xl font-semibold text-primary">{member.points}</div>
          </div>
          <div className="rounded-xl border border-border bg-background/40 p-5 text-center">
            <div className="text-sm text-muted-foreground">Média do bolão</div>
            <div className="mt-2 text-4xl font-semibold">{data.averagePoints}</div>
          </div>
        </div>
      </ChartCard>

      <ChartCard
        title="Todas as Apostas"
        subtitle={`${filteredBets.length} de ${allBets.length} apostas exibidas`}
      >
        <div className="mb-4 flex flex-wrap gap-2">
          <FilterSelect
            value={typeFilter}
            onChange={(v) => setTypeFilter(v as BetTypeFilter)}
            options={[
              { value: "all", label: "Jogos e especiais" },
              { value: "match", label: "Só jogos" },
              { value: "special", label: "Só especiais" },
            ]}
          />
          <FilterSelect
            value={groupFilter}
            onChange={(v) => setGroupFilter(v as Group | "all")}
            options={[
              { value: "all", label: "Todos grupos" },
              ...(Object.keys(GROUPS) as Group[]).map((g) => ({ value: g, label: `Grupo ${g}` })),
            ]}
          />
          <FilterSelect
            value={outcomeFilter}
            onChange={(v) => setOutcomeFilter(v as OutcomeFilter)}
            options={OUTCOME_OPTIONS}
          />
        </div>

        {filteredBets.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhuma aposta encontrada com esses filtros.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filteredBets.map((entry) => (
              <BetEntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </ChartCard>
    </div>
  );
}

function FilterSelect({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

function BetEntryCard({ entry }: { entry: MemberBetEntry }) {
  const outcomeStyles: Record<MemberBetOutcome, string> = {
    exact: "bg-primary/15 text-primary",
    correct: "bg-blue-500/15 text-blue-300",
    miss: "bg-destructive/10 text-destructive",
    pending: "bg-muted text-muted-foreground",
    special_hit: "bg-primary/15 text-primary",
    special_miss: "bg-destructive/10 text-destructive",
    special_pending: "bg-muted text-muted-foreground",
  };

  return (
    <div className="rounded-xl border border-border/60 bg-background/40 p-4">
      <div className="mb-2 flex items-start justify-between gap-3">
        <div>
          <div className="font-medium">{entry.label}</div>
          <div className="mt-1 flex flex-wrap gap-2 text-xs text-muted-foreground">
            {entry.type === "match" && entry.group && <span>Grupo {entry.group}</span>}
            {entry.matchday && <span>Rodada {entry.matchday}</span>}
            {entry.type === "special" && <span>Especial</span>}
          </div>
        </div>
        <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${outcomeStyles[entry.outcome]}`}>
          {getOutcomeLabel(entry.outcome)}
        </span>
      </div>

      <div className="space-y-1 text-sm">
        <p>
          Palpite: <b>{entry.prediction}</b>
        </p>
        {entry.official && (
          <p className="text-muted-foreground">
            Oficial: <b className="text-foreground">{entry.official}</b>
          </p>
        )}
        <p className="text-primary">
          {entry.points !== null ? `${entry.points} pts` : "— pts"}
        </p>
      </div>
    </div>
  );
}
