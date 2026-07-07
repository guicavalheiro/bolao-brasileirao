import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Home } from "lucide-react";
import { PreviousDayHighlightsBanner } from "@/components/analytics/DayConsensus";
import { FeatureSpotlight } from "@/components/home/FeatureSpotlight";
import { ProfileSpotlight } from "@/components/home/ProfileSpotlight";
import { R32BettingNotice } from "@/components/home/R32BettingNotice";
import { SupportPixCard } from "@/components/home/SupportPixCard";
import { TodayMatchesCard } from "@/components/home/TodayMatchesCard";
import { UserDaySummaryCard } from "@/components/home/UserDaySummaryCard";
import { WorldCupCountdown } from "@/components/WorldCupCountdown";
import { useSession } from "@/hooks/use-session";
import { getUserDaySummary, type UserDaySummary } from "@/lib/analytics";
import { WORLD_CUP_START_BR } from "@/lib/data/matches";
import { getUserBets, getMatchResults, subscribe, type Bet, type MatchResult } from "@/lib/store";

export const Route = createFileRoute("/_auth/home")({
  head: () => ({
    meta: [
      { title: "Início — Bolão da Copa 2026" },
      {
        name: "description",
        content: "Resumo do seu dia, destaques e jogos de hoje no bolão da Copa 2026.",
      },
    ],
  }),
  component: HomePage,
});

function getGreeting(now = Date.now()): string {
  const hour = Number(
    new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      hour12: false,
      timeZone: "America/Sao_Paulo",
    }).format(new Date(now)),
  );

  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
}

const todayLabelFmt = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "America/Sao_Paulo",
});

function HomePage() {
  const { user } = useSession();
  const [now, setNow] = useState(Date.now());
  const [userSummary, setUserSummary] = useState<UserDaySummary | null>(null);
  const [userBets, setUserBets] = useState<Record<string, Bet>>({});
  const [matchResults, setMatchResults] = useState<Record<string, MatchResult>>({});

  const worldCupStarted = now >= new Date(WORLD_CUP_START_BR).getTime();

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!user) return;

    const refresh = () => {
      getUserDaySummary(user.id)
        .then(setUserSummary)
        .catch((error) => console.error("Erro ao carregar resumo:", error));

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

  if (!user) return null;

  return (
    <main className="relative min-h-[calc(100vh-57px)] overflow-hidden pb-16">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.72 0.19 145 / 0.35), transparent), radial-gradient(ellipse 60% 50% at 10% 30%, oklch(0.55 0.18 250 / 0.2), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-8">
        <header className="mb-8">
          <p className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary">
            <Home className="h-3.5 w-3.5" />
            Início
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl leading-tight md:text-5xl">
                {getGreeting(now)}, <span className="text-primary">{user.name.split(" ")[0]}</span>
              </h1>
              <p className="mt-2 capitalize text-sm text-muted-foreground">
                {todayLabelFmt.format(new Date(now))}
              </p>
            </div>

            {!worldCupStarted && <WorldCupCountdown variant="compact" />}
          </div>
        </header>

        <div className="space-y-6">
          <R32BettingNotice now={now} matchResults={matchResults} />

          <SupportPixCard />

          <FeatureSpotlight />

          <ProfileSpotlight userName={user.name} />

          {userSummary && <UserDaySummaryCard summary={userSummary} />}

          <PreviousDayHighlightsBanner />

          <TodayMatchesCard now={now} userBets={userBets} matchResults={matchResults} />
        </div>
      </div>
    </main>
  );
}
