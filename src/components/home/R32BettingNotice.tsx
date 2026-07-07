import { Link } from "@tanstack/react-router";
import { Swords } from "lucide-react";
import { useMemo } from "react";
import { useBolaoSettings } from "@/hooks/use-bolao-settings";
import { useSession } from "@/hooks/use-session";
import { toResultsMap } from "@/lib/data/match-display";
import { KNOCKOUT_BRACKET_DEFS } from "@/lib/data/knockout-bracket";
import { buildPlayableKnockoutMatches, resolveBracket } from "@/lib/data/knockout-resolve";
import { canEditMatchBet, MATCHES } from "@/lib/data/matches";
import { isStageVisibleToUser, type MatchResult } from "@/lib/store";

const KNOCKOUT_SHELLS = MATCHES.filter((m) => m.stage !== "group");

export function R32BettingNotice({
  now,
  matchResults,
}: {
  now: number;
  matchResults: Record<string, MatchResult>;
}) {
  const { user } = useSession();
  const { ready: settingsReady, version: settingsVersion } = useBolaoSettings();

  const openR32Count = useMemo(() => {
    void settingsVersion;

    if (!user || !settingsReady || !isStageVisibleToUser(user, "r32")) return 0;

    const resultsMap = toResultsMap(matchResults);
    const resolved = resolveBracket(KNOCKOUT_BRACKET_DEFS, KNOCKOUT_SHELLS, resultsMap);
    const playable = buildPlayableKnockoutMatches(resolved, KNOCKOUT_SHELLS);

    return playable.filter((m) => m.stage === "r32" && canEditMatchBet(m, now)).length;
  }, [user, settingsReady, settingsVersion, matchResults, now]);

  if (openR32Count === 0) return null;

  return (
    <section className="rounded-2xl border border-primary/35 bg-primary/8 p-5 md:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Swords className="h-5 w-5" />
          </div>

          <div className="min-w-0 space-y-1">
            <h2 className="font-display text-xl leading-tight md:text-2xl">
              16-avos de final abertos para palpite
            </h2>
            <p className="text-sm text-muted-foreground">
              {openR32Count === 1
                ? "1 jogo ainda disponível"
                : `${openR32Count} jogos disponíveis`}{" "}
              — palpite o placar exato até o apito inicial de cada partida.
            </p>
          </div>
        </div>

        <Link
          to="/apostas"
          className="shrink-0 rounded-lg px-4 py-2.5 text-center text-sm font-medium text-primary-foreground"
          style={{ background: "var(--gradient-fifa)" }}
        >
          Apostar nos 16-avos
        </Link>
      </div>
    </section>
  );
}
