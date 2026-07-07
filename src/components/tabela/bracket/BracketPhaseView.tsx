import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, MapPin, Trophy } from "lucide-react";
import { Flag } from "@/components/Flag";
import {
  getMatchDateKey,
  getMatchFullDayLabel,
  getMatchTimeLabel,
} from "@/lib/data/calendar";
import type { ResolvedBracketMatch } from "@/lib/data/knockout-bracket";
import { TEAMS, getMatchStatus } from "@/lib/data/matches";

type PhaseId = "r32" | "r16" | "qf" | "sf" | "final";

const PHASES: { id: PhaseId; label: string; title: string }[] = [
  { id: "r32", label: "1/16", title: "16-avos de final" },
  { id: "r16", label: "1/8", title: "Oitavas de final" },
  { id: "qf", label: "1/4", title: "Quartas de final" },
  { id: "sf", label: "Semi", title: "Semifinais" },
  { id: "final", label: "Final", title: "Final e 3º lugar" },
];

/** Par de jogos da fase atual que alimenta um jogo da próxima fase. */
const FEED_GROUPS: Record<Exclude<PhaseId, "final">, Array<{ sources: [string, string]; target: string }>> = {
  r32: [
    { sources: ["R32-02", "R32-04"], target: "R16-01" },
    { sources: ["R32-01", "R32-03"], target: "R16-02" },
    { sources: ["R32-07", "R32-08"], target: "R16-03" },
    { sources: ["R32-05", "R32-06"], target: "R16-04" },
    { sources: ["R32-09", "R32-10"], target: "R16-05" },
    { sources: ["R32-11", "R32-12"], target: "R16-06" },
    { sources: ["R32-14", "R32-15"], target: "R16-07" },
    { sources: ["R32-13", "R32-16"], target: "R16-08" },
  ],
  r16: [
    { sources: ["R16-01", "R16-02"], target: "QF-01" },
    { sources: ["R16-03", "R16-04"], target: "QF-02" },
    { sources: ["R16-05", "R16-06"], target: "QF-03" },
    { sources: ["R16-07", "R16-08"], target: "QF-04" },
  ],
  qf: [
    { sources: ["QF-01", "QF-02"], target: "SF-01" },
    { sources: ["QF-03", "QF-04"], target: "SF-02" },
  ],
  sf: [{ sources: ["SF-01", "SF-02"], target: "FINAL-01" }],
};

function toShell(m: ResolvedBracketMatch) {
  return {
    id: m.id,
    stage: m.stage,
    matchday: m.matchday,
    home: m.homeResolved.teamKey ?? "",
    away: m.awayResolved.teamKey ?? "",
    venue: m.venue,
    dateBR: m.dateBR,
  };
}

function TeamRow({
  participant,
  isWinner,
  isLoser,
  compact,
}: {
  participant: ResolvedBracketMatch["homeResolved"];
  isWinner: boolean;
  isLoser: boolean;
  compact?: boolean;
}) {
  const team = participant.teamKey ? TEAMS[participant.teamKey] : null;

  return (
    <div
      className={`flex items-center gap-2 ${isWinner ? "font-semibold" : ""} ${
        isLoser ? "opacity-45" : ""
      }`}
    >
      {team ? (
        <Flag
          code={team.code}
          className={`shrink-0 ${compact ? "h-4 w-6" : "h-5 w-7"} ${
            isWinner ? "ring-1 ring-primary/40 rounded-sm" : ""
          }`}
        />
      ) : (
        <span
          className={`shrink-0 text-center text-muted-foreground ${
            compact ? "w-6 text-[10px]" : "w-7 text-xs"
          }`}
        >
          ?
        </span>
      )}
      <span
        className={`min-w-0 truncate ${compact ? "text-xs" : "text-sm"} ${
          !team ? "text-muted-foreground" : "text-foreground"
        }`}
      >
        {team ? team.name : participant.label}
      </span>
    </div>
  );
}

