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
      className="safe-area-pb bg-card/95 supports-[backdrop-filter]:backdrop-blur-md fixed right-0 bottom-0 left-0 z-50 border-t border-border md:hidden"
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
                "flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-lg py-1 text-[10px] font-medium",
                active
                  ? "text-primary"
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
