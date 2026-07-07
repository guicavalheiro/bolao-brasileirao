import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Flag } from "@/components/Flag";
import { ChartCard } from "@/components/analytics/ChartCard";
import { KpiCard } from "@/components/analytics/KpiCard";
import {
  getPreviousDayHighlights,
  type DayConsensusSnapshot,
  type MatchConsensusEntry,
  type PreviousDayHighlights,
} from "@/lib/analytics";
import { getMatchDayLabel } from "@/lib/data/calendar";

function DayChip({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-sm transition ${
        active ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/80"
      }`}
    >
      {children}
    </button>
  );
}

export function ConsensusHighlightCard({
  icon,
  title,
  tone,
  entry,
  kind,
}: {
  icon: string;
  title: string;
  tone: "zebra" | "hit" | "pending";
  entry: MatchConsensusEntry;
  kind: "zebra" | "hit" | "pending";
}) {
  const toneStyles = {
    zebra: "border-destructive/40 bg-destructive/5",
    hit: "border-primary/40 bg-primary/5",
    pending: "border-accent/40 bg-accent/5",
  };

  const description =
    kind === "zebra"
      ? `${entry.consensusPct}% apostaram na vitória de ${entry.consensusLabel}, mas o resultado foi ${entry.officialScore} (${entry.actualLabel}).`
      : kind === "hit"
        ? `${entry.consensusPct}% confiaram na vitória de ${entry.consensusLabel} — placar final ${entry.officialScore}.`
        : `${entry.consensusPct}% apostam na vitória de ${entry.consensusLabel}. Jogo ainda sem resultado oficial.`;

  return (
    <div className={`rounded-xl border p-4 ${toneStyles[tone]}`}>
      <div className="mb-2 flex items-center gap-2 text-sm font-medium">
        <span>{icon}</span>
        <span>{title}</span>
        <span className="ml-auto rounded-full bg-background/60 px-2 py-0.5 text-xs text-muted-foreground">
          {entry.consensusPct}% consenso
        </span>
      </div>
      <p className="font-medium">{entry.label}</p>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

const CONSENSUS_BAR_COLORS = {
  home: "#22c55e",
  draw: "#f59e0b",
  away: "#3b82f6",
} as const;

function ConsensusBar({ entry }: { entry: MatchConsensusEntry }) {
  const segments = [
    { key: "home", count: entry.homeCount, pct: entry.homePct, label: "Casa", color: CONSENSUS_BAR_COLORS.home },
    { key: "draw", count: entry.drawCount, pct: entry.drawPct, label: "Empate", color: CONSENSUS_BAR_COLORS.draw },
    { key: "away", count: entry.awayCount, pct: entry.awayPct, label: "Fora", color: CONSENSUS_BAR_COLORS.away },
  ].filter((segment) => segment.count > 0);

  return (
    <div className="mb-1 flex h-2 overflow-hidden rounded-full">
      {segments.map((segment) => (
        <div
          key={segment.key}
          className="min-w-0"
          style={{ flex: segment.count, backgroundColor: segment.color }}
          title={`${segment.label} ${segment.pct}%`}
        />
      ))}
    </div>
  );
}

function ConsensusLegend({ entry }: { entry: MatchConsensusEntry }) {
  const items = [
    {
      key: "home",
      color: CONSENSUS_BAR_COLORS.home,
      label: "Verde",
      text: `${entry.homePct}% apostaram que ${entry.homeTeam} iria ganhar`,
    },
    {
      key: "draw",
      color: CONSENSUS_BAR_COLORS.draw,
      label: "Amarelo",
      text: `${entry.drawPct}% apostaram que iria empatar`,
    },
    {
      key: "away",
      color: CONSENSUS_BAR_COLORS.away,
      label: "Azul",
      text: `${entry.awayPct}% apostaram que ${entry.awayTeam} iria ganhar`,
    },
  ];

  return (
    <div className="mt-2 space-y-1 text-xs text-muted-foreground">
      {items.map((item) => (
        <div key={item.key} className="flex items-start gap-2">
          <span
            className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <span>
            <span className="font-medium text-foreground">{item.label}:</span> {item.text}
          </span>
        </div>
      ))}
    </div>
  );
}

export function MatchConsensusRow({ entry }: { entry: MatchConsensusEntry }) {
  const statusLabel = !entry.hasResult
    ? "Aguardando"
    : entry.divided
      ? "Dividido"
      : entry.consensusHit
        ? "Consenso acertou"
        : entry.consensus === "draw"
          ? entry.actualOutcome === "draw"
            ? "Empate certo"
            : "Empate errado"
          : "Zebra";

  const statusStyles = {
    "Consenso acertou": "bg-primary/15 text-primary",
    Zebra: "bg-destructive/15 text-destructive",
    Dividido: "bg-muted text-muted-foreground",
    Aguardando: "bg-accent/15 text-accent",
    "Empate certo": "bg-primary/15 text-primary",
    "Empate errado": "bg-destructive/15 text-destructive",
  } as const;

  return (
    <div className="rounded-lg border border-border/60 bg-background/40 p-3">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Flag code={entry.homeCode} />
          <span>{entry.homeTeam}</span>
          <span className="text-muted-foreground">x</span>
          <span>{entry.awayTeam}</span>
          <Flag code={entry.awayCode} />
        </div>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
            statusStyles[statusLabel as keyof typeof statusStyles] ?? "bg-muted text-muted-foreground"
          }`}
        >
          {statusLabel}
        </span>
      </div>

      <ConsensusBar entry={entry} />
      <ConsensusLegend entry={entry} />

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>{entry.totalBets} palpites</span>
        {entry.hasResult && (
          <span>
            Resultado: <b className="text-foreground">{entry.officialScore}</b>
          </span>
        )}
      </div>
    </div>
  );
}