function PhaseMatchCard({
  match,
  now,
  highlight,
  preview = false,
  compact = false,
}: {
  match: ResolvedBracketMatch;
  now: number;
  highlight?: "final" | "third";
  preview?: boolean;
  compact?: boolean;
}) {
  const shell = toShell(match);
  const status = getMatchStatus(shell, now, match.status);
  const hasScore = match.homeScore !== undefined && match.awayScore !== undefined;
  const homeWins = hasScore && match.winnerKey === match.homeResolved.teamKey;
  const awayWins = hasScore && match.winnerKey === match.awayResolved.teamKey;
  const dateKey = getMatchDateKey(shell);
  const dayLabel = getMatchFullDayLabel(dateKey);
  const timeLabel = getMatchTimeLabel(shell);

  const statusBadge =
    status === "live"
      ? match.liveMinute
        ? `Ao vivo · ${match.liveMinute}'`
        : "Ao vivo"
      : status === "finished"
        ? "Encerrado"
        : "Em breve";

  return (
    <article
      className={`overflow-hidden rounded-xl border backdrop-blur-sm transition ${
        preview
          ? "border-border/50 bg-muted/20 opacity-90"
          : "border-border/70 bg-card/70"
      } ${highlight === "final" ? "border-primary/40" : ""} ${
        status === "live" && !preview ? "border-red-400/45" : ""
      }`}
    >
      {highlight && !compact && (
        <div className="flex items-center gap-2 border-b border-border/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
          {highlight === "final" ? (
            <>
              <Trophy className="h-3.5 w-3.5 text-primary" />
              Final
            </>
          ) : (
            "Disputa de 3º lugar"
          )}
        </div>
      )}

      <div className={compact ? "p-2.5" : "p-3"}>
        <div className="flex gap-2">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <TeamRow
              participant={match.homeResolved}
              isWinner={homeWins}
              isLoser={awayWins}
              compact={compact}
            />
            <TeamRow
              participant={match.awayResolved}
              isWinner={awayWins}
              isLoser={homeWins}
              compact={compact}
            />
          </div>

          <div className="flex shrink-0 flex-col items-end justify-center gap-0.5 text-right">
            {hasScore && (
              <span
                className={`font-display leading-none tabular-nums ${
                  compact ? "text-lg" : "text-xl"
                }`}
              >
                {match.homeScore}
                <span className="mx-0.5 text-sm text-muted-foreground">-</span>
                {match.awayScore}
              </span>
            )}
            <span
              className={`text-[10px] ${
                status === "live" ? "font-semibold text-red-400" : "text-muted-foreground"
              }`}
            >
              {timeLabel}
            </span>
          </div>
        </div>

        {!compact && (
          <MatchMeta match={match} statusBadge={statusBadge} dayLabel={dayLabel} />
        )}
        {compact && !preview && (
          <MatchMeta match={match} statusBadge={statusBadge} dayLabel={dayLabel} minimal />
        )}
      </div>
    </article>
  );
}

function MatchMeta({
  match,
  dayLabel,
  statusBadge,
  minimal,
}: {
  match: ResolvedBracketMatch;
  statusBadge: string;
  dayLabel: string;
  minimal?: boolean;
}) {
  return (
    <div
      className={`space-y-0.5 border-t border-border/40 text-muted-foreground ${
        minimal ? "mt-2 pt-1.5 text-[10px] leading-snug" : "mt-2.5 space-y-1 pt-2 text-[11px]"
      }`}
    >
      <div className="flex items-center gap-1.5">
        <CalendarDays className="h-3 w-3 shrink-0" />
        <span className="capitalize">{dayLabel}</span>
        <span className="text-border">·</span>
        <span>{statusBadge}</span>
      </div>
      <div className="flex items-start gap-1.5">
        <MapPin className="mt-0.5 h-3 w-3 shrink-0" />
        <span className={minimal ? "truncate" : "line-clamp-2"}>{match.venue}</span>
      </div>
    </div>
  );
}

/** Conector em forma de } entre dois jogos e o próximo. */
function BracketConnector() {
  return (
    <div className="relative w-7 shrink-0 self-stretch sm:w-9" aria-hidden>
      <div className="absolute left-0 top-[22%] h-px w-[45%] bg-border/70" />
      <div className="absolute bottom-[22%] left-0 h-px w-[45%] bg-border/70" />
      <div className="absolute left-[45%] top-[22%] bottom-[22%] w-px bg-border/70" />
      <div className="absolute left-[45%] top-1/2 h-px w-[55%] -translate-y-1/2 bg-border/70" />
    </div>
  );
}

function BracketFeedRow({
  sourceA,
  sourceB,
  target,
  now,
}: {
  sourceA: ResolvedBracketMatch;
  sourceB: ResolvedBracketMatch;
  target: ResolvedBracketMatch;
  now: number;
}) {
  return (
    <div className="flex min-h-[7.5rem] items-stretch gap-0">
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
        <PhaseMatchCard match={sourceA} now={now} compact />
        <PhaseMatchCard match={sourceB} now={now} compact />
      </div>

      <BracketConnector />

      <div className="flex w-[38%] min-w-[7.5rem] max-w-[11rem] items-center sm:w-[42%] sm:max-w-[13rem]">
        <div className="w-full">
          <PhaseMatchCard match={target} now={now} preview compact />
        </div>
      </div>
    </div>
  );
}

