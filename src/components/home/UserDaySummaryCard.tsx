import { Link } from "@tanstack/react-router";
import { Target, TrendingUp, XCircle } from "lucide-react";
import type { UserDaySummary } from "@/lib/analytics";

export function UserDaySummaryCard({
  summary,
  userId,
}: {
  summary: UserDaySummary;
  userId?: string;
}) {
  const hits = summary.exactHits + summary.correctHits;

  return (
    <section className="rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/10 via-card/80 to-card/60 p-5 backdrop-blur-sm md:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary">
            <TrendingUp className="h-3.5 w-3.5" />
            Seu resumo de ontem
          </p>
          <h2 className="mt-1 font-display text-2xl capitalize">{summary.dayLabel}</h2>
        </div>
        <div className="text-right">
          <div
            className="font-display text-4xl leading-none"
            style={{
              backgroundImage: "var(--gradient-fifa)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            {summary.points}
          </div>
          <p className="text-xs text-muted-foreground">pontos</p>
        </div>
      </div>

      <p className="text-sm font-medium">{summary.message}</p>

      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        {summary.exactHits > 0 && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-primary">
            <Target className="h-3.5 w-3.5" />
            {summary.exactHits} {summary.exactHits === 1 ? "exato" : "exatos"}
          </span>
        )}
        {summary.correctHits > 0 && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1">
            {summary.correctHits} {summary.correctHits === 1 ? "resultado" : "resultados"}
          </span>
        )}
        {summary.misses > 0 && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/10 px-3 py-1 text-destructive">
            <XCircle className="h-3.5 w-3.5" />
            {summary.misses} {summary.misses === 1 ? "erro" : "erros"}
          </span>
        )}
        <span className="inline-flex items-center rounded-full border border-border px-3 py-1 text-muted-foreground">
          {hits} de {summary.finishedCount} jogos
        </span>
      </div>

      {summary.missedBets.length > 0 && (
        <div className="mt-4 space-y-2 rounded-xl border border-border/60 bg-background/40 p-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Onde você errou
          </p>
          {summary.missedBets.map((miss) => (
            <div key={miss.label} className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-medium">{miss.label}</span>
              <span className="text-muted-foreground">
                {miss.prediction} → <b className="text-foreground">{miss.official}</b>
              </span>
            </div>
          ))}
        </div>
      )}

      <Link
        to="/dados/participante"
        search={userId ? { userId } : undefined}
        className="mt-4 inline-block text-xs text-primary hover:underline"
      >
        Ver histórico completo →
      </Link>
    </section>
  );
}
