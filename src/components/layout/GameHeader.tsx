import { Link } from "react-router-dom";
import { ChevronLeft, Plus } from "lucide-react";
import { mockUser } from "@/data/mock";
import { formatMoney } from "@/lib/format";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type GameHeaderProps = {
  title?: string;
  showBack?: boolean;
  backTo?: string;
  className?: string;
};

/** Компактная шапка как в мобильных аналогах: назад, баланс, пополнение */
export function GameHeader({
  title,
  showBack,
  backTo = "/lobby",
  className,
}: GameHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 border-b border-border bg-background/90 px-2 py-2",
        className
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        {showBack ? (
          <Link
            to={backTo}
            className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }))}
            aria-label="Назад"
          >
            <ChevronLeft className="size-5" />
          </Link>
        ) : (
          <span className="w-8" />
        )}
        {title ? (
          <span className="truncate font-heading text-sm font-semibold">
            {title}
          </span>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <div className="bg-muted text-foreground flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tabular-nums ring-1 ring-border">
          <span className="text-amber-400">●</span>
          {formatMoney(mockUser.availableBalance, mockUser.currency)}
        </div>
        <Link
          to="/wallet"
          className={cn(
            buttonVariants({ size: "icon-sm" }),
            "bg-emerald-600 text-white hover:bg-emerald-700"
          )}
          aria-label="Пополнить"
        >
          <Plus className="size-4" />
        </Link>
      </div>
    </div>
  );
}