function BracketPhaseColumns({
  phase,
  matchMap,
  now,
}: {
  phase: Exclude<PhaseId, "final">;
  matchMap: Map<string, ResolvedBracketMatch>;
  now: number;
}) {
  const nextPhase = PHASES[PHASES.findIndex((p) => p.id === phase) + 1]!;

  return (
    <div className="space-y-1">
      <div className="mb-3 grid grid-cols-[1fr_28px_38%] items-end gap-0 sm:grid-cols-[1fr_36px_42%]">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {PHASES.find((p) => p.id === phase)!.label}
        </p>
        <span />
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/70">
          {nextPhase.label}
        </p>
      </div>

      <div className="space-y-5">
        {FEED_GROUPS[phase].map((group) => {
          const a = matchMap.get(group.sources[0]);
          const b = matchMap.get(group.sources[1]);
          const target = matchMap.get(group.target);
          if (!a || !b || !target) return null;

          return (
            <BracketFeedRow
              key={group.target}
              sourceA={a}
              sourceB={b}
              target={target}
              now={now}
            />
          );
        })}
      </div>
    </div>
  );
}

export function BracketPhaseView({
  matches,
  now,
}: {
  matches: ResolvedBracketMatch[];
  now: number;
}) {
  const [phase, setPhase] = useState<PhaseId>("r32");
  const [slideDir, setSlideDir] = useState<"forward" | "back">("forward");

  const matchMap = useMemo(() => new Map(matches.map((m) => [m.id, m])), [matches]);

  const phaseIndex = PHASES.findIndex((p) => p.id === phase);
  const currentPhase = PHASES[phaseIndex]!;

  function goToPhase(next: PhaseId) {
    const nextIndex = PHASES.findIndex((p) => p.id === next);
    setSlideDir(nextIndex > phaseIndex ? "forward" : "back");
    setPhase(next);
  }

  function goNext() {
    if (phaseIndex < PHASES.length - 1) goToPhase(PHASES[phaseIndex + 1]!.id);
  }

  function goPrev() {
    if (phaseIndex > 0) goToPhase(PHASES[phaseIndex - 1]!.id);
  }

  const finalMatches = useMemo(
    () =>
      ["FINAL-01", "THIRD-01"]
        .map((id) => matchMap.get(id))
        .filter((m): m is ResolvedBracketMatch => Boolean(m)),
    [matchMap],
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={goPrev}
          disabled={phaseIndex === 0}
          className="shrink-0 rounded-lg border border-border/60 p-2 text-muted-foreground transition hover:bg-muted disabled:opacity-30"
          aria-label="Fase anterior"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex flex-1 gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {PHASES.map((p) => {
            const active = p.id === phase;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => goToPhase(p.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-foreground text-background shadow-sm"
                    : "bg-card/60 text-muted-foreground hover:bg-card hover:text-foreground"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={phaseIndex === PHASES.length - 1}
          className="shrink-0 rounded-lg border border-border/60 p-2 text-muted-foreground transition hover:bg-muted disabled:opacity-30"
          aria-label="Próxima fase"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <p className="text-sm font-medium text-foreground">{currentPhase.title}</p>

      <div
        key={phase}
        className={
          slideDir === "forward"
            ? "animate-in fade-in slide-in-from-right-5 duration-300"
            : "animate-in fade-in slide-in-from-left-5 duration-300"
        }
      >
        {phase === "final" ? (
          <div className="space-y-4">
            {finalMatches.map((match) => (
              <PhaseMatchCard
                key={match.id}
                match={match}
                now={now}
                highlight={match.stage === "final" ? "final" : "third"}
              />
            ))}
          </div>
        ) : (
          <BracketPhaseColumns phase={phase} matchMap={matchMap} now={now} />
        )}
      </div>

      {phaseIndex < PHASES.length - 1 && (
        <button
          type="button"
          onClick={goNext}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-border/60 bg-card/50 py-3 text-sm font-medium text-muted-foreground transition hover:border-primary/40 hover:bg-primary/5 hover:text-foreground"
        >
          Ir para {PHASES[phaseIndex + 1]!.title}
          <ChevronRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
