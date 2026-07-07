import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  MATCHES,
  isPlayableMatch,
  TEAMS,
  GROUPS,
  STAGES,
  WORLD_CUP_START_BR,
  canEditMatchBet,
  shouldHideFinishedMatch,
  getMatchStatus,
  getMatchBetDeadlineMs,
  getMatchKickoffMs,
  sortMatchesByKickoff,
  type Group,
  type Match,
  Stage,
} from "@/lib/data/matches";
import {
  getUserBets,
  canEditSpecialPredictions,
  getSpecialsSettings,
  isSpecialsOpen,
  isStageVisibleToUser,
  canUserAccessKnockout,
  saveBet,
  subscribe,
  saveSpecialPrediction,
  getUserSpecialPredictions,
  getMatchResults,
  type Bet,
  type MatchResult,
} from "@/lib/store";
import { useSession } from "@/hooks/use-session";
import { useBolaoSettings } from "@/hooks/use-bolao-settings";
import { Flag } from "@/components/Flag";
import { SupportPixCard } from "@/components/home/SupportPixCard";
import { WorldCupCountdown } from "@/components/WorldCupCountdown";
import { getMatchFullDayLabel, groupMatchesByDate } from "@/lib/data/calendar";
import { KNOCKOUT_BRACKET_DEFS } from "@/lib/data/knockout-bracket";
import { buildPlayableKnockoutMatches, resolveBracket } from "@/lib/data/knockout-resolve";
import { PLAYERS } from "@/lib/data/players";
import { getSpecialCategoryPoints, getMatchStagePoints, SPECIAL_CATEGORY_POINTS } from "@/lib/scoring";

export const Route = createFileRoute("/_auth/apostas")({
  component: BetsPage,
});

const fmtBR = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Sao_Paulo",
});

const fmtDeadlineBR = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Sao_Paulo",
});

const SPECIALS = [
  { id: "champion", label: "Campeão" },
  { id: "runner_up", label: "2º colocado" },
  { id: "third_place", label: "3º colocado" },
  { id: "golden_boot", label: "Chuteira de Ouro" },
  { id: "golden_ball", label: "Bola de Ouro" },
  { id: "golden_glove", label: "Luva de Ouro" },
  // { id: "best_young_player", label: "Melhor Jogador Jovem" },
  // { id: "surprise_team", label: "Seleção Surpresa" },
].map((item) => ({
  ...item,
  points: getSpecialCategoryPoints(item.id),
}));

const KNOCKOUT_SHELLS = MATCHES.filter((m) => m.stage !== "group");

const KNOCKOUT_FILTER_STAGES = STAGES.filter((s) => s.id !== "group");

const STAGE_SORT_ORDER: Stage[] = ["group", "r32", "r16", "qf", "sf", "third", "final"];

type ActiveFilter = Group | Stage | "ALL" | "SPECIALS";

function isGroupFilter(filter: ActiveFilter): filter is Group {
  return (Object.keys(GROUPS) as Group[]).includes(filter as Group);
}

function isStageFilter(filter: ActiveFilter): filter is Stage {
  return STAGES.some((s) => s.id === filter);
}

function groupDayMatchesByStage(matches: Match[]) {
  const byStage = new Map<Stage, Match[]>();

  for (const match of matches) {
    (byStage.get(match.stage) ?? byStage.set(match.stage, []).get(match.stage)!).push(match);
  }

  return STAGE_SORT_ORDER.filter((stage) => byStage.has(stage)).map((stage) => ({
    stage,
    matches: sortMatchesByKickoff(byStage.get(stage)!),
  }));
}

function getDayHeaderSubtitle(matches: Match[]) {
  const count = matches.length;
  const base = `${count} ${count === 1 ? "partida" : "partidas"} · horário de Brasília`;
  const stages = [...new Set(matches.map((m) => m.stage))];

  if (stages.length !== 1) return base;

  const stage = stages[0]!;
  const label =
    stage === "group" ? "Fase de grupos" : STAGES.find((s) => s.id === stage)?.label ?? stage;

  return `${base} · ${label}`;
}

