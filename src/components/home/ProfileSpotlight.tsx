import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, UserRound } from "lucide-react";

export function ProfileSpotlight({ userName }: { userName: string }) {
  const firstName = userName.trim().split(/\s+/)[0] || userName;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/10 via-card/80 to-card/60 p-5 md:p-6">
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-25 blur-2xl"
        style={{ background: "var(--gradient-fifa)" }}
      />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15">
            <UserRound className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="mb-1 flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Novo
            </p>
            <h2 className="font-display text-xl">Seu perfil no bolão</h2>
            <p className="mt-1 max-w-lg text-sm text-muted-foreground">
              Acompanhe sua posição em cada grupo, apostas pendentes, destaques e configurações da
              conta.
            </p>
            <p className="mt-2 max-w-lg text-sm text-muted-foreground">
              <span className="text-foreground">Dica:</span> para entrar no seu perfil depois,
              clique em{" "}
              <span className="font-medium text-foreground">
                Olá, {firstName}
              </span>{" "}
              no topo da página — no desktop fica à direita do menu; no celular, abra o menu e toque
              no seu nome.
            </p>
          </div>
        </div>

        <Link
          to="/perfil"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-primary/30 bg-primary/10 px-4 py-2.5 text-sm font-medium text-primary transition hover:bg-primary/20 sm:self-center"
        >
          Ir para meu perfil
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
