import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  Search,
  Sparkles,
  Trophy,
} from "lucide-react";
import { Flag } from "@/components/Flag";
import { getMatchResults, subscribe, type MatchResult } from "@/lib/store";
import { MATCHES, type Group, type Match } from "@/lib/data/matches";
import {
  buildResolvedBracketById,
  getMatchSides,
  getMatchStageLabel,
  isResolvedBrazilMatch,
  matchIncludesTeamQuery,
  toResultsMap,
  type MatchSide,
} from "@/lib/data/match-display";
import {
  filterCalendarMatches,
  getCalendarDates,
  getDefaultCalendarDate,
  getMatchDateKey,
  getWeekdayShortLabel,
  getDateShortLabel,
  getMatchFullDayLabel,
  getMatchGroup,
  getMatchKickoffMs,
  getNextMatch,
  getMatchStatus,
  getMatchTimeLabel,
  GROUP_COLORS,
  groupMatchesByDate,
  isBrazilMatch,
  type MatchStatus,
} from "@/lib/data/calendar";

export const Route = createFileRoute("/_auth/calendario")({
  head: () => ({
    meta: [
      { title: "Calendário — Bolão da Copa 2026" },
      {
        name: "description",
        content: "Calendário completo da fase de grupos da Copa do Mundo FIFA 2026.",
      },
    ],
  }),
  component: CalendarPage,
});

type ViewMode = "day" | "all";

const GROUPS = "ABCDEFGHIJKL".split("") as Group[];

const STATUS_LABEL: Record<MatchStatus, string> = {
  upcoming: "Em breve",
  live: "Ao vivo",
  finished: "Encerrado",
};

