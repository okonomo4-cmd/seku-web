import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import type { MockTable, TableCategoryId } from "@/data/mock";
import {
  mockHomeBanners,
  mockHomeCategories,
  mockTables,
  mockUser,
} from "@/data/mock";
import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

function tableStatusLabel(status: MockTable["status"]): string {
  switch (status) {
    case "playing":
      return "В игре";
    case "waiting":
      return "Ожидание";
    case "paused":
      return "Пауза";
    default:
      return status;
  }
}

function tableStatusVariant(
  status: MockTable["status"]
): "default" | "secondary" | "outline" {
  switch (status) {
    case "playing":
      return "default";
    case "waiting":
      return "secondary";
    default:
      return "outline";
  }
}

export function HomePage() {
  const [category, setCategory] = useState<TableCategoryId>("all");

  const filteredTables = useMemo(() => {
    if (category === "all") return mockTables;
    return mockTables.filter((t) => t.categoryIds.includes(category));
  }, [category]);

  const { availableBalance, lockedBalance, pendingWithdrawal, currency } =
    mockUser;

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <div className="text-muted-foreground flex items-center gap-2 text-xs font-medium tracking-wide uppercase">
            <Sparkles className="size-3.5" />
            Онлайн-сека
          </div>
          <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Привет, {mockUser.displayName}
          </h1>
          <p className="text-muted-foreground max-w-md text-sm">
            Актуальные акции, фильтр по типу столов и быстрый вход за понятными
            лимитами.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <div className="glass-panel-glow rounded-2xl px-4 py-3">
            <p className="text-muted-foreground text-xs">Доступно</p>
            <p className="font-heading text-gradient-gold text-lg font-bold tabular-nums">
              {formatMoney(availableBalance, currency)}
            </p>
            <p className="text-muted-foreground mt-1 text-[11px]">
              За столом {formatMoney(lockedBalance, currency)} · Вывод{" "}
              {formatMoney(pendingWithdrawal, currency)}
            </p>
          </div>
          <Button disabled variant="outline" size="sm">
            Пополнить
          </Button>
          <Link
            to="/wallet"
            className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
          >
            Кошелёк
          </Link>
          <Link
            to="/lobby"
            className={cn(buttonVariants({ size: "sm" }), "gap-1.5")}
          >
            Лобби
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-heading text-lg font-semibold">Акции и новости</h2>
          <span className="text-muted-foreground text-xs">Обновлено сегодня</span>
        </div>
        <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1 snap-x snap-mandatory md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:snap-none">
          {mockHomeBanners.map((b) => (
            <Link
              key={b.id}
              to={b.href}
              className={cn(
                "banner-shine relative flex min-h-[112px] w-[min(85vw,280px)] shrink-0 snap-start flex-col justify-end rounded-2xl bg-gradient-to-br p-4 text-white shadow-lg ring-1 ring-white/15 transition-all hover:scale-[1.02] hover:ring-white/30 md:min-h-[120px] md:w-auto md:snap-none",
                b.gradientClass
              )}
            >
              {b.badge && (
                <Badge
                  variant="secondary"
                  className="absolute top-3 left-3 bg-white/15 text-xs text-white backdrop-blur-sm"
                >
                  {b.badge}
                </Badge>
              )}
              <p className="font-heading text-sm leading-snug font-bold drop-shadow-md">
                {b.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/85 drop-shadow-sm">
                {b.subtitle}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-white/95">
                Подробнее
                <ArrowRight className="size-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-heading text-lg font-semibold">Столы</h2>
            <p className="text-muted-foreground text-sm">
              Подборка по лимитам и темпу игры. Полный список — в лобби.
            </p>
          </div>
          <Link
            to="/lobby"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "text-muted-foreground shrink-0 gap-1 self-start sm:self-auto"
            )}
          >
            Полное лобби
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
          {mockHomeCategories.map((c) => {
            const active = category === c.id;
            return (
              <Button
                key={c.id}
                type="button"
                variant={active ? "default" : "outline"}
                size="sm"
                className="shrink-0 rounded-full"
                title={c.description}
                onClick={() => setCategory(c.id)}
              >
                {c.label}
              </Button>
            );
          })}
        </div>

        {filteredTables.length === 0 ? (
          <Card>
            <CardContent className="text-muted-foreground py-8 text-center text-sm">
              В этой категории сейчас нет подходящих столов. Попробуйте «Все столы»
              или зайдите в лобби.
              <div className="mt-3">
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() => setCategory("all")}
                >
                  Сбросить фильтр
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredTables.map((table) => (
              <Card key={table.id} className="flex flex-col">
                <CardHeader className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base">
                      Стол {table.name}
                    </CardTitle>
                    <Badge variant={tableStatusVariant(table.status)}>
                      {tableStatusLabel(table.status)}
                    </Badge>
                  </div>
                  {table.tagline && (
                    <CardDescription>{table.tagline}</CardDescription>
                  )}
                  <div className="text-muted-foreground flex flex-wrap items-center gap-3 text-xs">
                    <span className="inline-flex items-center gap-1">
                      <Users className="size-3.5" />
                      {table.playersCurrent}/{table.maxPlayers}
                    </span>
                    {table.turnTimerSeconds != null && (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3.5" />
                        {table.turnTimerSeconds}s ход
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="text-muted-foreground flex-1 space-y-2 text-sm">
                  <p>
                    Ante{" "}
                    <span className="text-foreground tabular-nums">
                      {formatMoney(table.ante, currency)}
                    </span>
                    {" · "}Buy-in{" "}
                    <span className="text-foreground tabular-nums">
                      {formatMoney(table.minBuyIn, currency)}
                    </span>
                    –
                    <span className="text-foreground tabular-nums">
                      {formatMoney(table.maxBuyIn, currency)}
                    </span>
                  </p>
                  <p>
                    Средний банк:{" "}
                    <span className="text-foreground tabular-nums">
                      {table.avgPot > 0
                        ? formatMoney(table.avgPot, currency)
                        : "—"}
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {table.categoryIds.map((cid) => {
                      const cat = mockHomeCategories.find((x) => x.id === cid);
                      if (!cat) return null;
                      return (
                        <Badge key={cid} variant="outline" className="text-[10px]">
                          {cat.label}
                        </Badge>
                      );
                    })}
                  </div>
                </CardContent>
                <CardFooter className="gap-2">
                  <Link
                    to="/lobby"
                    className={cn(
                      buttonVariants({ size: "sm" }),
                      "flex-1 text-center"
                    )}
                  >
                    Сесть за стол
                  </Link>
                  <Link
                    to={`/table/${table.id}`}
                    className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                  >
                    Наблюдать
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </section>

      <Separator />

      <Card className="glass-panel border-neon/20">
        <CardHeader className="flex flex-row items-start gap-3 space-y-0 pb-2">
          <ShieldAlert className="text-muted-foreground mt-0.5 size-4 shrink-0" />
          <div className="space-y-1">
            <CardTitle className="text-base">Ответственная игра</CardTitle>
            <CardDescription>
              Устанавливайте лимиты, делайте перерывы. Игра должна оставаться
              развлечением.
            </CardDescription>
          </div>
        </CardHeader>
      </Card>
    </div>
  );
}