function DayHighlightsGrid({
  day,
  emptyFinishedMessage,
}: {
  day: DayConsensusSnapshot;
  emptyFinishedMessage: string;
}) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard
          icon="✅"
          label="Consenso certeiro"
          value={day.consensusHits}
          hint={`de ${day.finishedCount} jogos com resultado`}
        />
        <KpiCard
          icon="🦓"
          label="Zebras"
          value={day.consensusMisses}
          hint="Maioria errou o vencedor"
        />
        <KpiCard
          icon="📊"
          label="Jogos analisados"
          value={day.matches.length}
          hint={day.dayLabel}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {day.topZebra ? (
          <ConsensusHighlightCard
            icon="🦓"
            title="Zebra do dia"
            tone="zebra"
            entry={day.topZebra}
            kind="zebra"
          />
        ) : (
          <div className="rounded-xl border border-border/60 bg-background/40 p-4 text-sm text-muted-foreground">
            {day.finishedCount === 0
              ? emptyFinishedMessage
              : "Nenhuma zebra clara — a maioria acertou ou o consenso ficou dividido."}
          </div>
        )}

        {day.topConsensusHit ? (
          <ConsensusHighlightCard
            icon="🎯"
            title="Consenso certeiro"
            tone="hit"
            entry={day.topConsensusHit}
            kind="hit"
          />
        ) : (
          <div className="rounded-xl border border-border/60 bg-background/40 p-4 text-sm text-muted-foreground">
            {day.finishedCount === 0
              ? "Aguardando resultados oficiais para destacar o consenso certeiro."
              : "Nenhum consenso forte o suficiente para destacar neste dia."}
          </div>
        )}
      </div>
    </>
  );
}

export function DayConsensusSection({
  dayConsensus,
  consensusDates,
}: {
  dayConsensus: Record<string, DayConsensusSnapshot>;
  consensusDates: string[];
}) {
  const defaultDateKey = useMemo(() => {
    const withMatches = consensusDates.filter(
      (dateKey) => (dayConsensus[dateKey]?.matches.length ?? 0) > 0,
    );
    return withMatches.at(-1) ?? "";
  }, [consensusDates, dayConsensus]);

  const [dateKey, setDateKey] = useState(defaultDateKey);
  const day = dateKey ? dayConsensus[dateKey] : null;

  if (consensusDates.length === 0) {
    return (
      <ChartCard title="Consenso por Dia">
        <p className="text-sm text-muted-foreground">
          Os palpites coletivos só ficam visíveis depois que cada jogo termina — assim ninguém
          consegue copiar a maioria antes de apostar.
        </p>
      </ChartCard>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-xl">Consenso por Dia</h3>
          <p className="text-sm text-muted-foreground">
          Palpites coletivos só após o resultado oficial — jogos sem placar lançado ficam ocultos.
          </p>
        </div>
        <div className="flex max-w-full flex-wrap gap-2">
          {consensusDates.map((key) => (
            <DayChip key={key} active={dateKey === key} onClick={() => setDateKey(key)}>
              {getMatchDayLabel(key)}
            </DayChip>
          ))}
        </div>
      </div>

      {!day || day.matches.length === 0 ? (
        <ChartCard title={day?.dayLabel ?? "Dia selecionado"}>
          <p className="text-sm text-muted-foreground">
            Nenhum jogo deste dia terminou ainda. Volte depois que as partidas encerrarem.
          </p>
        </ChartCard>
      ) : (
        <>
          <DayHighlightsGrid
            day={day}
            emptyFinishedMessage="Nenhum jogo deste dia tem resultado ainda."
          />

          <ChartCard title={`Todos os jogos · ${day.dayLabel}`}>
            <div className="space-y-3">
              {day.matches.map((entry) => (
                <MatchConsensusRow key={entry.matchId} entry={entry} />
              ))}
            </div>
          </ChartCard>
        </>
      )}
    </div>
  );
}

export function PreviousDayHighlightsBanner() {
  const [highlights, setHighlights] = useState<PreviousDayHighlights | null>(null);

  useEffect(() => {
    getPreviousDayHighlights()
      .then(setHighlights)
      .catch((error) => console.error("Erro ao carregar destaques:", error));
  }, []);

  if (!highlights) return null;

  const hasHighlight = highlights.topZebra || highlights.topConsensusHit;
  if (!hasHighlight) return null;

  return (
    <section className="mb-6 rounded-xl border border-border/70 bg-card/50 p-4 backdrop-blur-sm md:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg">Destaques de ontem</h3>
          <p className="text-sm capitalize text-muted-foreground">{highlights.dayLabel}</p>
        </div>
        <Link
          to="/dados/inteligencia"
          className="text-xs text-primary hover:underline"
        >
          Ver inteligência →
        </Link>
      </div>

      <div className="mb-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
        <span>{highlights.finishedCount} jogos com resultado</span>
        <span>·</span>
        <span>{highlights.consensusHits} consensos certeiros</span>
        <span>·</span>
        <span>{highlights.consensusMisses} zebras</span>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        {highlights.topZebra && (
          <ConsensusHighlightCard
            icon="🦓"
            title="Zebra do dia"
            tone="zebra"
            entry={highlights.topZebra}
            kind="zebra"
          />
        )}
        {highlights.topConsensusHit && (
          <ConsensusHighlightCard
            icon="🎯"
            title="Consenso certeiro"
            tone="hit"
            entry={highlights.topConsensusHit}
            kind="hit"
          />
        )}
      </div>
    </section>
  );
}
