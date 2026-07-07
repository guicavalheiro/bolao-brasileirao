import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, History, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useSession } from "@/hooks/use-session";
import { cn } from "@/lib/utils";
import {
  getGroupById,
  getGroupMembers,
  getGroupRanking,
  leaveGroup,
  updateGroupSpecialPredictions,
  requestJoinGroup,
  subscribe,
  type Group,
} from "@/lib/store";
import { isWorldCupSeason, SCORE_SYNC_RECHECK_MS } from "@/lib/score-poll";
import { Flag } from "@/components/Flag";
import { STAGES, TEAMS, type Stage } from "@/lib/data/matches";
import { PLAYERS } from "@/lib/data/players";

export const Route = createFileRoute("/_auth/groups/$groupId")({
  component: GroupDetailsPage,
});

function GroupDetailsPage() {
  const { groupId } = Route.useParams();
  const { user } = useSession();
  const navigate = useNavigate();

  const [group, setGroup] = useState<Group | null>(null);
  const [members, setMembers] = useState<any[]>([]);
  const [ranking, setRanking] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [requesting, setRequesting] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [selectedMember, setSelectedMember] = useState<any | null>(null);
  const [participantsOpen, setParticipantsOpen] = useState(false);

  const specialLabels: Record<string, string> = {
    champion: "Campeão",
    runner_up: "2º colocado",
    third_place: "3º colocado",
    golden_boot: "Chuteira de Ouro",
    golden_ball: "Bola de Ouro",
    golden_glove: "Luva de Ouro",
    // best_young_player: "Melhor jogador jovem",
    // surprise_team: "Seleção surpresa",
  };

  async function loadGroup() {
    setLoading(true);

    const data = await getGroupById(groupId);
    const users = await getGroupMembers(groupId);
    const rank = await getGroupRanking(groupId);

    setGroup(data);
    setMembers(users);
    setRanking(rank);
    setLoading(false);
  }

  useEffect(() => {
    loadGroup().catch((error) => {
      console.error(error);
      setLoading(false);
    });
  }, [groupId]);

  useEffect(() => {
    const refreshRanking = () => {
      getGroupRanking(groupId)
        .then(setRanking)
        .catch((error) => console.error("Erro ao atualizar ranking:", error));
    };

    const unsub = subscribe(refreshRanking);

    if (!isWorldCupSeason()) return unsub;

    const id = setInterval(refreshRanking, SCORE_SYNC_RECHECK_MS);
    return () => {
      unsub();
      clearInterval(id);
    };
  }, [groupId]);

  if (!user) return null;

  const currentMember = members.find((member: any) => member.user_id === user.id);
  const isMember = !!currentMember || user.isAdmin;
  const currentUserIsOwner = user.id === group?.ownerId;

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8">
        <p className="text-muted-foreground">Carregando grupo...</p>
      </main>
    );
  }

  if (!group) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Link to="/groups" className="text-sm text-muted-foreground hover:text-foreground">
          ← Voltar aos grupos
        </Link>

        <h1 className="mt-6 font-display text-4xl">Grupo não encontrado</h1>
      </main>
    );
  }

  if (!isMember) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8 space-y-8">
        <Link
          to="/groups"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/50 px-4 py-2 text-sm text-muted-foreground transition hover:bg-card hover:text-foreground"
        >
          ← Voltar aos grupos
        </Link>

        <div>
          <h1 className="font-display text-5xl">{group.name}</h1>

          <p className="mt-2 text-muted-foreground">{group.description}</p>
        </div>

        <section className="rounded-2xl border bg-card p-8">
          <h2 className="text-2xl font-semibold">Você ainda não participa deste grupo</h2>

          <p className="mt-2 text-muted-foreground">
            Solicite entrada para acompanhar o ranking e participar deste bolão.
          </p>

          <button
            type="button"
            disabled={requesting}
            onClick={async () => {
              try {
                setRequesting(true);

                await requestJoinGroup(group.id, user.id);

                alert("Solicitação enviada");
              } catch (error) {
                console.error(error);
                alert("Não foi possível enviar a solicitação.");
              } finally {
                setRequesting(false);
              }
            }}
            className="mt-5 rounded-lg bg-primary px-4 py-2 text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {requesting ? "Enviando..." : "Solicitar entrada"}
          </button>
        </section>
      </main>
    );
  }

  function getSpecialDisplayValue(value?: string) {
    if (!value) return "";

    const team = Object.values(TEAMS).find((t) => t.code === value);

    if (team) return team.name;

    const player = PLAYERS.find((p) => p.id === value);

    if (player) return player.name;

    return value;
  }

  function getStageLabel(stage?: Stage) {
    if (!stage) return "";

    return STAGES.find((s) => s.id === stage)?.label ?? stage;
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-8">
      <Link
        to="/groups"
        className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/50 px-4 py-2 text-sm text-muted-foreground transition hover:bg-card hover:text-foreground"
      >
        ← Voltar aos grupos
      </Link>

      <div>
        <h1 className="font-display text-5xl">{group.name}</h1>

        <p className="mt-2 text-muted-foreground">{group.description}</p>

        {currentUserIsOwner && (
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(`${window.location.origin}/groups/${groupId}`);

                alert("Convite copiado");
              }}
              className="rounded-lg border border-border px-4 py-2 text-sm transition hover:bg-muted"
            >
              Copiar convite
            </button>
          </div>
        )}
      </div>

      <section className="rounded-2xl border bg-card p-6">
        <h2 className="text-2xl font-semibold">Configurações do grupo</h2>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-border p-4">
          <div>
            <div className="font-medium">Apostas especiais</div>

            <p className="text-sm text-muted-foreground">
              Define se apostas especiais valem neste grupo.
            </p>
          </div>

          <button
            type="button"
            disabled={!currentUserIsOwner}
            onClick={async () => {
              await updateGroupSpecialPredictions(group.id, !group.enableSpecialPredictions);

              await loadGroup();
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              group.enableSpecialPredictions
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            } disabled:cursor-not-allowed disabled:opacity-50`}
          >
            {group.enableSpecialPredictions ? "Ativadas" : "Desativadas"}
          </button>
        </div>
      </section>

      <section className="rounded-2xl border bg-card p-6">
        <h2 className="text-2xl font-semibold">Regras de pontuação</h2>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-border p-4">
            <div className="text-lg font-semibold text-primary">+10 pts</div>
            <p className="text-sm text-muted-foreground">
              Fase de grupos: resultado correto (vencedor ou empate).
            </p>
          </div>

          <div className="rounded-xl border border-border p-4">
            <div className="text-lg font-semibold text-primary">+15 pts</div>
            <p className="text-sm text-muted-foreground">Fase de grupos: placar exato.</p>
          </div>

          <div className="rounded-xl border border-border p-4 md:col-span-1">
            <div className="text-lg font-semibold text-primary">Mata-mata</div>
            <p className="text-sm text-muted-foreground">
              Pontuação progressiva: 16-avos 15/20, oitavas 20/25, quartas 25/30, semi 30/35, final
              35/40 (resultado / placar exato).
            </p>
          </div>
        </div>

        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-border p-4 md:col-span-3">
            <div className="text-lg font-semibold text-primary">Especiais</div>
            <p className="text-sm text-muted-foreground">
              {group.enableSpecialPredictions ? "Valem neste grupo." : "Não valem neste grupo."}
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border bg-card p-6">
        <h2 className="text-2xl font-semibold">Classificação</h2>

        {ranking.length === 0 ? (
          <p className="mt-5 text-muted-foreground">Ainda sem pontuação</p>
        ) : (
          <div className="mt-5 -mx-2 overflow-x-auto sm:mx-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-12 text-center">#</TableHead>
                  <TableHead className="min-w-[140px]">Participante</TableHead>
                  <TableHead className="w-16 text-center" title="Resultados corretos (vencedor ou empate)">
                    <span className="hidden sm:inline">Resultados</span>
                    <span className="sm:hidden">Res.</span>
                  </TableHead>
                  <TableHead className="w-16 text-center" title="Placares exatos">
                    <span className="hidden sm:inline">Exatos</span>
                    <span className="sm:hidden">Ex.</span>
                  </TableHead>
                  <TableHead className="w-14 text-center">Erros</TableHead>
                  <TableHead className="w-16 text-center font-semibold text-foreground">Pts</TableHead>
                  <TableHead className="w-14 text-center">
                    <span className="sr-only">Histórico</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ranking.map((member: any) => (
                  <TableRow key={member.user_id}>
                    <TableCell className="text-center">
                      <span
                        className={cn(
                          "inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold",
                          member.rank === 1 && "bg-yellow-500/20 text-yellow-400",
                          member.rank === 2 && "bg-slate-400/20 text-slate-300",
                          member.rank === 3 && "bg-amber-700/20 text-amber-600",
                          member.rank > 3 && "bg-muted text-muted-foreground",
                        )}
                      >
                        {member.rank}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{member.profile?.name}</div>
                      {member.specialPoints > 0 && (
                        <div className="text-xs text-muted-foreground">
                          +{member.specialPoints} pts especiais
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-center tabular-nums">{member.correctHits}</TableCell>
                    <TableCell className="text-center tabular-nums">{member.exactHits}</TableCell>
                    <TableCell className="text-center tabular-nums text-muted-foreground">
                      {member.misses}
                    </TableCell>
                    <TableCell className="text-center tabular-nums font-semibold text-primary">
                      {member.points}
                    </TableCell>
                    <TableCell className="text-center">
                      {member.breakdown?.length > 0 ? (
                        <button
                          type="button"
                          onClick={() => setSelectedMember(member)}
                          title="Ver histórico de palpites"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground transition hover:bg-muted hover:text-foreground"
                        >
                          <History className="h-4 w-4" />
                        </button>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>

      <Collapsible open={participantsOpen} onOpenChange={setParticipantsOpen}>
        <section className="rounded-2xl border bg-card p-6">
          <CollapsibleTrigger className="flex w-full items-center justify-between gap-3 text-left">
            <div>
              <h2 className="text-2xl font-semibold">Participantes</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {members.length} {members.length === 1 ? "pessoa" : "pessoas"} no grupo
              </p>
            </div>
            <ChevronDown
              className={cn(
                "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200",
                participantsOpen && "rotate-180",
              )}
            />
          </CollapsibleTrigger>

          <CollapsibleContent className="mt-5 space-y-3 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            {members.map((member: any) => (
              <div
                key={member.user_id}
                className="flex items-center justify-between rounded-xl border border-border p-4"
              >
                <div>
                  <div className="font-medium">
                    {member.role === "owner" ? "👑 " : "⚽ "}
                    {member.profile?.name}
                  </div>

                  <div className="text-sm text-muted-foreground">{member.profile?.email}</div>
                </div>

                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
                  {member.role === "owner" ? "Dono" : "Participante"}
                </span>
              </div>
            ))}
          </CollapsibleContent>
        </section>
      </Collapsible>

      {!currentUserIsOwner && (
        <section className="rounded-2xl border border-destructive/30 bg-card p-6">
          <h2 className="text-2xl font-semibold">Sair do grupo</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Você deixará de participar deste bolão e não aparecerá mais no ranking do grupo.
          </p>

          <button
            type="button"
            disabled={leaving}
            onClick={async () => {
              const confirmed = window.confirm(
                `Tem certeza que deseja sair do grupo "${group.name}"?`,
              );
              if (!confirmed) return;

              try {
                setLeaving(true);
                await leaveGroup(group.id, user.id);
                navigate({ to: "/groups" });
              } catch (error) {
                console.error(error);
                alert(error instanceof Error ? error.message : "Não foi possível sair do grupo.");
              } finally {
                setLeaving(false);
              }
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-destructive/40 px-4 py-2 text-sm font-medium text-destructive transition hover:bg-destructive/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LogOut className="h-4 w-4" />
            {leaving ? "Saindo..." : "Sair do grupo"}
          </button>
        </section>
      )}

      {selectedMember && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50">
          <aside className="h-full w-full max-w-md overflow-y-auto border-l border-border bg-background p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold">Histórico de palpites</h2>

                <p className="text-sm text-muted-foreground">{selectedMember.profile?.name}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="rounded-md border border-border px-3 py-1 text-sm text-muted-foreground hover:bg-muted"
              >
                Fechar
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {selectedMember.breakdown?.map((b: any, index: number) => (
                <div
                  key={`${b.matchId}-${b.reason}-${index}`}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 font-medium">
                        {b.type === "match" ? (
                          <>
                            {b.home?.code && <Flag code={b.home.code} className="h-4 w-6" />}

                            <span>vs</span>

                            {b.away?.code && <Flag code={b.away.code} className="h-4 w-6" />}
                          </>
                        ) : (
                          <span>{specialLabels[b.reason] ?? "Especial"}</span>
                        )}
                      </div>

                      {b.type === "match" && b.stage && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          {getStageLabel(b.stage)}
                        </p>
                      )}
                    </div>

                    <span className="shrink-0 font-semibold text-primary">+{b.points} pts</span>
                  </div>

                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>
                      Palpite:{" "}
                      <b className="text-foreground">{getSpecialDisplayValue(b.predicted)}</b>
                    </p>

                    <p>
                      Oficial:{" "}
                      <b className="text-foreground">{getSpecialDisplayValue(b.official)}</b>
                    </p>

                    {b.type === "match" && <p>{b.reason}</p>}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
