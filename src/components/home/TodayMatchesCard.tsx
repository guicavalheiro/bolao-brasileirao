import { Link } from "@tanstack/react-router";
import { CalendarDays, Clock } from "lucide-react";
import { useMemo } from "react";
import { Flag } from "@/components/Flag";
import {
  getDefaultCalendarDate,
  getMatchDateKey,
  getMatchFullDayLabel,
  getMatchKickoffMs,
  getMatchStatus,
  getMatchTimeLabel,
  getTodayDateKey,
  type MatchStatus,
} from "@/lib/data/calendar";
import { scoreMatchPrediction } from "@/lib/scoring";
import {
  buildResolvedBracketById,
  getMatchSides,
  toResultsMap,
  type MatchSide,
} from "@/lib/data/match-display";
import { MATCHES, type Match } from "@/lib/data/matches";
import type { Bet, MatchResult } from "@/lib/store";

const STATUS_STYLES: Record<MatchStatus, string> = {
  upcoming: "bg-muted text-muted-foreground",
  live: "bg-destructive/15 text-destructive",
  finished: "bg-primary/15 text-primary",
};

const STATUS_LABEL: Record<MatchStatus, string> = {
  upcoming: "Em breve",
  live: "Ao vivo",
  finished: "Encerrado",
};

export function TodayMatchesCard({
  now,
  userBets,
  matchResults,
}: {
  now: number;
  userBets: Record<string, Bet>;
  matchResults: Record<string, MatchResult>;
}) {
  const todayKey = getTodayDateKey(now);
  const focusKey = getDefaultCalendarDate(now);
  const isToday = focusKey === todayKey;

  const resolvedById = useMemo(
    () => buildResolvedBracketById(toResultsMap(matchResults)),
    [matchResults],
  );

  const matches = useMemo(
    () => MATCHES.filter((m) => getMatchDateKey(m) === focusKey),
    [focusKey],
  );

  const dayScore = useMemo(() => {
    let points = 0;
    let finishedCount = 0;
    let exactHits = 0;
    let correctHits = 0;

    for (const match of matches) {
      const result = matchResults[match.id];
      if (!result || getMatchStatus(match, now, result.status) !== "finished") continue;

      finishedCount++;
      const bet = userBets[match.id];
      if (!bet) continue;

      const scored = scoreMatchPrediction(
        bet.homeScore,
        bet.awayScore,
        result.home_score,
        result.away_score,
        match.stage,
      );

      points += scored.points;
      if (scored.exact) exactHits++;
      else if (scored.correct) correctHits++;
    }

    return { points, finishedCount, exactHits, correctHits };
  }, [matches, userBets, matchResults, now]);

  if (matches.length === 0) return null;

  const betCount = matches.filter((m) => userBets[m.id]).length;
  const pendingCount = matches.length - betCount;
  const showDayScore = isToday && matches.length > 0;

  return (
    <section className="rounded-2xl border border-border/70 bg-card/60 p-5 backdrop-blur-sm md:p-6">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary">
            <CalendarDays className="h-3.5 w-3.5" />
            {isToday ? "Jogos de hoje" : "Próximos jogos"}
          </p>
          <h2 className="mt-1 font-display text-2xl capitalize">{getMatchFullDayLabel(focusKey)}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {matches.length} {matches.length === 1 ? "partida" : "partidas"} · horário de Brasília
          </p>
        </div>

        <div className="shrink-0 text-right text-sm">
          {showDayScore && (
            <div className="mb-3">
              <div
                className="font-display text-3xl leading-none"
                style={{
                  backgroundImage: "var(--gradient-fifa)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                +{dayScore.points}
              </div>
              <p className="text-xs text-muted-foreground">pontos</p>
              {dayScore.finishedCount > 0 ? (
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {dayScore.finishedCount} de {matches.length} encerrados
                  {dayScore.points > 0 && (
                    <>
                      {" · "}
                      {dayScore.exactHits > 0 && `${dayScore.exactHits} exato${dayScore.exactHits > 1 ? "s" : ""}`}
                      {dayScore.exactHits > 0 && dayScore.correctHits > 0 && ", "}
                      {dayScore.correctHits > 0 &&
                        `${dayScore.correctHits} resultado${dayScore.correctHits > 1 ? "s" : ""}`}
                    </>
                  )}
                </p>
              ) : (
                <p className="mt-0.5 text-[11px] text-muted-foreground">aguardando resultados</p>
              )}
            </div>
          )}

          {pendingCount > 0 ? (
            <p className="font-medium text-yellow-200">
              {pendingCount} {pendingCount === 1 ? "palpite pendente" : "palpites pendentes"}
            </p>
          ) : (
            <p className="text-primary">Todos os palpites feitos</p>
          )}
          <p className="text-xs text-muted-foreground">
            {betCount} de {matches.length} apostados
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {matches.slice(0, 4).map((match) => (
          <MatchRow
            key={match.id}
            match={match}
            sides={getMatchSides(match, resolvedById)}
            now={now}
            bet={userBets[match.id]}
            result={matchResults[match.id]}
          />
        ))}
        {matches.length > 4 && (
          <p className="pt-1 text-center text-xs text-muted-foreground">
            +{matches.length - 4} {matches.length - 4 === 1 ? "jogo" : "jogos"}
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <Link
          to="/apostas"
          className="rounded-lg px-4 py-2 text-sm font-medium text-primary-foreground"
          style={{ background: "var(--gradient-fifa)" }}
        >
          Apostar agora
        </Link>
        <Link
          to="/calendario"
          className="rounded-lg border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-muted"
        >
          Ver calendário
        </Link>
      </div>
    </section>
  );
}

function MatchSideBadge({ side }: { side: MatchSide }) {
  return (
    <span className="flex min-w-0 items-center gap-1.5" title={side.name}>
      {side.code ? (
        <Flag code={side.code} className="h-5 w-7 shrink-0" />
      ) : (
        <span className="flex h-5 w-7 shrink-0 items-center justify-center text-xs text-muted-foreground">
          ?
        </span>
      )}
      <span className={side.code ? "" : "truncate text-xs text-muted-foreground"}>
        {side.code ? side.abbr : side.name}
      </span>
    </span>
  );
}

function MatchRow({
  match,
  sides,
  now,
  bet,
  result,
}: {
  match: Match;
  sides: { home: MatchSide; away: MatchSide };
  now: number;
  bet?: Bet;
  result?: MatchResult;
}) {
  const status = getMatchStatus(match, now, result?.status);
  const kickoff = getMatchKickoffMs(match);

  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 rounded-xl border border-border/60 bg-background/40 px-3 py-2.5">
      <span className="flex items-center gap-1.5 whitespace-nowrap text-xs text-muted-foreground">
        <Clock className="h-3 w-3 shrink-0" />
        {kickoff > now ? getMatchTimeLabel(match) : STATUS_LABEL[status]}
      </span>

      <div className="flex min-w-0 items-center justify-center gap-2 text-sm font-semibold tracking-wide">
        <MatchSideBadge side={sides.home} />
        <span className="shrink-0 font-normal text-muted-foreground">×</span>
        <span className="flex min-w-0 flex-row-reverse items-center gap-1.5">
          <MatchSideBadge side={sides.away} />
        </span>
      </div>

      <span
        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${STATUS_STYLES[status]}`}
      >
        {result ? `${result.home_score}–${result.away_score}` : bet ? `${bet.homeScore}–${bet.awayScore}` : "—"}
      </span>
    </div>
  );
}
