import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Calendar,
  KeyRound,
  LogOut,
  Target,
  UserRound,
  Users,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { KpiCard } from "@/components/analytics/KpiCard";
import { UserDaySummaryCard } from "@/components/home/UserDaySummaryCard";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useBolaoSettings } from "@/hooks/use-bolao-settings";
import { useSession } from "@/hooks/use-session";
import { toResultsMap } from "@/lib/data/match-display";
import { KNOCKOUT_BRACKET_DEFS } from "@/lib/data/knockout-bracket";
import { buildPlayableKnockoutMatches, resolveBracket } from "@/lib/data/knockout-resolve";
import { MATCHES } from "@/lib/data/matches";
import {
  formatSpecialPredictionLabel,
  getAnalyticsSnapshot,
  getMemberAccuracy,
  getUserDaySummary,
  SPECIAL_LABELS,
  type AnalyticsSnapshot,
  type MemberStats,
  type UserDaySummary,
} from "@/lib/analytics";
import {
  forgotPassword,
  getGroupRanking,
  getMemberGroups,
  getMatchResults,
  getUserBets,
  getUserSpecialPredictions,
  isStageVisibleToUser,
  logoutUser,
  subscribe,
  updateUserName,
  type Bet,
  type Group,
  type MatchResult,
} from "@/lib/store";

const KNOCKOUT_SHELLS = MATCHES.filter((m) => m.stage !== "group");

const shortDateFmt = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  timeZone: "America/Sao_Paulo",
});

type GroupStanding = {
  group: Group;
  rank: number;
  points: number;
  memberCount: number;
};

export const Route = createFileRoute("/_auth/perfil")({
  head: () => ({
    meta: [
      { title: "Meu Perfil — Bolão da Copa 2026" },
      {
        name: "description",
        content: "Seu perfil, desempenho e configurações no bolão da Copa 2026.",
      },
    ],
  }),
  component: PerfilPage,
});

const memberSinceFmt = new Intl.DateTimeFormat("pt-BR", {
  month: "long",
  year: "numeric",
});