function CalendarPage() {
  const [now, setNow] = useState(Date.now());
  const [view, setView] = useState<ViewMode>("day");
  const [selectedDate, setSelectedDate] = useState(() => getDefaultCalendarDate());
  const [matchday, setMatchday] = useState<number | "all">("all");
  const [group, setGroup] = useState<Group | "all">("all");
  const [teamQuery, setTeamQuery] = useState("");
  const [matchResults, setMatchResults] = useState<Record<string, MatchResult>>({});
  const dayStripRef = useRef<HTMLDivElement>(null);

  const dates = useMemo(() => getCalendarDates(), []);

  useEffect(() => {
    const refreshResults = () => {
      getMatchResults()
        .then((rows) => {
          setMatchResults(Object.fromEntries(rows.map((r) => [r.match_id, r])));
        })
        .catch((error) => console.error("Erro ao carregar resultados:", error));
    };

    refreshResults();

    const unsub = subscribe(refreshResults);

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

  useEffect(() => {
    const el = dayStripRef.current?.querySelector(`[data-date="${selectedDate}"]`);
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [selectedDate]);

  const resolvedById = useMemo(
    () => buildResolvedBracketById(toResultsMap(matchResults)),
    [matchResults],
  );

  const filtered = useMemo(
    () =>
      filterCalendarMatches({
        dateKey: view === "day" ? selectedDate : undefined,
        matchday,
        group,
        teamQuery,
        matchIncludesTeamQuery: (match, query) =>
          matchIncludesTeamQuery(match, query, resolvedById),
      }),
    [view, selectedDate, matchday, group, teamQuery, resolvedById],
  );

  const grouped = useMemo(() => groupMatchesByDate(filtered), [filtered]);

  const nextMatch = useMemo(() => getNextMatch(now), [now]);

  const brazilCount = useMemo(() => MATCHES.filter(isBrazilMatch).length, []);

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

  const stats = [
    { label: "Jogos", value: String(MATCHES.length) },
    { label: "Dias", value: String(dates.length) },
    { label: "Grupos", value: "12" },
    { label: "Brasil", value: String(brazilCount) },
  ];

  return (
    <main className="relative min-h-[calc(100vh-57px)] overflow-hidden pb-16">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.72 0.19 145 / 0.35), transparent), radial-gradient(ellipse 60% 50% at 90% 20%, oklch(0.65 0.22 25 / 0.2), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-8">
        <header className="mb-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary">
                <CalendarDays className="h-3.5 w-3.5" />
                Fase de grupos
              </p>
              <h1 className="font-display text-5xl leading-none md:text-6xl">
                CALENDÁRIO{" "}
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
                Todos os jogos da fase de grupos — horários de Brasília. México, EUA e Canadá.
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-border/80 bg-card/60 px-3 py-2 text-center backdrop-blur-sm"
                >
                  <div className="font-display text-2xl leading-none">{s.value}</div>
                  <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {nextMatch && (
            <NextMatchBanner
              match={nextMatch}
              sides={getMatchSides(nextMatch, resolvedById)}
              now={now}
              onGoToDate={setSelectedDate}
            />
          )}
        </header>

        <section className="sticky top-[57px] z-30 -mx-4 mb-6 border-b border-border/60 bg-background/85 px-4 py-4 backdrop-blur-xl">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <ViewToggle view={view} onChange={setView} />
            <div className="mx-1 hidden h-5 w-px bg-border sm:block" />
            <MatchdayFilter value={matchday} onChange={setMatchday} />
            <GroupFilter value={group} onChange={setGroup} />
            <div className="relative ml-auto min-w-[180px] flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={teamQuery}
                onChange={(e) => setTeamQuery(e.target.value)}
                placeholder="Buscar seleção..."
                className="w-full rounded-xl border border-border bg-card/60 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-primary"
              />
            </div>
          </div>

          {view === "day" && (
            <div
              ref={dayStripRef}
              className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {dates.map((dateKey) => {
                const count = MATCHES.filter((m) => getMatchDateKey(m) === dateKey).length;
                const isToday = dateKey === getDefaultCalendarDate(now);
                const active = dateKey === selectedDate;

                return (
                  <button
                    key={dateKey}
                    type="button"
                    data-date={dateKey}
                    onClick={() => setSelectedDate(dateKey)}
                    className={`shrink-0 rounded-xl border px-4 py-2.5 text-left transition ${
                      active
                        ? "border-primary/50 bg-primary/10 shadow-[0_0_20px_-6px_oklch(0.72_0.19_145_/_0.5)]"
                        : "border-border/60 bg-card/40 hover:border-primary/30 hover:bg-card/70"
                    }`}
                  >
                    <div className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                      {isToday ? "Hoje" : getWeekdayShortLabel(dateKey)}
                    </div>
                    <div className="font-display text-lg leading-tight">
                      {getDateShortLabel(dateKey)}
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      {count} {count === 1 ? "jogo" : "jogos"}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card/30 px-6 py-16 text-center">
            <Trophy className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
            <p className="font-medium">Nenhum jogo encontrado</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Tente outro filtro ou limpe a busca.
            </p>
          </div>
        ) : view === "all" ? (
          <div className="space-y-10">
            {[...grouped.entries()].map(([dateKey, matches]) => (
              <DaySection
                key={dateKey}
                dateKey={dateKey}
                matches={matches}
                now={now}
                resolvedById={resolvedById}
                getOfficialResult={getOfficialResult}
              />
            ))}
          </div>
        ) : (
          <DaySection
            dateKey={selectedDate}
            matches={filtered}
            now={now}
            prominent
            resolvedById={resolvedById}
            getOfficialResult={getOfficialResult}
          />
        )}
      </div>
    </main>
  );
}

function NextMatchBanner({
  match,
  sides,
  now,
  onGoToDate,
}: {
  match: Match;
  sides: { home: MatchSide; away: MatchSide };
  now: number;
  onGoToDate: (date: string) => void;
}) {
  const kickoff = getMatchKickoffMs(match);
  const diff = kickoff - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  const countdown =
    days > 0 ? `${days}d ${hours}h` : hours > 0 ? `${hours}h ${minutes}min` : `${minutes}min`;

  const dateKey = getMatchDateKey(match);

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/10 via-card/80 to-card/80 p-4 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15">
          <Sparkles className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-primary">
            Próximo jogo
          </p>
          <div className="flex items-center gap-2 text-sm font-medium">
            {sides.home.code ? (
              <Flag code={sides.home.code} />
            ) : (
              <span className="text-xs text-muted-foreground">?</span>
            )}
            <span>{sides.home.name}</span>
            <span className="text-muted-foreground">×</span>
            {sides.away.code ? (
              <Flag code={sides.away.code} />
            ) : (
              <span className="text-xs text-muted-foreground">?</span>
            )}
            <span>{sides.away.name}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Começa em</p>
          <p className="font-display text-2xl text-primary">{countdown}</p>
        </div>
        <button
          type="button"
          onClick={() => onGoToDate(dateKey)}
          className="rounded-lg border border-border bg-card px-3 py-2 text-sm hover:border-primary/40"
        >
          Ver dia
        </button>
      </div>
    </div>
  );
}

function ViewToggle({ view, onChange }: { view: ViewMode; onChange: (v: ViewMode) => void }) {
  return (
    <div className="flex rounded-xl border border-border bg-card/50 p-1">
      {(
        [
          ["day", "Por dia"],
          ["all", "Todos"],
        ] as const
      ).map(([id, label]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`rounded-lg px-3 py-1.5 text-sm transition ${
            view === id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function MatchdayFilter({
  value,
  onChange,
}: {
  value: number | "all";
  onChange: (v: number | "all") => void;
}) {
  return (
    <select
      value={String(value)}
      onChange={(e) => {
        const v = e.target.value;
        onChange(v === "all" ? "all" : Number(v));
      }}
      className="rounded-xl border border-border bg-card/60 px-3 py-2 text-sm outline-none focus:border-primary"
    >
      <option value="all">Todas rodadas</option>
      <option value="1">Rodada 1</option>
      <option value="2">Rodada 2</option>
      <option value="3">Rodada 3</option>
    </select>
  );
}

function GroupFilter({
  value,
  onChange,
}: {
  value: Group | "all";
  onChange: (v: Group | "all") => void;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as Group | "all")}
      className="rounded-xl border border-border bg-card/60 px-3 py-2 text-sm outline-none focus:border-primary"
    >
      <option value="all">Todos grupos</option>
      {GROUPS.map((g) => (
        <option key={g} value={g}>
          Grupo {g}
        </option>
      ))}
    </select>
  );
}

function DaySection({
  dateKey,
  matches,
  now,
  prominent,
  resolvedById,
  getOfficialResult,
}: {
  dateKey: string;
  matches: Match[];
  now: number;
  prominent?: boolean;
  resolvedById: ReturnType<typeof buildResolvedBracketById>;
  getOfficialResult: (matchId: string) => { homeScore: number; awayScore: number } | undefined;
}) {
  return (
    <section>
      <div className={`mb-4 flex items-center gap-3 ${prominent ? "" : "pt-2"}`}>
        <div
          className="h-8 w-1 rounded-full"
          style={{ background: "var(--gradient-fifa)" }}
        />
        <div>
          <h2 className="font-display text-2xl capitalize leading-none">
            {getMatchFullDayLabel(dateKey)}
          </h2>
          <p className="text-xs text-muted-foreground">
            {matches.length} {matches.length === 1 ? "partida" : "partidas"} · horário de Brasília
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {matches.map((match) => (
          <MatchCard
            key={match.id}
            match={match}
            sides={getMatchSides(match, resolvedById)}
            now={now}
            brazil={isResolvedBrazilMatch(match, resolvedById)}
            officialResult={getOfficialResult(match.id)}
          />
        ))}
      </div>
    </section>
  );
}

function MatchCard({
  match,
  sides,
  now,
  brazil,
  officialResult,
}: {
  match: Match;
  sides: { home: MatchSide; away: MatchSide };
  now: number;
  brazil: boolean;
  officialResult?: {
    homeScore: number;
    awayScore: number;
    status?: string | null;
    liveMinute?: number | null;
  };
}) {
  const status = getMatchStatus(match, now, officialResult?.status);
  const groupLetter = getMatchGroup(match);
  const groupColor = groupLetter ? GROUP_COLORS[groupLetter] : "oklch(0.55 0.18 250)";

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border bg-card/70 p-4 backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-lg ${
        brazil
          ? "border-primary/40 shadow-[0_0_30px_-12px_oklch(0.72_0.19_145_/_0.45)]"
          : "border-border/70 hover:border-primary/25"
      }`}
    >
      {brazil && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-0.5"
          style={{ background: "var(--gradient-fifa)" }}
        />
      )}

      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: groupColor }}
          >
            {groupLetter ? `Grupo ${groupLetter}` : getMatchStageLabel(match)}
          </span>
          <span className="rounded-md bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
            Rodada {match.matchday}
          </span>
          {brazil && (
            <span className="rounded-md bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">
              🇧🇷 Seleção
            </span>
          )}
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="flex items-center gap-3">
        <time
          className="flex shrink-0 flex-col items-center rounded-xl border border-border/60 bg-background/40 px-3 py-2"
          dateTime={match.dateBR}
        >
          <Clock className="mb-0.5 h-3.5 w-3.5 text-primary" />
          <span className="font-display text-xl leading-none">{getMatchTimeLabel(match)}</span>
        </time>

        <div className="min-w-0 flex-1 space-y-2">
          <TeamRow team={sides.home} score={officialResult?.homeScore} />
          <TeamRow team={sides.away} score={officialResult?.awayScore} />
        </div>
      </div>

      {officialResult && (
        <p
          className={`mt-2 text-center text-[10px] font-medium ${
            status === "live" ? "text-accent animate-pulse" : "text-primary"
          }`}
        >
          {status === "live" ? "Em andamento" : "Resultado final"}
        </p>
      )}

      <div className="mt-3 flex items-center gap-1.5 border-t border-border/50 pt-3 text-xs text-muted-foreground">
        <MapPin className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{match.venue}</span>
      </div>

      <Link
        to="/apostas"
        className="mt-3 block text-center text-xs text-primary opacity-0 transition group-hover:opacity-100"
      >
        Ir para apostas →
      </Link>
    </article>
  );
}

function TeamRow({ team, score }: { team: MatchSide; score?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      {team.code ? (
        <Flag code={team.code} className="h-4 w-6" />
      ) : (
        <span className="flex h-4 w-6 shrink-0 items-center justify-center text-[10px] text-muted-foreground">
          ?
        </span>
      )}
      <span className="min-w-0 flex-1 truncate text-sm font-semibold">{team.name}</span>
      {score !== undefined && (
        <span className="font-display text-xl leading-none text-primary">{score}</span>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: MatchStatus }) {
  const styles: Record<MatchStatus, string> = {
    upcoming: "bg-muted text-muted-foreground",
    live: "bg-accent/20 text-accent animate-pulse",
    finished: "bg-secondary text-muted-foreground",
  };

  return (
    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${styles[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}
