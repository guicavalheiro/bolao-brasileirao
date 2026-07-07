import { Link, Navigate, Outlet, useRouterState } from "@tanstack/react-router";
import { AnalyticsProvider, useAnalytics } from "@/hooks/use-analytics";
import { useSession } from "@/hooks/use-session";

const MEMBER_DADOS_PATHS = ["/dados/inteligencia", "/dados/grupos", "/dados/copa"] as const;

const TABS = [
  { to: "/dados", label: "Dashboard", icon: "🏆", exact: true, adminOnly: true },
  { to: "/dados/ranking", label: "Ranking", icon: "📈", adminOnly: true },
  { to: "/dados/participante", label: "Individual", icon: "👤", adminOnly: true },
  { to: "/dados/grupos", label: "Por Grupo", icon: "👥" },
  { to: "/dados/situacao", label: "Apostas", icon: "✅", adminOnly: true },
  { to: "/dados/inteligencia", label: "Inteligência", icon: "🔍" },
  { to: "/dados/copa", label: "Copa", icon: "⚽" },
] as const;

function isDadosPath(pathname: string) {
  return pathname === "/dados" || pathname.startsWith("/dados/");
}

function isMemberDadosRoute(pathname: string) {
  return MEMBER_DADOS_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}

function AnalyticsLayoutInner() {
  const { user, ready: sessionReady } = useSession();
  const { data, loading, error, refresh } = useAnalytics();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const isAdmin = sessionReady && user?.isAdmin;

  const visibleTabs = TABS.filter((tab) => !tab.adminOnly || isAdmin);

  if (sessionReady && !isAdmin && isDadosPath(pathname) && !isMemberDadosRoute(pathname)) {
    return <Navigate to="/dados/inteligencia" replace />;
  }

  const updatedLabel = data
    ? new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(data.updatedAt))
    : "—";

  return (
    <main className="mx-auto min-w-0 max-w-7xl space-y-6 overflow-x-hidden px-4 py-6 sm:py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-display text-3xl sm:text-4xl">Dados do Bolão</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Análises, rankings e inteligência das apostas.
          </p>
        </div>

        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span>Atualizado em: {updatedLabel}</span>
          {isAdmin && (
            <button
              type="button"
              onClick={() => refresh()}
              className="rounded-lg border border-border px-3 py-1.5 hover:bg-muted"
            >
              Atualizar
            </button>
          )}
        </div>
      </div>

      {visibleTabs.length > 1 && (
      <nav className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
        {visibleTabs.map((tab) => {
          const active = tab.exact ? pathname === tab.to : pathname.startsWith(tab.to);

          return (
            <Link
              key={tab.to}
              to={tab.to}
              className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${
                active
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              {tab.icon} {tab.label}
            </Link>
          );
        })}
      </nav>
      )}

      {loading && (
        <div className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
          Carregando dados do bolão...
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {!loading && !error && <Outlet />}
    </main>
  );
}

export function AnalyticsShell() {
  return (
    <AnalyticsProvider>
      <AnalyticsLayoutInner />
    </AnalyticsProvider>
  );
}
