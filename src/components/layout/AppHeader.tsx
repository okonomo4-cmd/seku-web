import { Link, useLocation } from "react-router-dom";
import { LayoutGrid, Home, Plus, WalletCards } from "lucide-react";
import { mockUser } from "@/data/mock";
import { formatMoney } from "@/lib/format";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Главная", icon: Home, end: true as const },
  { to: "/lobby", label: "Комнаты", icon: LayoutGrid },
  { to: "/wallet", label: "Кошелёк", icon: WalletCards },
];

export function AppHeader() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 glass-panel">
      <div className="mx-auto flex h-12 max-w-5xl items-center gap-3 px-4">
        <Link
          to="/"
          className="font-heading shrink-0 text-sm font-bold tracking-tight text-gradient-neon"
        >
          Сека
        </Link>
        <span className="text-muted-foreground hidden text-xs sm:inline">
          Кэш-столы
        </span>

        <nav className="ml-2 hidden flex-1 items-center gap-1 md:flex">
          {nav.map(({ to, label, icon: Icon, end }) => {
            const active = end
              ? location.pathname === "/"
              : location.pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                className={cn(
                  buttonVariants({
                    variant: active ? "secondary" : "ghost",
                    size: "sm",
                  }),
                  !active && "text-muted-foreground"
                )}
              >
                <Icon className="size-3.5" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="text-foreground flex items-center gap-1.5 rounded-full bg-muted/60 px-2.5 py-1 text-xs font-semibold tabular-nums ring-1 ring-gold/30 glow-gold">
            <span className="text-gold" aria-hidden>
              ●
            </span>
            {formatMoney(mockUser.availableBalance, mockUser.currency)}
          </div>
          <Link
            to="/wallet"
            className={cn(buttonVariants({ size: "icon-sm", variant: "default" }))}
            title="Пополнить"
            aria-label="Пополнить"
          >
            <Plus className="size-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