function formatShortDateBR(dateBR: string): string {
  const date = new Date(dateBR);
  if (Number.isNaN(date.getTime())) return dateBR;
  return shortDateFmt.format(date);
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function buildHighlights(member: MemberStats, specials: Record<string, { prediction: string }>) {
  const highlights: string[] = [];

  if (member.exactHits > 0) {
    highlights.push(
      `${member.exactHits} ${member.exactHits === 1 ? "placar exato" : "placares exatos"} no bolão`,
    );
  }

  const bestDay = member.breakdown
    .filter((entry) => entry.type === "match" && entry.dateBR)
    .reduce<Map<string, number>>((acc, entry) => {
      const current = acc.get(entry.dateBR!) ?? 0;
      acc.set(entry.dateBR!, current + entry.points);
      return acc;
    }, new Map());

  let bestDate = "";
  let bestPoints = 0;

  for (const [date, points] of bestDay) {
    if (points > bestPoints) {
      bestPoints = points;
      bestDate = date;
    }
  }

  if (bestPoints > 0) {
    highlights.push(`Melhor dia: ${bestPoints} pts (${formatShortDateBR(bestDate)})`);
  }

  const champion = specials.champion?.prediction;
  if (champion) {
    highlights.push(`Campeão apostado: ${formatSpecialPredictionLabel(champion)}`);
  }

  return highlights.slice(0, 4);
}

function PerfilPage() {
  const { user } = useSession();
  const { ready: settingsReady, version: settingsVersion } = useBolaoSettings();
  const [analytics, setAnalytics] = useState<AnalyticsSnapshot | null>(null);
  const [daySummary, setDaySummary] = useState<UserDaySummary | null>(null);
  const [groupStandings, setGroupStandings] = useState<GroupStanding[]>([]);
  const [specials, setSpecials] = useState<Record<string, { prediction: string }>>({});
  const [userBets, setUserBets] = useState<Record<string, Bet>>({});
  const [matchResults, setMatchResults] = useState<Record<string, MatchResult>>({});
  const [nameInput, setNameInput] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [nameMessage, setNameMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [sendingPassword, setSendingPassword] = useState(false);

  useEffect(() => {
    if (!user) return;

    setNameInput(user.name);

    const refresh = () => {
      getAnalyticsSnapshot()
        .then(setAnalytics)
        .catch((error) => console.error("Erro ao carregar analytics:", error));

      getUserDaySummary(user.id)
        .then(setDaySummary)
        .catch((error) => console.error("Erro ao carregar resumo:", error));

      getMemberGroups(user.id)
        .then(async (memberGroups) => {
          const standings = await Promise.all(
            memberGroups.map(async (group) => {
              const ranking = await getGroupRanking(group.id);
              const entry = ranking.find((member) => member.user_id === user.id);
              if (!entry) return null;

              return {
                group,
                rank: entry.rank,
                points: entry.points,
                memberCount: ranking.length,
              };
            }),
          );

          setGroupStandings(standings.filter((entry): entry is GroupStanding => entry !== null));
        })
        .catch((error) => console.error("Erro ao carregar grupos:", error));

      getUserSpecialPredictions(user.id)
        .then((data) => setSpecials(data))
        .catch((error) => console.error("Erro ao carregar especiais:", error));

      getUserBets(user.id)
        .then(setUserBets)
        .catch((error) => console.error("Erro ao carregar apostas:", error));

      getMatchResults()
        .then((rows) => setMatchResults(Object.fromEntries(rows.map((r) => [r.match_id, r]))))
        .catch((error) => console.error("Erro ao carregar resultados:", error));
    };

    refresh();
    return subscribe(refresh);
  }, [user]);

  const member = useMemo(
    () => analytics?.ranking.find((entry) => entry.user.id === user?.id) ?? null,
    [analytics, user],
  );

  const coverage = useMemo(
    () => analytics?.betCoverage.find((entry) => entry.user.id === user?.id) ?? null,
    [analytics, user],
  );

  const r32Coverage = useMemo(() => {
    void settingsVersion;

    if (!user || !settingsReady || !isStageVisibleToUser(user, "r32")) {
      return null;
    }

    const resultsMap = toResultsMap(matchResults);
    const resolved = resolveBracket(KNOCKOUT_BRACKET_DEFS, KNOCKOUT_SHELLS, resultsMap);
    const playable = buildPlayableKnockoutMatches(resolved, KNOCKOUT_SHELLS);
    const r32Matches = playable.filter((match) => match.stage === "r32");

    return {
      done: r32Matches.filter((match) => userBets[match.id]).length,
      total: r32Matches.length,
    };
  }, [user, settingsReady, settingsVersion, matchResults, userBets]);

  const highlights = useMemo(
    () => (member ? buildHighlights(member, specials) : []),
    [member, specials],
  );

  const missingBets =
    (r32Coverage ? r32Coverage.total - r32Coverage.done : 0) +
    (coverage ? coverage.specialTotal - coverage.specialBets : 0);

  async function handleSaveName(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;

    setSavingName(true);
    setNameMessage("");

    try {
      await updateUserName(nameInput);
      setNameMessage("Nome atualizado com sucesso.");
    } catch (error) {
      setNameMessage(error instanceof Error ? error.message : "Erro ao salvar nome");
    } finally {
      setSavingName(false);
    }
  }

  async function handlePasswordReset() {
    if (!user) return;

    setSendingPassword(true);
    setPasswordMessage("");

    try {
      const { error } = await forgotPassword(user.email);
      if (error) throw error;
      setPasswordMessage("Enviamos um link de recuperação para o seu e-mail.");
    } catch (error) {
      setPasswordMessage(error instanceof Error ? error.message : "Erro ao enviar e-mail");
    } finally {
      setSendingPassword(false);
    }
  }

  if (!user) return null;

  const accuracy = member ? getMemberAccuracy(member) : 0;
  const memberSince = memberSinceFmt.format(new Date(user.createdAt));

  return (
    <main className="relative min-h-[calc(100vh-57px)] overflow-hidden pb-16">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.72 0.19 145 / 0.35), transparent), radial-gradient(ellipse 60% 50% at 90% 20%, oklch(0.55 0.18 250 / 0.2), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-6xl space-y-6 px-4 py-8">
        <header className="mb-2">
          <p className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary">
            <UserRound className="h-3.5 w-3.5" />
            Meu perfil
          </p>
        </header>

        <section className="relative overflow-hidden rounded-2xl border border-border bg-card/80 p-5 backdrop-blur-sm md:p-6">
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-25 blur-3xl"
            style={{ background: "var(--gradient-fifa)" }}
          />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-primary/30">
                <AvatarFallback className="bg-primary/15 text-lg font-semibold text-primary">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>

              <div>
                <h1 className="font-display text-3xl leading-tight md:text-4xl">{user.name}</h1>
                <p className="mt-1 text-sm text-muted-foreground">{user.email}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  Membro desde {memberSince}
                </p>
              </div>
            </div>
          </div>
        </section>

        {member && (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <KpiCard icon="⭐" label="Pontos Totais" value={member.points} />
            <KpiCard
              icon="🎯"
              label="Acertos"
              value={member.exactHits + member.correctHits}
              hint={`${member.exactHits} exatos · ${member.correctHits} resultado`}
            />
            <KpiCard icon="📈" label="% Acerto" value={`${accuracy}%`} />
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {daySummary ? (
            <UserDaySummaryCard summary={daySummary} userId={user.id} />
          ) : (
            <section className="rounded-2xl border border-border bg-card/60 p-5 md:p-6">
              <p className="text-sm text-muted-foreground">
                Sem resumo de ontem — nenhum jogo finalizado no dia anterior.
              </p>
            </section>
          )}

          <section className="rounded-2xl border border-border bg-card/60 p-5 md:p-6">
            <h2 className="font-display text-xl">Apostas pendentes</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Cobertura das apostas obrigatórias do bolão.
            </p>

            {coverage || r32Coverage ? (
              <div className="mt-4 space-y-3">
                {r32Coverage && r32Coverage.total > 0 && (
                  <CoverageRow
                    label="16-avos de final"
                    done={r32Coverage.done}
                    total={r32Coverage.total}
                  />
                )}
                {coverage && (
                  <CoverageRow
                    label="Palpites especiais"
                    done={coverage.specialBets}
                    total={coverage.specialTotal}
                  />
                )}

                {missingBets > 0 ? (
                  <p className="text-sm text-amber-400">
                    Faltam {missingBets} {missingBets === 1 ? "aposta" : "apostas"} para completar.
                  </p>
                ) : (
                  <p className="text-sm text-primary">Todas as apostas obrigatórias estão preenchidas.</p>
                )}
              </div>
            ) : (
              <p className="mt-4 text-sm text-muted-foreground">Carregando cobertura...</p>
            )}

            <Link
              to="/apostas"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              Ir para apostas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        </div>

        <section className="rounded-2xl border border-border bg-card/60 p-5 md:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-display text-xl">
              <Users className="h-5 w-5 text-primary" />
              Posição nos grupos
            </h2>
            <Link to="/groups" className="text-xs text-primary hover:underline">
              Ver todos
            </Link>
          </div>

          {groupStandings.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Você ainda não participa de nenhum grupo.
            </p>
          ) : (
            <ul className="space-y-2">
              {groupStandings.map((standing) => (
                <li key={standing.group.id}>
                  <Link
                    to="/groups/$groupId"
                    params={{ groupId: standing.group.id }}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border/60 px-3 py-2.5 transition hover:border-primary/30 hover:bg-muted/40"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-medium">{standing.group.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {standing.memberCount}{" "}
                        {standing.memberCount === 1 ? "participante" : "participantes"}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 text-right">
                      <div>
                        <div className="font-display text-2xl text-primary">{standing.rank}º</div>
                        <div className="text-xs text-muted-foreground">{standing.points} pts</div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {highlights.length > 0 && (
          <section className="rounded-2xl border border-accent/30 bg-gradient-to-r from-accent/10 via-card/80 to-primary/5 p-5 md:p-6">
            <p className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-accent-foreground">
              <Target className="h-3.5 w-3.5" />
              Destaques
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-border/50 bg-background/40 px-3 py-2 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {Object.keys(specials).length > 0 && (
          <section className="rounded-2xl border border-border bg-card/60 p-5 md:p-6">
            <h2 className="font-display text-xl">Seus palpites especiais</h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(specials).map(([key, value]) => (
                <div
                  key={key}
                  className="rounded-lg border border-border/60 bg-background/40 px-3 py-2.5"
                >
                  <div className="text-xs text-muted-foreground">
                    {SPECIAL_LABELS[key] ?? key}
                  </div>
                  <div className="mt-0.5 font-medium">
                    {formatSpecialPredictionLabel(value.prediction)}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="rounded-2xl border border-border bg-card/60 p-5 md:p-6">
          <h2 className="font-display text-xl">Conta</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Atualize seu nome ou solicite um link para alterar a senha.
          </p>

          <form onSubmit={handleSaveName} className="mt-5 grid gap-3 sm:max-w-md">
            <label className="grid gap-1.5 text-sm">
              <span className="text-muted-foreground">Nome</span>
              <input
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="rounded-lg border border-border bg-background px-3 py-2"
                autoComplete="name"
              />
            </label>

            <label className="grid gap-1.5 text-sm">
              <span className="text-muted-foreground">E-mail</span>
              <input
                value={user.email}
                readOnly
                className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-muted-foreground"
              />
            </label>

            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                disabled={savingName || nameInput.trim() === user.name}
                className="rounded-lg px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
                style={{ background: "var(--gradient-fifa)" }}
              >
                {savingName ? "Salvando..." : "Salvar nome"}
              </button>

              <button
                type="button"
                onClick={handlePasswordReset}
                disabled={sendingPassword}
                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted disabled:opacity-50"
              >
                <KeyRound className="h-4 w-4" />
                {sendingPassword ? "Enviando..." : "Alterar senha"}
              </button>

              <button
                type="button"
                onClick={() => logoutUser().catch(console.error)}
                className="inline-flex items-center gap-2 rounded-lg border border-destructive/30 px-4 py-2 text-sm text-destructive hover:bg-destructive/10"
              >
                <LogOut className="h-4 w-4" />
                Sair
              </button>
            </div>

            {nameMessage && (
              <p
                className={`text-sm ${nameMessage.includes("sucesso") ? "text-primary" : "text-destructive"}`}
              >
                {nameMessage}
              </p>
            )}
            {passwordMessage && <p className="text-sm text-muted-foreground">{passwordMessage}</p>}
          </form>
        </section>
      </div>
    </main>
  );
}

function CoverageRow({ label, done, total }: { label: string; done: number; total: number }) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span>{label}</span>
        <span className="text-muted-foreground">
          {done}/{total}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${pct}%`, background: "var(--gradient-fifa)" }}
        />
      </div>
    </div>
  );
}