function BetsPage() {
  const { user } = useSession();
  const { ready: settingsReady, version: settingsVersion } = useBolaoSettings();

  const [, force] = useState(0);
  const [userBets, setUserBets] = useState<Record<string, Bet>>({});
  const [matchResults, setMatchResults] = useState<Record<string, MatchResult>>({});
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>("ALL");
  const [specials, setSpecials] = useState<Record<string, any>>({});
  const [specialInputs, setSpecialInputs] = useState<Record<string, string>>({});
  const [specialTeams, setSpecialTeams] = useState<Record<string, string>>({});
  const [now, setNow] = useState(Date.now());
  const [hideFinished, setHideFinished] = useState(true);

  useEffect(() => {
    const refreshResults = () => {
      getMatchResults()
        .then((rows) => {
          setMatchResults(Object.fromEntries(rows.map((r) => [r.match_id, r])));
        })
        .catch((error) => console.error("Erro ao carregar resultados:", error));
    };

    refreshResults();

    const unsub = subscribe(() => {
      force((x) => x + 1);
      refreshResults();
    });

    return unsub;
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setNow(Date.now());

      getMatchResults()
        .then((rows) => {
          setMatchResults(Object.fromEntries(rows.map((r) => [r.match_id, r])));
        })
        .catch(() => {});
    }, 60_000);

    return () => clearInterval(id);
  }, []);

  const groupOpen = isStageVisibleToUser(user, "group");
  const specialsOpen = isSpecialsOpen();
  const specialsEditable = canEditSpecialPredictions(now);
  const specialsSettings = getSpecialsSettings();
  const specialsDeadlineLabel = fmtDeadlineBR.format(new Date(specialsSettings.deadlineBR));

  useEffect(() => {
    if (!groupOpen && isGroupFilter(activeFilter)) {
      setActiveFilter("ALL");
    }
  }, [groupOpen, activeFilter]);

  useEffect(() => {
    if (!specialsOpen && activeFilter === "SPECIALS") {
      setActiveFilter("ALL");
    }
  }, [specialsOpen, activeFilter]);

  useEffect(() => {
    if (!user) return;

    getUserBets(user.id).then(setUserBets);

    getUserSpecialPredictions(user.id).then((data) => {
      setSpecials(data);

      setSpecialInputs(
        Object.fromEntries(
          Object.entries(data).map(([key, value]: any) => [key, value.prediction]),
        ),
      );
    });
  }, [user]);

  const resultsMap = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(matchResults).map(([id, r]) => [
          id,
          {
            home_score: r.home_score,
            away_score: r.away_score,
            status: r.status,
            live_minute: r.live_minute,
            winner_key: r.winner_key ?? null,
          },
        ]),
      ),
    [matchResults],
  );

  const playableKnockoutMatches = useMemo(() => {
    const resolved = resolveBracket(KNOCKOUT_BRACKET_DEFS, KNOCKOUT_SHELLS, resultsMap);
    return buildPlayableKnockoutMatches(resolved, KNOCKOUT_SHELLS);
  }, [resultsMap]);

  if (!user) return null;

  if (!settingsReady) {
    return (
      <main className="mx-auto min-w-0 max-w-6xl overflow-x-hidden px-4 py-6 sm:py-8">
        <p className="text-muted-foreground">Carregando configurações do bolão...</p>
      </main>
    );
  }

  void settingsVersion;

  const canAccessKnockout = canUserAccessKnockout(user);

  const isStageVisible = (stageId: Stage) => isStageVisibleToUser(user, stageId);

  const openKnockoutStages = STAGES.filter(
    (s) => s.id !== "group" && isStageVisible(s.id),
  ).map((s) => s.id);

  const openStages = STAGES.filter((s) => isStageVisible(s.id));

  const pageTitle =
    activeFilter !== "ALL" && activeFilter !== "SPECIALS"
      ? isGroupFilter(activeFilter)
        ? `Grupo ${activeFilter}`
        : (STAGES.find((s) => s.id === activeFilter)?.label ?? "Apostas")
      : groupOpen && openKnockoutStages.length === 0
        ? "Fase de Grupos"
        : groupOpen && openKnockoutStages.length > 0
          ? "Apostas"
          : (openStages.find((s) => s.id !== "group")?.label ?? "Apostas");

  const betsOpen = openStages.length > 0;

  const openBettingMatches = sortMatchesByKickoff([
    ...MATCHES.filter((m) => m.stage === "group" && isPlayableMatch(m)),
    ...playableKnockoutMatches,
  ])
    .filter((m) => isStageVisible(m.stage));

  const filteredBettingMatches =
    activeFilter === "ALL"
      ? openBettingMatches
      : activeFilter === "SPECIALS"
        ? []
        : isGroupFilter(activeFilter)
          ? openBettingMatches.filter(
              (m) => m.stage === "group" && TEAMS[m.home].group === activeFilter,
            )
          : openBettingMatches.filter((m) => m.stage === activeFilter);

  const pendingMatches = openBettingMatches.filter(
    (match) => canEditMatchBet(match, now) && !userBets[match.id],
  );

  const TEAM_SPECIALS = ["champion", "runner_up", "third_place", "surprise_team"];

  type PlayerSpecialCategory = "golden_boot" | "golden_ball" | "golden_glove" | "best_young_player";

  const PLAYER_SPECIALS: PlayerSpecialCategory[] = [
    "golden_boot",
    "golden_ball",
    "golden_glove",
    "best_young_player",
  ];

  const PLAYER_SPECIAL_FILTERS: Record<PlayerSpecialCategory, string[]> = {
    golden_boot: ["FW", "MF", "DF"],

    golden_ball: ["GK", "DF", "MF", "FW"],

    golden_glove: ["GK"],

    best_young_player: ["GK", "DF", "MF", "FW"],
  };

  function getPlayersForCategory(category: PlayerSpecialCategory) {
    let players = PLAYERS.filter((p) => PLAYER_SPECIAL_FILTERS[category].includes(p.position));

    if (category === "best_young_player") {
      players = players.filter((p) => p.age === null || p.age <= 21);
    }

    return players;
  }

  function getPlayersForCategoryAndTeam(category: PlayerSpecialCategory, teamCode: string) {
    const players = getPlayersForCategory(category)
      .filter((p) => !teamCode || p.team === teamCode)

      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    return players;
  }

  function getSpecialDisplayValue(value?: string) {
    if (!value) return "";

    const team = Object.values(TEAMS).find((t) => t.code === value);

    if (team) return team.name;

    const player = PLAYERS.find((p) => p.id === value);

    if (player) return player.name;

    return value;
  }

  const useDateView = activeFilter === "ALL" || isStageFilter(activeFilter);

  const worldCupStarted = now >= new Date(WORLD_CUP_START_BR).getTime();

  function isMatchClosed(match: Match) {
    return shouldHideFinishedMatch(match, now);
  }

  function filterVisibleMatches(matches: Match[]) {
    if (!hideFinished) return matches;
    return matches.filter((m) => !isMatchClosed(m));
  }

  const visibleAllDays = [...groupMatchesByDate(filterVisibleMatches(filteredBettingMatches)).entries()]
    .map(([dateKey, matches]) => [dateKey, matches] as const)
    .filter(([, matches]) => matches.length > 0)
    .sort(([a], [b]) => a.localeCompare(b));

  const hasVisibleMatches =
    activeFilter === "SPECIALS"
      ? false
      : useDateView
        ? visibleAllDays.length > 0
        : filterVisibleMatches(filteredBettingMatches).length > 0;

  function getOfficialResult(matchId: string) {
    const result = matchResults[matchId];
    if (!result) return undefined;
    return {
      homeScore: result.home_score,
      awayScore: result.away_score,
      status: result.status,
      liveMinute: result.live_minute,
    };
  }

  async function saveMatchBet(m: Match, h: number, a: number) {
    try {
      const bet: Bet = {
        userId: user!.id,
        matchId: m.id,
        homeScore: h,
        awayScore: a,
        updatedAt: new Date().toISOString(),
      };

      await saveBet(bet);

      setUserBets((prev) => ({
        ...prev,
        [m.id]: bet,
      }));
    } catch (error) {
      console.error("Erro ao salvar aposta:", error);
      const message =
        error instanceof Error ? error.message : "Erro ao salvar aposta. Veja o console.";
      alert(message);
    }
  }

  return (
    <main className="mx-auto min-w-0 max-w-6xl overflow-x-hidden px-4 py-6 sm:py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl">{pageTitle}</h2>

          {!worldCupStarted && (
            <div className="mt-5 rounded-xl border border-primary/30 bg-primary/5 p-4 md:p-5">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <p className="font-medium">
                    Revise suas apostas e tenha certeza que salvou tudo!
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    A Copa começa em breve — confira seus palpites de jogos e especiais antes do
                    prazo.
                  </p>

                  {pendingMatches.length > 0 && (
                    <p className="mt-3 text-sm text-yellow-200">
                      ⚠️ Você ainda tem <b>{pendingMatches.length}</b> palpites pendentes
                      {pendingMatches.length <= 3 && (
                        <>
                          {": "}
                          {pendingMatches
                            .slice(0, 3)
                            .map((m) => `${TEAMS[m.home].name} x ${TEAMS[m.away].name}`)
                            .join(", ")}
                        </>
                      )}
                    </p>
                  )}
                </div>

                <WorldCupCountdown variant="compact" />
              </div>
            </div>
          )}

          <p className="mt-3 text-sm text-muted-foreground">
            Palpite o placar exato de cada jogo. Você pode editar até o início de cada partida.
          </p>
        </div>

        <StageBadge open={betsOpen} />
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
          <Chip active={activeFilter === "ALL"} onClick={() => setActiveFilter("ALL")}>
            Todos
          </Chip>

          {groupOpen && (
            <select
              value={isGroupFilter(activeFilter) ? activeFilter : ""}
              onChange={(e) => setActiveFilter((e.target.value || "ALL") as ActiveFilter)}
              className={`shrink-0 cursor-pointer rounded-full border px-3 py-2 text-sm transition outline-none focus:border-primary ${
                isGroupFilter(activeFilter)
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-transparent bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              <option value="">Grupo…</option>
              {(Object.keys(GROUPS) as Group[]).map((g) => (
                <option key={g} value={g} className="bg-background text-foreground">
                  Grupo {g}
                </option>
              ))}
            </select>
          )}

          {canAccessKnockout &&
            KNOCKOUT_FILTER_STAGES.map((stage) => {
              const open = isStageVisible(stage.id);
              const active = activeFilter === stage.id;

              return (
                <Chip
                  key={stage.id}
                  active={active}
                  disabled={!open}
                  onClick={() => open && setActiveFilter(stage.id)}
                  title={open ? stage.label : `${stage.label} — bloqueada`}
                >
                  {stage.label}
                  {!open && <span className="ml-1 opacity-70">🔒</span>}
                </Chip>
              );
            })}

          {specialsOpen && (
            <Chip active={activeFilter === "SPECIALS"} onClick={() => setActiveFilter("SPECIALS")}>
              Especiais
            </Chip>
          )}
        </div>

        {activeFilter !== "SPECIALS" && (
          <Chip active={hideFinished} onClick={() => setHideFinished((v) => !v)} className="self-start">
            Ocultar encerradas
          </Chip>
        )}
      </div>

      <SupportPixCard variant="compact" />

      <div className="space-y-10">
        {activeFilter !== "SPECIALS" && !hasVisibleMatches && (
          <p className="rounded-xl border border-dashed border-border bg-card/30 px-6 py-10 text-center text-sm text-muted-foreground">
            {hideFinished
              ? "Nenhuma partida aberta no momento. Desative “Ocultar encerradas” ou aguarde — jogos somem 2h após o apito inicial."
              : "Nenhuma partida disponível neste filtro."}
          </p>
        )}

        {useDateView
          ? visibleAllDays.map(([dateKey, matches]) => {
              const stageGroups = groupDayMatchesByStage(matches);
              const showStageBanners = stageGroups.length > 1 || stageGroups[0]?.stage !== "group";

              return (
                <section key={dateKey}>
                  <header className="mb-3 flex items-center gap-3">
                    <div
                      className="h-8 w-1 rounded-full"
                      style={{ background: "var(--gradient-fifa)" }}
                    />
                    <div>
                      <h3 className="font-display text-2xl capitalize leading-none">
                        {getMatchFullDayLabel(dateKey)}
                      </h3>
                      <p className="text-xs text-muted-foreground">{getDayHeaderSubtitle(matches)}</p>
                    </div>
                  </header>

                  <div className="space-y-6">
                    {stageGroups.map(({ stage, matches: stageMatches }) => (
                      <div key={stage}>
                        {showStageBanners && <StageSectionBanner stage={stage} />}
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                          {stageMatches.map((m) => (
                            <MatchCard
                              key={m.id}
                              match={m}
                              bet={userBets[m.id]}
                              officialResult={getOfficialResult(m.id)}
                              now={now}
                              onSave={(h, a) => saveMatchBet(m, h, a)}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })
          : isGroupFilter(activeFilter)
            ? (() => {
                const matches = filterVisibleMatches(filteredBettingMatches).sort(
                  (a, b) => getMatchKickoffMs(a) - getMatchKickoffMs(b),
                );

                if (matches.length === 0) return null;

                return (
                  <section>
                    <header className="mb-3 flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-2xl">Grupo {activeFilter}</h3>
                      <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                        {GROUPS[activeFilter].map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2 py-1"
                          >
                            <Flag code={TEAMS[t].code} className="h-3 w-4.5" />
                            {TEAMS[t].name}
                          </span>
                        ))}
                      </div>
                    </header>

                    <StageSectionBanner stage="group" />
                    <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                      {matches.map((m) => (
                        <MatchCard
                          key={m.id}
                          match={m}
                          bet={userBets[m.id]}
                          officialResult={getOfficialResult(m.id)}
                          now={now}
                          onSave={(h, a) => saveMatchBet(m, h, a)}
                        />
                      ))}
                    </div>
                  </section>
                );
              })()
            : null}
      </div>

      {specialsOpen && (activeFilter === "ALL" || activeFilter === "SPECIALS") && (
        <section className="mt-12 rounded-xl border border-border bg-card p-5">
          <h3 className="font-display text-3xl">Especiais</h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Palpites especiais da Copa. Prazo para alterar: {specialsDeadlineLabel} (horário de
            Brasília).
          </p>

          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full border border-border bg-background/40 px-3 py-1 text-muted-foreground">
              Campeão: <b className="text-primary">{SPECIAL_CATEGORY_POINTS.champion} pts</b>
            </span>
            <span className="rounded-full border border-border bg-background/40 px-3 py-1 text-muted-foreground">
              Vice: <b className="text-primary">{SPECIAL_CATEGORY_POINTS.runner_up} pts</b>
            </span>
            <span className="rounded-full border border-border bg-background/40 px-3 py-1 text-muted-foreground">
              Demais categorias: <b className="text-primary">{SPECIAL_CATEGORY_POINTS.third_place} pts</b>
            </span>
          </div>

          {!specialsEditable && (
            <div className="mt-4 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm">
              <div className="font-medium text-destructive">Apostas especiais encerradas</div>
              <p className="mt-1 text-muted-foreground">
                O prazo para alterar palpites especiais terminou no início da Copa (
                {specialsDeadlineLabel}). Seus palpites salvos permanecem válidos.
              </p>
            </div>
          )}

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {SPECIALS.map((item) => {
              const saved = specials[item.id];
              const value = specialInputs[item.id] ?? "";
              const dirty = value.trim() !== (saved?.prediction ?? "");

              return (
                <div key={item.id} className="rounded-xl border border-border bg-background/40 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <label className="font-medium">{item.label}</label>
                    <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                      +{item.points} pts
                    </span>
                  </div>

                  {TEAM_SPECIALS.includes(item.id) ? (
                    <select
                      value={value}
                      disabled={!specialsEditable}
                      onChange={(e) =>
                        setSpecialInputs((prev) => ({
                          ...prev,

                          [item.id]: e.target.value,
                        }))
                      }
                      className="mt-2 w-full rounded-md border border-border bg-input/40 px-3 py-2 text-foreground outline-none focus:border-primary disabled:opacity-50"
                    >
                      <option value="" className="bg-background text-foreground">
                        Escolha
                      </option>

                      {Object.entries(TEAMS)

                        .sort(([, a], [, b]) => a.name.localeCompare(b.name, "pt-BR"))

                        .map(([code, team]) => (
                          <option
                            key={team.code}
                            value={team.name}
                            className="bg-background text-foreground"
                          >
                            {team.name}
                          </option>
                        ))}
                    </select>
                  ) : PLAYER_SPECIALS.includes(item.id as PlayerSpecialCategory) ? (
                    <div className="space-y-2">
                      <select
                        value={specialTeams[item.id] ?? ""}
                        disabled={!specialsEditable}
                        onChange={(e) =>
                          setSpecialTeams((prev) => ({
                            ...prev,
                            [item.id]: e.target.value,
                          }))
                        }
                        className="w-full rounded-md border border-border bg-input/40 px-3 py-2 text-foreground outline-none focus:border-primary disabled:opacity-50"
                      >
                        <option value="" className="bg-background text-foreground">
                          Seleção
                        </option>

                        {Object.entries(TEAMS)
                          .sort(([, a], [, b]) => a.name.localeCompare(b.name, "pt-BR"))
                          .map(([, team]) => (
                            <option
                              key={team.code}
                              value={team.code}
                              className="bg-background text-foreground"
                            >
                              {team.name}
                            </option>
                          ))}
                      </select>

                      <select
                        value={value}
                        disabled={!specialsEditable || !specialTeams[item.id]}
                        onChange={(e) =>
                          setSpecialInputs((prev) => ({
                            ...prev,
                            [item.id]: e.target.value,
                          }))
                        }
                        className="w-full rounded-md border border-border bg-input/40 px-3 py-2 text-foreground outline-none focus:border-primary disabled:opacity-50"
                      >
                        <option value="" className="bg-background text-foreground">
                          Jogador
                        </option>

                        {getPlayersForCategoryAndTeam(
                          item.id as PlayerSpecialCategory,
                          specialTeams[item.id] ?? "",
                        ).map((player) => (
                          <option
                            key={player.id}
                            value={player.id}
                            className="bg-background text-foreground"
                          >
                            {player.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <input
                      value={value}
                      disabled={!specialsEditable}
                      onChange={(e) =>
                        setSpecialInputs((prev) => ({
                          ...prev,

                          [item.id]: e.target.value,
                        }))
                      }
                      placeholder="Digite seu palpite"
                      className="mt-2 w-full rounded-md border border-border bg-input/40 px-3 py-2"
                    />
                  )}

                  <div className="mt-3 flex items-center justify-between gap-3 text-xs">
                    <span className="text-muted-foreground">
                      {saved ? (
                        <>
                          Salvo:{" "}
                          <b className="text-foreground">
                            {getSpecialDisplayValue(saved.prediction)}
                          </b>
                        </>
                      ) : (
                        "Sem palpite ainda"
                      )}
                    </span>

                    <button
                      type="button"
                      disabled={!specialsEditable || !value.trim() || !dirty}
                      onClick={async () => {
                        const updatedAt = new Date().toISOString();

                        await saveSpecialPrediction({
                          userId: user.id,
                          category: item.id,
                          prediction: value.trim(),
                          updatedAt,
                        });

                        setSpecials((prev) => ({
                          ...prev,
                          [item.id]: {
                            userId: user.id,
                            category: item.id,
                            prediction: value.trim(),
                            updatedAt,
                          },
                        }));
                      }}
                      className="rounded-md bg-primary px-3 py-1 font-medium text-primary-foreground transition disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {saved ? "Atualizar" : "Salvar"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}

function StageSectionBanner({ stage }: { stage: Stage }) {
  const { correct, exact } = getMatchStagePoints(stage);
  const label = STAGES.find((s) => s.id === stage)?.label ?? stage;

  if (stage === "group") {
    return (
      <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-border/80 bg-muted/30 px-3 py-2">
        <span className="text-sm font-medium">Fase de grupos</span>
        <span className="text-xs text-muted-foreground">
          {correct} pts resultado · {exact} pts placar exato
        </span>
      </div>
    );
  }

  return (
    <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-primary/35 bg-primary/8 px-3 py-2">
      <span className="text-sm font-medium text-primary">{label}</span>
      <span className="text-xs text-muted-foreground">
        {correct} pts resultado · {exact} pts placar exato
      </span>
    </div>
  );
}

function StageBadge({ open }: { open: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${
        open ? "bg-primary/15 text-primary" : "bg-destructive/15 text-destructive"
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${open ? "bg-primary" : "bg-destructive"}`} />
      {open ? "Apostas abertas" : "Apostas encerradas"}
    </span>
  );
}

function Chip({
  active,
  onClick,
  disabled,
  title,
  children,
  className = "",
}: {
  active?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      title={title}
      className={`shrink-0 rounded-full px-3 py-2 text-sm transition ${className} ${
        disabled ? "cursor-not-allowed opacity-45" : ""
      } ${
        active ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/80"
      }`}
    >
      {children}
    </button>
  );
}

function MatchCard({
  match,
  bet,
  officialResult,
  now,
  onSave,
}: {
  match: Match;
  bet?: { homeScore: number; awayScore: number };
  officialResult?: {
    homeScore: number;
    awayScore: number;
    status?: string | null;
    liveMinute?: number | null;
  };
  now: number;
  onSave: (h: number, a: number) => void;
}) {
  const home = TEAMS[match.home];
  const away = TEAMS[match.away];
  const stageLabel = STAGES.find((s) => s.id === match.stage)?.label;

  const [h, setH] = useState<string>(bet ? String(bet.homeScore) : "");
  const [a, setA] = useState<string>(bet ? String(bet.awayScore) : "");

  const dirty =
    h !== (bet ? String(bet.homeScore) : "") || a !== (bet ? String(bet.awayScore) : "");

  const bettingOpen = canEditMatchBet(match, now);
  const matchStarted = now >= getMatchKickoffMs(match);
  const matchStatus = getMatchStatus(match, now, officialResult?.status);
  const isLive = matchStatus === "live";
  const deadlineMs = getMatchBetDeadlineMs(match);
  const diff = deadlineMs - now;
  const hours = Math.floor(diff / 1000 / 60 / 60);
  const days = Math.floor(hours / 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);

  const canSave = h !== "" && a !== "" && bettingOpen && dirty;
  const showOfficial = Boolean(officialResult) && matchStarted;

  function save() {
    const hn = Math.max(0, Math.min(20, parseInt(h, 10) || 0));
    const an = Math.max(0, Math.min(20, parseInt(a, 10) || 0));

    onSave(hn, an);
  }

  const scoreSection = showOfficial ? (
    <div className="flex flex-col items-center gap-0.5">
      <div className="flex items-center gap-1.5">
        <OfficialScore value={officialResult.homeScore} />
        <span className="text-muted-foreground">×</span>
        <OfficialScore value={officialResult.awayScore} />
      </div>
      <span
        className={`text-[10px] font-medium ${isLive ? "text-accent animate-pulse" : "text-primary"}`}
      >
        {isLive ? "Ao vivo" : "Resultado final"}
      </span>
    </div>
  ) : (
    <div className="flex items-center gap-1.5">
      <ScoreInput value={h} onChange={setH} disabled={!bettingOpen} />
      <span className="text-muted-foreground">×</span>
      <ScoreInput value={a} onChange={setA} disabled={!bettingOpen} />
    </div>
  );

  return (
    <article className="group min-w-0 overflow-hidden rounded-xl border border-border bg-card p-4 transition hover:border-primary/40">
      <div className="mb-2 flex items-start justify-between gap-2 text-xs text-muted-foreground">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span>{fmtBR.format(new Date(match.dateBR))}</span>
            {match.stage === "group" ? (
              <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium">
                Grupo {TEAMS[match.home].group}
              </span>
            ) : (
              <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                {stageLabel}
              </span>
            )}
          </div>
          {bettingOpen && (
            <div className="text-[10px] text-primary">
              Fecha em:
              {days > 0 ? ` ${days}d` : hours > 0 ? ` ${hours}h` : ` ${minutes}min`}
            </div>
          )}
        </div>
        <span className="max-w-[45%] shrink-0 truncate text-right">{match.venue}</span>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <TeamSide team={home} />
        <div className="shrink-0">{scoreSection}</div>
        <TeamSide team={away} reverse />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-muted-foreground">
          {bet ? (
            <>
              Seu palpite salvo:{" "}
              <b className="text-foreground">
                {bet.homeScore} × {bet.awayScore}
              </b>
            </>
          ) : (
            <span>Sem palpite ainda</span>
          )}
        </span>

        <button
          onClick={save}
          disabled={!canSave}
          className="rounded-md bg-primary px-3 py-1 font-medium text-primary-foreground transition disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isLive ? "Em andamento" : !bettingOpen ? "Encerrado" : bet ? "Atualizar" : "Salvar"}
        </button>
      </div>
    </article>
  );
}

function TeamSide({
  team,
  label,
  reverse,
}: {
  team?: { name: string; code: string };
  label?: string;
  reverse?: boolean;
}) {
  return (
    <div
      className={`flex min-w-0 flex-1 flex-col gap-1 ${
        reverse ? "items-end text-right" : "items-start text-left"
      }`}
    >
      {team ? (
        <>
          <Flag code={team.code} className="shrink-0" />
          <span className="line-clamp-2 text-xs font-medium leading-tight sm:text-sm">{team.name}</span>
        </>
      ) : (
        <span className="line-clamp-2 text-xs font-medium leading-tight text-muted-foreground sm:text-sm">
          {label ?? "A definir"}
        </span>
      )}
    </div>
  );
}

function OfficialScore({ value }: { value: number }) {
  return (
    <span className="flex h-10 w-12 items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-lg font-semibold text-primary">
      {value}
    </span>
  );
}

function ScoreInput({
  value,
  onChange,
  disabled,
}: {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  return (
    <input
      inputMode="numeric"
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, "").slice(0, 2))}
      className="h-10 w-12 rounded-md border border-border bg-input/40 text-center text-lg font-semibold outline-none focus:border-primary disabled:opacity-50"
      placeholder="-"
    />
  );
}
