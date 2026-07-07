import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { LayoutGrid, Swords } from "lucide-react";
import { GroupStandingsTab } from "@/components/tabela/GroupStandingsTab";
import { KnockoutBracketTab } from "@/components/tabela/KnockoutBracketTab";
import { KNOCKOUT_BRACKET_DEFS } from "@/lib/data/knockout-bracket";
import { resolveBracket } from "@/lib/data/knockout-resolve";
import { MATCHES } from "@/lib/data/matches";
import {
  computeAllGroupStandings,
  computeThirdPlaceRace,
  countFinishedGroupMatches,
} from "@/lib/data/standings";
import { canUserAccessKnockout, getMatchResults, subscribe, type MatchResult } from "@/lib/store";
import { useSession } from "@/hooks/use-session";

export const Route = createFileRoute("/_auth/tabela")({
  head: () => ({
    meta: [
      { title: "Tabela da Copa — Bolão 2026" },
      {
        name: "description",
        content: "Classificação dos grupos e chaveamento do mata-mata da Copa do Mundo 2026.",
      },
    ],
  }),
  component: TabelaPage,
});

type Tab = "groups" | "knockout";

const KNOCKOUT_SHELLS = MATCHES.filter((m) => m.stage !== "group");

function TabelaPage() {
  const { user } = useSession();
  const [tab, setTab] = useState<Tab>("groups");
  const [now, setNow] = useState(Date.now());
  const [matchResults, setMatchResults] = useState<Record<string, MatchResult>>({});

  useEffect(() => {
    const refresh = () => {
      getMatchResults()
        .then((rows) => {
          setMatchResults(Object.fromEntries(rows.map((r) => [r.match_id, r])));
        })
        .catch((error) => console.error("Erro ao carregar resultados:", error));
    };

    refresh();
    const unsub = subscribe(refresh);
    return unsub;
  }, []);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);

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

  const standings = useMemo(() => computeAllGroupStandings(resultsMap), [resultsMap]);
  const thirdPlaceRace = useMemo(() => computeThirdPlaceRace(standings), [standings]);
  const finishedCount = useMemo(() => countFinishedGroupMatches(resultsMap), [resultsMap]);

  const bracketMatches = useMemo(
    () => resolveBracket(KNOCKOUT_BRACKET_DEFS, KNOCKOUT_SHELLS, resultsMap),
    [resultsMap],
  );

  const canAccessKnockout = canUserAccessKnockout(user);

  useEffect(() => {
    if (!canAccessKnockout && tab === "knockout") {
      setTab("groups");
    }
  }, [canAccessKnockout, tab]);

  return (
    <main className="relative min-h-[calc(100vh-57px)] overflow-hidden pb-16">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.55 0.18 250 / 0.35), transparent), radial-gradient(ellipse 60% 50% at 10% 30%, oklch(0.72 0.19 145 / 0.2), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-8">
        <header className="mb-8">
          <p className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary">
            <LayoutGrid className="h-3.5 w-3.5" />
            Copa do Mundo 2026
          </p>
          <h1 className="font-display text-5xl leading-none md:text-6xl">
            TABELA{" "}
            <span
              style={{
                backgroundImage: "var(--gradient-fifa)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              2026
            </span>
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            Classificação da fase de grupos e chaveamento do mata-mata — atualizado com os
            resultados oficiais.
          </p>
        </header>

        <div className="sticky top-[57px] z-30 -mx-4 mb-6 border-b border-border/60 bg-background/85 px-4 py-3 backdrop-blur-xl">
          <div className="flex gap-2">
            <TabButton
              active={tab === "groups"}
              onClick={() => setTab("groups")}
              icon={<LayoutGrid className="h-4 w-4" />}
              label="Fase de grupos"
            />
            {canAccessKnockout && (
              <TabButton
                active={tab === "knockout"}
                onClick={() => setTab("knockout")}
                icon={<Swords className="h-4 w-4" />}
                label="Mata-mata"
              />
            )}
          </div>
        </div>

        {tab === "groups" || !canAccessKnockout ? (
          <GroupStandingsTab
            standings={standings}
            thirdPlaceRace={thirdPlaceRace}
            finishedCount={finishedCount}
          />
        ) : (
          <KnockoutBracketTab matches={bracketMatches} now={now} />
        )}
      </div>
    </main>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition ${
        active
          ? "border-primary/50 bg-primary/10 shadow-[0_0_20px_-6px_oklch(0.72_0.19_145_/_0.5)]"
          : "border-border/60 bg-card/40 text-muted-foreground hover:border-primary/30"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
