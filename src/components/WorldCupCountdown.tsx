import { useEffect, useState } from "react";
import { WORLD_CUP_START_BR } from "@/lib/data/matches";

const TARGET = new Date(WORLD_CUP_START_BR).getTime();

const startLabel = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Sao_Paulo",
}).format(new Date(WORLD_CUP_START_BR));

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(): TimeLeft | null {
  const diff = TARGET - Date.now();
  if (diff <= 0) return null;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function CountdownUnit({
  value,
  label,
  compact,
}: {
  value: number;
  label: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm ${
        compact
          ? "min-w-[3.25rem] px-2 py-2 sm:min-w-[3.75rem] sm:px-3"
          : "min-w-[4.5rem] px-3 py-3 sm:min-w-[5.5rem] sm:px-4 sm:py-4"
      }`}
    >
      <span
        className={`font-display leading-none ${compact ? "text-2xl sm:text-3xl" : "text-4xl sm:text-5xl"}`}
        style={{
          backgroundImage: "var(--gradient-fifa)",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        {String(value).padStart(2, "0")}
      </span>
      <span
        className={`mt-1 uppercase tracking-widest text-muted-foreground ${
          compact ? "text-[9px] sm:text-[10px]" : "text-[10px] sm:text-xs"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

type WorldCupCountdownProps = {
  variant?: "hero" | "compact";
  className?: string;
};

export function WorldCupCountdown({ variant = "hero", className = "" }: WorldCupCountdownProps) {
  const compact = variant === "compact";
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() => getTimeLeft());

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`${compact ? "w-full sm:w-auto" : "mt-8 w-full max-w-xl"} ${className}`}>
      {!compact && (
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-muted-foreground">
          {timeLeft ? "Contagem regressiva" : "É hora do futebol"}
        </p>
      )}

      {timeLeft ? (
        <div
          className={`flex flex-wrap gap-2 ${compact ? "justify-center sm:justify-end sm:gap-2.5" : "justify-center sm:gap-3"}`}
        >
          <CountdownUnit value={timeLeft.days} label="Dias" compact={compact} />
          <CountdownUnit value={timeLeft.hours} label="Horas" compact={compact} />
          <CountdownUnit value={timeLeft.minutes} label="Min" compact={compact} />
          <CountdownUnit value={timeLeft.seconds} label="Seg" compact={compact} />
        </div>
      ) : (
        <p
          className={`font-display ${compact ? "text-center text-2xl sm:text-right sm:text-3xl" : "text-4xl sm:text-5xl"}`}
          style={{
            backgroundImage: "var(--gradient-fifa)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          A COPA COMEÇOU!
        </p>
      )}

      {!compact && (
        <p className="mt-4 text-sm text-muted-foreground">
          {timeLeft
            ? `Abertura em ${startLabel} (horário de Brasília)`
            : "Copa do Mundo FIFA 2026 — México · EUA · Canadá"}
        </p>
      )}
    </div>
  );
}
