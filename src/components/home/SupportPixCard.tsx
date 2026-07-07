import { useState } from "react";
import { Check, Copy, Heart } from "lucide-react";

const PIX_KEY = "fb726a66-5ec4-4365-988f-39c2796c46c2";

export function SupportPixCard({ variant = "default" }: { variant?: "default" | "compact" }) {
  const [copied, setCopied] = useState(false);

  async function copyPix() {
    await navigator.clipboard.writeText(PIX_KEY);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (variant === "compact") {
    return (
      <div className="mb-6 flex flex-col gap-2.5 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-2.5 sm:items-center">
          <Heart className="mt-0.5 h-4 w-4 shrink-0 text-primary sm:mt-0" />
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Apoie o projeto</span> — o bolão é
            gratuito, mas ajuda com custos de servidor.
          </p>
        </div>

        <div className="flex shrink-0 gap-2 self-stretch sm:self-auto">
          <code className="min-w-0 flex-1 truncate rounded-md border border-border bg-muted/50 px-2.5 py-1.5 text-xs sm:max-w-[220px] sm:flex-none">
            {PIX_KEY}
          </code>
          <button
            type="button"
            onClick={copyPix}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition hover:bg-primary/20"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copiado
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copiar Pix
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/10 via-card/80 to-card/60 p-5 md:p-6">
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-25 blur-2xl"
        style={{ background: "var(--gradient-fifa)" }}
      />

      <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15">
            <Heart className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-widest text-primary">
              Apoio ao projeto
            </p>
            <h2 className="font-display text-xl">Considere apoiar o projeto</h2>
            <p className="mt-1 max-w-lg text-sm text-muted-foreground">
              O Bolão dos Guri é gratuito. Se quiser ajudar com custos de servidor, qualquer valor
              faz diferença.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 lg:w-auto lg:min-w-[280px]">
          <p className="text-xs font-medium text-muted-foreground">Chave Pix</p>
          <div className="flex gap-2">
            <code className="min-w-0 flex-1 truncate rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm">
              {PIX_KEY}
            </code>
            <button
              type="button"
              onClick={copyPix}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-4 py-2.5 text-sm font-medium text-primary transition hover:bg-primary/20"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copiar
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
