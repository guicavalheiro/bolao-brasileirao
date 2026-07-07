import { Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Sparkles } from "lucide-react";

const SPOTLIGHTS = [
  {
    id: "copa-stats",
    badge: "Novo",
    title: "Copa em Números",
    description:
      "Goleadores, seleções que mais marcaram, melhores defesas e os jogos com mais gols da Copa.",
    to: "/dados/copa" as const,
    cta: "Ver estatísticas",
    icon: BarChart3,
  },
] as const;

export function FeatureSpotlight() {
  const spotlight = SPOTLIGHTS[0];

  return (
    <section className="relative overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-r from-accent/10 via-card/80 to-primary/5 p-5 md:p-6">
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-30 blur-2xl"
        style={{ background: "var(--gradient-fifa)" }}
      />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15">
            <spotlight.icon className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="mb-1 flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-accent-foreground">
              <Sparkles className="h-3.5 w-3.5" />
              {spotlight.badge}
            </p>
            <h2 className="font-display text-xl">{spotlight.title}</h2>
            <p className="mt-1 max-w-lg text-sm text-muted-foreground">{spotlight.description}</p>
          </div>
        </div>

        <Link
          to={spotlight.to}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-primary/30 bg-primary/10 px-4 py-2.5 text-sm font-medium text-primary transition hover:bg-primary/20 sm:self-center"
        >
          {spotlight.cta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
