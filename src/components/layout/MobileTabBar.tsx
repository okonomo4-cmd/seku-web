import { Link, useLocation } from "react-router-dom";
import {
  Home,
  MessageCircle,
  ShoppingBag,
  UserRound,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { to: "/", label: "Главная", icon: Home, end: true },
  { to: "/store", label: "Магазин", icon: ShoppingBag },
  { to: "/messages", label: "Сообщения", icon: MessageCircle },
  { to: "/friends", label: "Друзья", icon: Users },
  { to: "/profile", label: "Профиль", icon: UserRound },
];

export function MobileTabBar() {
  const location = useLocation();

  return (
    <nav
      className="safe-area-pb glass-panel fixed right-0 bottom-0 left-0 z-50 border-t border-white/8 md:hidden"
      aria-label="Основная навигация"
    >
      <div className="mx-auto flex max-w-lg justify-around px-1 pt-2 pb-2">
        {tabs.map(({ to, label, icon: Icon, end }) => {
          const active = end
            ? location.pathname === "/"
            : location.pathname === to ||
              location.pathname.startsWith(`${to}/`);
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                "flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl py-1 text-[10px] font-semibold transition-colors",
                active
                  ? "text-primary drop-shadow-[0_0_8px_oklch(0.78_0.22_145/50%)]"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className={cn("size-5", active && "stroke-[2.5px]")} />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
