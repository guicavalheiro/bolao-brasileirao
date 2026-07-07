import {
  createFileRoute,
  Outlet,
  Link,
  Navigate,
} from "@tanstack/react-router";

import { useState } from "react";
import { Menu } from "lucide-react";
import { useSession } from "@/hooks/use-session";
import { BolaoSettingsProvider } from "@/hooks/use-bolao-settings";
import { useMatchResultsPoll } from "@/hooks/use-match-results-poll";
import { logoutUser } from "@/lib/store";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export const Route = createFileRoute("/_auth")({
  component: AuthLayout,
});

const navLinkClass = "rounded-md px-3 py-2 hover:bg-muted";
const navLinkActiveClass = "rounded-md px-3 py-2 bg-muted text-foreground";

function AuthLayout() {
  const { user, ready } = useSession();
  const [forceLogout, setForceLogout] = useState(false);

  useMatchResultsPoll();

  if (!ready) return null;

  if (!user || forceLogout) {
    return <Navigate to="/" replace />;
  }

  function handleLogout() {
    setForceLogout(true);
    logoutUser().catch((error) => {
      console.error("Erro ao sair:", error);
    });
  }

  const navLinks = (
    <>
      <Link
        to="/home"
        className={navLinkClass}
        activeProps={{ className: navLinkActiveClass }}
      >
        Início
      </Link>

      <Link
        to="/apostas"
        className={navLinkClass}
        activeProps={{ className: navLinkActiveClass }}
      >
        Apostas
      </Link>

      <Link
        to="/calendario"
        className={navLinkClass}
        activeProps={{ className: navLinkActiveClass }}
      >
        Calendário
      </Link>

      <Link
        to="/tabela"
        className={navLinkClass}
        activeProps={{ className: navLinkActiveClass }}
      >
        Tabela
      </Link>

      <Link
        to="/groups"
        className={navLinkClass}
        activeProps={{ className: navLinkActiveClass }}
      >
        Grupos
      </Link>

      <Link
        to={user.isAdmin ? "/dados" : "/dados/inteligencia"}
        className={navLinkClass}
        activeProps={{ className: navLinkActiveClass }}
      >
        Dados
      </Link>

      {user.isAdmin && (
        <Link
          to="/admin"
          className={navLinkClass}
          activeProps={{ className: navLinkActiveClass }}
        >
          Admin
        </Link>
      )}
    </>
  );

  return (
    <BolaoSettingsProvider userId={user.id}>
    <div className="min-h-screen overflow-x-hidden">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link to="/home" className="shrink-0 font-display text-xl tracking-wide sm:text-2xl">
            BOLÃO{" "}
            <span
              style={{
                backgroundImage: "var(--gradient-fifa)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              2026
            </span>
          </Link>

          <nav className="hidden items-center gap-1 text-sm md:flex">
            {navLinks}

            <Link
              to="/perfil"
              className="ml-2 hidden items-center gap-2 text-muted-foreground transition hover:text-foreground lg:inline-flex"
            >
              Olá, <b className="text-foreground">{user.name}</b>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="ml-2 rounded-md border border-border px-3 py-1.5 text-muted-foreground hover:bg-muted"
            >
              Sair
            </button>
          </nav>

          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                className="rounded-md border border-border p-2 text-muted-foreground hover:bg-muted md:hidden"
                aria-label="Abrir menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100vw-2rem,20rem)]">
              <SheetHeader>
                <SheetTitle className="font-display text-left text-2xl tracking-wide">
                  Menu
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1 text-base">
                <SheetClose asChild>
                  <Link
                    to="/home"
                    className={navLinkClass}
                    activeProps={{ className: navLinkActiveClass }}
                  >
                    Início
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    to="/apostas"
                    className={navLinkClass}
                    activeProps={{ className: navLinkActiveClass }}
                  >
                    Apostas
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    to="/calendario"
                    className={navLinkClass}
                    activeProps={{ className: navLinkActiveClass }}
                  >
                    Calendário
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    to="/tabela"
                    className={navLinkClass}
                    activeProps={{ className: navLinkActiveClass }}
                  >
                    Tabela
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    to="/groups"
                    className={navLinkClass}
                    activeProps={{ className: navLinkActiveClass }}
                  >
                    Grupos
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    to={user.isAdmin ? "/dados" : "/dados/inteligencia"}
                    className={navLinkClass}
                    activeProps={{ className: navLinkActiveClass }}
                  >
                    Dados
                  </Link>
                </SheetClose>
                {user.isAdmin && (
                  <SheetClose asChild>
                    <Link
                      to="/admin"
                      className={navLinkClass}
                      activeProps={{ className: navLinkActiveClass }}
                    >
                      Admin
                    </Link>
                  </SheetClose>
                )}
              </nav>
              <div className="mt-6 border-t border-border pt-4">
                <SheetClose asChild>
                  <Link
                    to="/perfil"
                    className="block text-sm text-muted-foreground transition hover:text-foreground"
                  >
                    Olá, <b className="text-foreground">{user.name}</b>
                  </Link>
                </SheetClose>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-4 w-full rounded-md border border-border px-3 py-2 text-sm text-muted-foreground hover:bg-muted"
                >
                  Sair
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <Outlet />
    </div>
    </BolaoSettingsProvider>
  );
}
