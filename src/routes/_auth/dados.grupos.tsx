import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
import { ChartCard } from "@/components/analytics/ChartCard";
import { buildChartConfig, getVerticalBarChartLayout, withChartColors } from "@/components/analytics/chart-colors";
import { KpiCard } from "@/components/analytics/KpiCard";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Flag } from "@/components/Flag";
import { useIsMobile } from "@/hooks/use-mobile";
import { useSession } from "@/hooks/use-session";
import { SPECIAL_LABELS } from "@/lib/analytics";
import { STAGES } from "@/lib/data/matches";
import { getAccessibleGroups, getGroupRanking, type Group } from "@/lib/store";

export const Route = createFileRoute("/_auth/dados/grupos")({
  component: GruposPontuacaoPage,
});

type RankingMember = Awaited<ReturnType<typeof getGroupRanking>>[number];

function getStageLabel(stage?: string) {
  return STAGES.find((s) => s.id === stage)?.label ?? stage ?? "—";
}

function getSpecialDisplayValue(value?: string) {
  if (!value) return "—";
  return value;
}

function GruposPontuacaoPage() {
  const { user } = useSession();
  const isMobile = useIsMobile();
  const [groups, setGroups] = useState<Group[]>([]);
  const [groupId, setGroupId] = useState("");
  const [ranking, setRanking] = useState<RankingMember[]>([]);
  const [loadingGroups, setLoadingGroups] = useState(true);
  const [loading, setLoading] = useState(false);
  const [expandedUserId, setExpandedUserId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    setLoadingGroups(true);
    getAccessibleGroups(user.id, user.isAdmin)
      .then((rows) => {
        setGroups(rows);
        setGroupId((current) => {
          if (current && rows.some((group) => group.id === current)) return current;
          return rows[0]?.id ?? "";
        });
      })
      .catch((error) => console.error("Erro ao carregar grupos:", error))
      .finally(() => setLoadingGroups(false));
  }, [user]);

  useEffect(() => {
    if (!groupId) return;

    setLoading(true);
    getGroupRanking(groupId)
      .then(setRanking)
      .catch((error) => console.error("Erro ao carregar ranking:", error))
      .finally(() => setLoading(false));
  }, [groupId]);

  const selectedGroup = groups.find((g) => g.id === groupId);

  const barData = useMemo(
    () =>
      withChartColors(
        ranking.map((m) => ({
          key: m.user_id,
          name: m.profile?.name ?? "—",
          points: m.points,
        })),
      ),
    [ranking],
  );

  const barConfig = useMemo(
    () =>
      buildChartConfig(
        barData.map((d) => ({ key: d.key, label: d.name, color: d.fill })),
        { key: "points", label: "Pontos" },
      ),
    [barData],
  );

  const barLayout = useMemo(
    () => getVerticalBarChartLayout(barData.map((d) => d.name), { compact: isMobile }),
    [barData, isMobile],
  );

  const totalPoints = ranking.reduce((sum, m) => sum + m.points, 0);
  const leader = ranking[0];

  if (!user) return null;

  return (
    <div className="min-w-0 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-2xl sm:text-3xl">Pontuação nos Grupos</h2>
          <p className="text-sm text-muted-foreground">
            Ranking detalhado por bolão entre amigos, com histórico de palpites.
          </p>
        </div>

        <select
          value={groupId}
          onChange={(e) => {
            setGroupId(e.target.value);
            setExpandedUserId(null);
          }}
          disabled={groups.length === 0}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50 sm:min-w-[220px] sm:w-auto"
        >
          {groups.length === 0 && <option value="">Nenhum grupo</option>}
          {groups.map((group) => (
            <option key={group.id} value={group.id}>
              {group.name}
            </option>
          ))}
        </select>
      </div>

      {loadingGroups ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
          Carregando {user.isAdmin ? "grupos" : "seus grupos"}...
        </div>
      ) : groups.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card/30 p-8 text-center text-sm text-muted-foreground">
          <p>Você ainda não participa de nenhum grupo.</p>
          <Link to="/groups" className="mt-3 inline-block text-primary hover:underline">
            Ir para Grupos →
          </Link>
        </div>
      ) : (
        <>
          {selectedGroup?.description && (
            <p className="text-sm text-muted-foreground">{selectedGroup.description}</p>
          )}

          {loading ? (
            <div className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
              Carregando pontuação do grupo...
            </div>
          ) : ranking.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card/30 p-8 text-center text-muted-foreground">
              Este grupo ainda não tem participantes ou pontuação.
            </div>
          ) : (
            <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard icon="👥" label="Participantes" value={ranking.length} />
            <KpiCard
              icon="👑"
              label="Líder do Grupo"
              value={leader?.profile?.name ?? "—"}
              hint={leader ? `${leader.points} pts` : undefined}
            />
            <KpiCard icon="⭐" label="Total de Pontos" value={totalPoints} />
            <KpiCard
              icon="🎯"
              label="Média"
              value={ranking.length ? Math.round(totalPoints / ranking.length) : 0}
              hint="pts por participante"
            />
          </div>

          <div className="grid min-w-0 gap-6 xl:grid-cols-2">
            <ChartCard title="Pontuação no Grupo">
              <div className="min-w-0 overflow-x-auto">
              <ChartContainer
                config={barConfig}
                className="w-full min-w-[240px]"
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

            <ChartCard title="Ranking do Grupo">
              <div className="min-w-0 space-y-2">
                {ranking.map((member) => (
                  <button
                    key={member.user_id}
                    type="button"
                    onClick={() =>
                      setExpandedUserId((current) =>
                        current === member.user_id ? null : member.user_id,
                      )
                    }
                    className={`flex w-full min-w-0 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition ${
                      expandedUserId === member.user_id
                        ? "border-primary/40 bg-primary/5"
                        : "border-border/60 bg-background/40 hover:border-primary/30"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                        {member.rank}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate font-medium">{member.profile?.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {member.normalPoints} jogos · {member.specialPoints} especiais
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 font-semibold text-primary">{member.points} pts</span>
                  </button>
                ))}
              </div>
            </ChartCard>
          </div>

          {expandedUserId && (
            <ChartCard
              title="Detalhamento de Palpites"
              subtitle={ranking.find((m) => m.user_id === expandedUserId)?.profile?.name}
            >
              <div className="grid gap-3 md:grid-cols-2">
                {ranking
                  .find((m) => m.user_id === expandedUserId)
                  ?.breakdown?.map((entry: any, index: number) => (
                    <div
                      key={`${entry.matchId}-${index}`}
                      className="min-w-0 overflow-hidden rounded-xl border border-border/60 bg-background/40 p-4"
                    >
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          {entry.type === "match" ? (
                            <div className="flex items-center gap-2 font-medium">
                              {entry.home?.code && <Flag code={entry.home.code} className="h-4 w-6" />}
                              <span className="text-muted-foreground">vs</span>
                              {entry.away?.code && <Flag code={entry.away.code} className="h-4 w-6" />}
                            </div>
                          ) : (
                            <div className="font-medium">
                              {SPECIAL_LABELS[entry.reason] ?? "Especial"}
                            </div>
                          )}
                          {entry.stage && (
                            <p className="mt-1 text-xs text-muted-foreground">
                              {getStageLabel(entry.stage)}
                            </p>
                          )}
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                            entry.points > 0
                              ? "bg-primary/15 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {entry.points > 0 ? `+${entry.points} pts` : "0 pts"}
                        </span>
                      </div>

                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p>
                          Palpite:{" "}
                          <b className="text-foreground">
                            {getSpecialDisplayValue(entry.predicted)}
                          </b>
                        </p>
                        <p>
                          Oficial:{" "}
                          <b className="text-foreground">
                            {getSpecialDisplayValue(entry.official)}
                          </b>
                        </p>
                        {entry.type === "match" && entry.reason && (
                          <p className="text-xs">{entry.reason}</p>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </ChartCard>
          )}
            </>
          )}
        </>
      )}
    </div>
  );
}
