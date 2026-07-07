import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useSession } from "@/hooks/use-session";
import { useBolaoSettings } from "@/hooks/use-bolao-settings";
import { KNOCKOUT_BRACKET_DEFS } from "@/lib/data/knockout-bracket";
import { resolveBracket } from "@/lib/data/knockout-resolve";
import { STAGES, MATCHES, TEAMS } from "@/lib/data/matches";
import type { MatchResultRow } from "@/lib/data/standings";
import { PLAYERS } from "@/lib/data/players";
import {
  getUsers,
  getBets,
  betsToCSV,
  downloadCSV,
  getStageState,
  setStageOpen,
  setKnockoutPublic,
  setSpecialsDeadline,
  setSpecialsEnabled,
  specialsDeadlineToDatetimeLocal,
  datetimeLocalToSpecialsDeadline,
  subscribe,
  getMatchResults,
  saveMatchResult,
  getSpecialResults,
  saveSpecialResult,
  type User,
  type Bet,
} from "@/lib/store";
import { syncLiveScoresForce } from "@/lib/sync-scores.server";

export const Route = createFileRoute("/_auth/admin")({
  component: AdminPage,
});

function AdminPage() {
  const { user, ready } = useSession();
  const { ready: settingsReady } = useBolaoSettings();

  const [users, setUsers] = useState<User[]>([]);

  const [bets, setBets] = useState<Bet[]>([]);

  const [results, setResults] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);

  const [, force] = useState(0);

  const [specialResults, setSpecialResults] = useState<any[]>([]);

  const [syncingScores, setSyncingScores] = useState(false);

  const [lastSyncMessage, setLastSyncMessage] = useState<string | null>(null);

  const TEAM_SPECIALS = ["champion", "runner_up", "third_place", "surprise_team"];

  useEffect(() => subscribe(() => force((x) => x + 1)), []);

  async function loadAdminData() {
    try {
      setLoading(true);

      const [loadedUsers, loadedBets, loadedResults, loadedSpecials] = await Promise.all([
        getUsers(),
        getBets(),
        getMatchResults(),
        getSpecialResults(),
      ]);

      setUsers(loadedUsers);

      setBets(loadedBets);

      setResults(loadedResults);

      setSpecialResults(loadedSpecials);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (user?.isAdmin) {
      loadAdminData();
    }
  }, [user]);

  const resultsMap = useMemo(() => {
    const map: Record<string, MatchResultRow & { live_minute?: number | null }> = {};
    for (const result of results) {
      map[result.match_id] = {
        home_score: result.home_score,
        away_score: result.away_score,
        status: result.status ?? null,
        live_minute: result.live_minute ?? null,
        winner_key: result.winner_key ?? null,
      };
    }
    return map;
  }, [results]);

  const knockoutLabels = useMemo(() => {
    const shells = MATCHES.filter((match) => match.stage !== "group");
    const resolved = resolveBracket(KNOCKOUT_BRACKET_DEFS, shells, resultsMap);
    return {
      labels: new Map(
        resolved.map((match) => [match.id, `${match.homeResolved.label} x ${match.awayResolved.label}`]),
      ),
      resolved: new Map(resolved.map((match) => [match.id, match])),
    };
  }, [resultsMap]);

  async function handleSyncScores() {
    setSyncingScores(true);
    setLastSyncMessage(null);

    try {
      const result = await syncLiveScoresForce();
      const updated = await getMatchResults();
      setResults(updated);

      if (result.ok) {
        if (result.source === "skipped") {
          setLastSyncMessage("Sync ok: nenhuma chamada à API (fora da janela).");
        } else {
          const parts = [
            `Fonte: ${result.source}`,
            result.apiRequests > 0 ? `${result.apiRequests} req` : null,
            result.updated > 0
              ? `${result.updated} placar(es) atualizado(s)`
              : result.mapped === 0 && result.checked > 0
                ? `0 mapeados de ${result.checked} — reinicie o servidor após deploy e tente de novo`
                : `sem mudanças (${result.mapped} mapeados de ${result.checked})`,
          ].filter(Boolean);
          setLastSyncMessage(`Sync ok: ${parts.join(" · ")}.`);
        }
        if (result.errors.length > 0) {
          setLastSyncMessage((prev) => `${prev ?? ""} Avisos: ${result.errors.join(" · ")}`);
        }
      } else {
        setLastSyncMessage(result.errors.join(" · ") || "Falha no sync.");
      }
    } catch (error) {
      console.error(error);
      setLastSyncMessage("Erro ao sincronizar placares.");
    } finally {
      setSyncingScores(false);
    }
  }

  if (!ready) return null;

  if (!user || !user.isAdmin) {
    return <Navigate to="/apostas" />;
  }

  if (!settingsReady) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8">
        <p className="text-muted-foreground">Carregando configurações...</p>
      </main>
    );
  }

  const stageState = getStageState();

  const SPECIALS = [
    {
      id: "champion",
      label: "Campeão",
    },

    {
      id: "runner_up",
      label: "2º colocado",
    },

    {
      id: "third_place",
      label: "3º colocado",
    },

    {
      id: "golden_boot",
      label: "Chuteira de Ouro",
    },

    {
      id: "golden_ball",
      label: "Bola de Ouro",
    },

    {
      id: "golden_glove",
      label: "Luva de Ouro",
    },

    // {
    //   id: "best_young_player",
    //   label: "Melhor jogador jovem",
    // },

    // {
    //   id: "surprise_team",
    //   label: "Seleção surpresa",
    // },
  ];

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

  async function saveAllResults() {
    try {
      const matchInputs = document.querySelectorAll<HTMLInputElement>("[data-match-result-input]");

      const matchMap = new Map<string, { home?: number; away?: number; winnerKey?: string | null }>();

      matchInputs.forEach((input) => {
        const matchId = input.dataset.matchId;
        const side = input.dataset.side;

        if (!matchId || !side) return;

        const value = Number(input.value);

        if (!matchMap.has(matchId)) {
          matchMap.set(matchId, {});
        }

        const current = matchMap.get(matchId)!;

        if (side === "home") current.home = value;
        if (side === "away") current.away = value;
      });

      document.querySelectorAll<HTMLSelectElement>("[data-match-winner-input]").forEach((select) => {
        const matchId = select.dataset.matchId;
        if (!matchId) return;
        if (!matchMap.has(matchId)) matchMap.set(matchId, {});
        matchMap.get(matchId)!.winnerKey = select.value || null;
      });

      for (const [matchId, score] of matchMap.entries()) {
        if (
          score.home === undefined ||
          score.away === undefined ||
          Number.isNaN(score.home) ||
          Number.isNaN(score.away)
        ) {
          continue;
        }

        await saveMatchResult(matchId, score.home, score.away, {
          winnerKey: score.winnerKey ?? null,
        });
      }

      const specialInputs = document.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
        "[data-special-result-input]",
      );

      for (const input of specialInputs) {
        const category = input.dataset.category;

        if (!category || !input.value) continue;

        await saveSpecialResult(category, input.value);
      }

      await loadAdminData();

      alert("Tudo salvo com sucesso");
    } catch (error) {
      console.error(error);
      alert("Erro ao salvar tudo. Veja o console.");
    }
  }

  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-8">
      <div>
        <h2 className="font-display text-4xl">Painel Admin</h2>

        <p className="text-sm text-muted-foreground">Controle do bolão</p>
      </div>

      {/* fases */}

      <section className="rounded-xl border bg-card p-5">
        <h3 className="font-display text-2xl">Fases</h3>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {STAGES.map((stage) => {
            const open = stageState.open[stage.id] ?? false;

            return (
              <label
                key={stage.id}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <span>{stage.label}</span>

                <button
                  type="button"
                  onClick={() =>
                    setStageOpen(stage.id, !open).catch((error) => {
                      console.error(error);
                      alert("Erro ao salvar fase. Verifique se a tabela bolao_settings existe no Supabase.");
                    })
                  }
                  className={`relative inline-flex h-6 w-11 rounded-full 
                    ${open ? "bg-primary" : "bg-muted"}
                  `}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full bg-white transition
                      ${open ? "translate-x-6" : "translate-x-1"}
                    `}
                  />
                </button>
              </label>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border bg-card p-5">
        <h3 className="font-display text-2xl">Mata-mata (preview)</h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Enquanto desligado, só o admin e <b>gui@gui.com</b> veem apostas e chaveamento do
          mata-mata — mesmo com a fase aberta acima. Ative quando for liberar para todos.
        </p>

        <label className="mt-4 flex items-center justify-between rounded-lg border p-4">
          <div>
            <span className="font-medium">Mata-mata visível para todos</span>
            <p className="text-sm text-muted-foreground">
              {stageState.knockoutPublic
                ? "Participantes veem o mata-mata conforme as fases abertas."
                : "Modo teste: apenas admin e usuário de preview."}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setKnockoutPublic(!stageState.knockoutPublic).catch((error) => {
                console.error(error);
                alert(
                  "Erro ao salvar. Rode supabase/knockout_preview.sql se a coluna knockout_public ainda não existir.",
                );
              })
            }
            className={`relative inline-flex h-6 w-11 rounded-full ${
              stageState.knockoutPublic ? "bg-primary" : "bg-muted"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 rounded-full bg-white transition ${
                stageState.knockoutPublic ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </label>
      </section>

      <section className="rounded-xl border bg-card p-5">
        <h3 className="font-display text-2xl">Apostas especiais</h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Controle global das apostas especiais (campeão, artilheiro, etc.).
        </p>

        <div className="mt-4 space-y-4">
          <label className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <span className="font-medium">Apostas especiais ativas</span>
              <p className="text-sm text-muted-foreground">
                Quando desligado, a seção some da página de apostas.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setSpecialsEnabled(!stageState.specials.enabled).catch((error) => {
                  console.error(error);
                  alert("Erro ao salvar apostas especiais.");
                })
              }
              className={`relative inline-flex h-6 w-11 rounded-full ${
                stageState.specials.enabled ? "bg-primary" : "bg-muted"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white transition ${
                  stageState.specials.enabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </label>

          <label className="block rounded-lg border p-4">
            <span className="font-medium">Prazo final (horário de Brasília)</span>
            <p className="mt-1 text-sm text-muted-foreground">
              Após esse horário ninguém poderá criar ou alterar palpites especiais (padrão: início
              da Copa).
            </p>
            <input
              type="datetime-local"
              value={specialsDeadlineToDatetimeLocal(stageState.specials.deadlineBR)}
              onChange={(e) =>
                setSpecialsDeadline(datetimeLocalToSpecialsDeadline(e.target.value)).catch(
                  (error) => {
                    console.error(error);
                    alert("Erro ao salvar prazo das apostas especiais.");
                  },
                )
              }
              className="mt-3 w-full max-w-xs rounded-md border border-border bg-input/40 px-3 py-2"
            />
          </label>
        </div>
      </section>

      {/* export csv */}

      <section className="rounded-xl border bg-card p-5">
        <div className="flex justify-between">
          <div>
            <h3 className="font-display text-2xl">Apostas</h3>

            <p className="text-sm text-muted-foreground">
              {loading
                ? "Carregando"
                : `${bets.length}
                apostas`}
            </p>
          </div>

          <button
            onClick={() => downloadCSV(`apostas.csv`, betsToCSV(bets, users))}
            className="rounded-lg bg-primary px-4 py-2 text-white"
          >
            CSV
          </button>
        </div>
      </section>

      {/* resultados */}

      <section className="rounded-xl border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-2xl ">Resultados Oficiais</h3>

          <button
            type="button"
            onClick={handleSyncScores}
            disabled={syncingScores}
            className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted disabled:opacity-60"
          >
            {syncingScores ? "Sincronizando…" : "Sync placares"}
          </button>
        </div>

        {lastSyncMessage && (
          <p className="mt-2 text-sm text-muted-foreground">{lastSyncMessage}</p>
        )}

        <div className="mt-5 space-y-4">
          {MATCHES.map((match) => {
            const existing = results.find((r) => r.match_id === match.id);
            const resolvedMatch = knockoutLabels.resolved.get(match.id);

            const homeKey = match.home ?? resolvedMatch?.homeResolved.teamKey ?? null;
            const awayKey = match.away ?? resolvedMatch?.awayResolved.teamKey ?? null;
            const home = homeKey ? TEAMS[homeKey] : undefined;
            const away = awayKey ? TEAMS[awayKey] : undefined;
            const matchupLabel =
              home && away
                ? `${home.name} x ${away.name}`
                : (knockoutLabels.labels.get(match.id) ?? match.id);

            return (
              <div
                key={match.id}
                className="flex items-center justify-between rounded-xl border p-4"
              >
                <div>
                  <div className="font-medium">{matchupLabel}</div>

                  <div className="text-xs text-muted-foreground">{match.id}</div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2">
                  <input
                    data-match-result-input
                    data-match-id={match.id}
                    data-side="home"
                    id={`h-${match.id}`}
                    defaultValue={existing?.home_score ?? ""}
                    type="number"
                    className="w-14 rounded border p-2"
                  />
                  ×
                  <input
                    data-match-result-input
                    data-match-id={match.id}
                    data-side="away"
                    id={`a-${match.id}`}
                    defaultValue={existing?.away_score ?? ""}
                    type="number"
                    className="w-14 rounded border p-2"
                  />
                  {match.stage !== "group" && homeKey && awayKey ? (
                    <select
                      data-match-winner-input
                      data-match-id={match.id}
                      id={`w-${match.id}`}
                      defaultValue={existing?.winner_key ?? ""}
                      className="max-w-40 rounded border p-2 text-sm"
                      title="Vencedor após prorrogação ou pênaltis"
                    >
                      <option value="">Vencedor (se empate)</option>
                      <option value={homeKey}>{home?.name ?? homeKey}</option>
                      <option value={awayKey}>{away?.name ?? awayKey}</option>
                    </select>
                  ) : null}
                  <button
                    onClick={async () => {
                      const homeInput = document.getElementById(
                        `h-${match.id}`,
                      ) as HTMLInputElement;

                      const awayInput = document.getElementById(
                        `a-${match.id}`,
                      ) as HTMLInputElement;

                      const winnerInput = document.getElementById(
                        `w-${match.id}`,
                      ) as HTMLSelectElement | null;

                      const h = Number(homeInput.value);

                      const a = Number(awayInput.value);

                      await saveMatchResult(match.id, h, a, {
                        winnerKey: winnerInput?.value || null,
                      });

                      const updated = await getMatchResults();

                      setResults(updated);

                      alert("Salvo");
                    }}
                    className="rounded bg-primary px-3 py-2 text-white"
                  >
                    Salvar
                  </button>
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={saveAllResults}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            Salvar tudo
          </button>
        </div>
      </section>

      <section className="rounded-xl border bg-card p-5">
        <h3 className="font-display text-2xl">Resultados especiais</h3>

        <div className="mt-5 space-y-4">
          {SPECIALS.map((item) => {
            const current = specialResults.find((s) => s.category === item.id);

            return (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-xl border p-4"
              >
                <div>
                  <b>{item.label}</b>
                </div>

                <div className="flex gap-2">
                  {TEAM_SPECIALS.includes(item.id) ? (
                    <select
                      data-special-result-input
                      data-category={item.id}
                      id={`special-${item.id}`}
                      defaultValue={current?.result ?? ""}
                      className="rounded border border-border bg-input/40 px-3 py-2 text-foreground outline-none focus:border-primary"
                    >
                      <option value="" className="bg-background text-foreground">
                        Escolha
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
                  ) : PLAYER_SPECIALS.includes(item.id as PlayerSpecialCategory) ? (
                    <select
                      data-special-result-input
                      data-category={item.id}
                      id={`special-${item.id}`}
                      defaultValue={current?.result ?? ""}
                      className="rounded border border-border bg-input/40 px-3 py-2 text-foreground outline-none focus:border-primary"
                    >
                      <option value="" className="bg-background text-foreground">
                        Escolha
                      </option>

                      {getPlayersForCategory(item.id as PlayerSpecialCategory)
                        .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
                        .map((player) => (
                          <option
                            key={player.id}
                            value={player.id}
                            className="bg-background text-foreground"
                          >
                            {player.name}
                          </option>
                        ))}
                    </select>
                  ) : (
                    <input
                      data-special-result-input
                      data-category={item.id}
                      id={`special-${item.id}`}
                      defaultValue={current?.result ?? ""}
                      className="rounded border border-border bg-input/40 px-3 py-2 text-foreground outline-none focus:border-primary"
                    />
                  )}

                  <button
                    onClick={async () => {
                      const inputElement = document.getElementById(`special-${item.id}`);

                      if (
                        !(inputElement instanceof HTMLInputElement) &&
                        !(inputElement instanceof HTMLSelectElement)
                      ) {
                        return;
                      }

                      await saveSpecialResult(item.id, inputElement.value);

                      const updated = await getSpecialResults();

                      setSpecialResults(updated);

                      alert("Salvo");
                    }}
                    className="rounded bg-primary px-3 py-2 text-white"
                  >
                    Salvar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* usuários */}

      <section className="rounded-xl border bg-card p-5">
        <h3 className="font-display text-2xl mb-4">Usuários</h3>

        <p>
          {users.length}
          registrados
        </p>
      </section>
    </main>
  );
}
