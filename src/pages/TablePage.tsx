import { useParams } from "react-router-dom";
import { Send, Volume2 } from "lucide-react";
import type { MockSeat } from "@/data/mock";
import {
  mockCurrentBet,
  mockGamePhase,
  mockPot,
  mockTableSeats,
  mockTurnSecondsLeft,
  mockUser,
  mockYourCards,
  tableById,
} from "@/data/mock";
import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GameHeader } from "@/components/layout/GameHeader";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";

const TURN_TOTAL_SEC = 20;

const SEAT_POS = [
  "left-1/2 top-0 -translate-x-1/2 -translate-y-1",
  "right-0 top-[20%] translate-x-1 -translate-y-1/2",
  "right-[8%] bottom-[12%]",
  "left-[8%] bottom-[12%]",
  "left-0 top-[20%] -translate-x-1 -translate-y-1/2",
] as const;

export function TablePage() {
  const { tableId } = useParams();
  const table = tableById(tableId);
  const progress =
    ((TURN_TOTAL_SEC - mockTurnSecondsLeft) / TURN_TOTAL_SEC) * 100;

  const slots: (MockSeat | null)[] = Array.from({ length: 5 }, (_, i) => mockTableSeats[i] ?? null);

  const recentActions = [
    { id: "a1", label: `Колл ${formatMoney(3, mockUser.currency)}` },
    { id: "a2", label: `Рейз до ${formatMoney(6, mockUser.currency)}` },
    { id: "a3", label: "Чек" },
  ];

  return (
    <div
      className="flex min-h-[100dvh] flex-col bg-[repeating-linear-gradient(90deg,oklch(0.25_0.04_55)_0px,oklch(0.22_0.03_55)_2px,oklch(0.28_0.04_50)_4px)]"
      style={{
        backgroundBlendMode: "multiply",
      }}
    >
      <div className="bg-background/95">
        <GameHeader
          title={table?.roomTitle ?? "Стол"}
          showBack
          backTo="/lobby"
        />
      </div>

      <div className="bg-background/90 flex flex-1 flex-col px-3 pb-3">
        <div className="text-muted-foreground flex flex-wrap items-center justify-between gap-2 py-2 text-xs">
          <span>
            ID {table?.roomId ?? "—"}{" "}
            <span className="text-foreground">·</span> игроков{" "}
            <span className="text-foreground font-medium">
              {table?.playersCurrent ?? mockTableSeats.length}
            </span>
          </span>
          <Badge variant="secondary" className="text-[10px]">
            {mockGamePhase}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="hot"
            className="h-8 flex-1 sm:flex-none"
          >
            Жалоба
          </Button>
          <Button
            size="sm"
            variant="default"
            className="h-8 flex-1 sm:flex-none"
          >
            Поддержка
          </Button>
          <Button size="sm" variant="secondary" className="h-8 flex-1 sm:flex-none">
            Закрыть чат
          </Button>
        </div>

        <p className="bg-muted/80 text-muted-foreground mt-2 rounded-lg px-3 py-2 text-[11px] leading-relaxed ring-1 ring-border">
          Не переводите средства третьим лицам. Пополнение только через раздел
          «Кошелёк» в приложении.
        </p>
        <p className="text-muted-foreground mt-2 text-xs">
          <span className="text-foreground">Nova</span> зашла за стол
        </p>

        <div className="relative mx-auto mt-4 aspect-square w-full max-w-[340px]">
          <div
            className={cn(
              "absolute inset-0 rounded-full ring-[6px] ring-[#4a3020] ring-inset",
              "bg-[radial-gradient(ellipse_at_center,oklch(0.48_0.14_145)_0%,oklch(0.32_0.1_150)_45%,oklch(0.24_0.07_155)_100%)]",
              "shadow-[inset_0_0_60px_oklch(0.15_0.05_150),0_0_40px_oklch(0.78_0.22_145/15%)]"
            )}
          >
            <div className="absolute inset-[18%] flex flex-col items-center justify-center gap-1">
              <div className="flex items-center gap-1 text-gold drop-shadow-[0_0_8px_oklch(0.84_0.17_85/50%)]">
                <span className="text-sm">●</span>
                <span className="font-heading text-base font-bold tabular-nums">
                  {formatMoney(mockPot, mockUser.currency)}
                </span>
              </div>
              <div
                className="mt-1 h-12 w-9 rounded-md bg-gradient-to-br from-blue-800 to-indigo-950 ring-1 ring-white/20"
                title="Карта в центре"
              />
            </div>
          </div>

          {slots.map((seat, i) => (
            <div
              key={i}
              className={cn(
                "absolute z-10 flex w-[72px] flex-col items-center gap-0.5",
                SEAT_POS[i]
              )}
            >
              <div
                className={cn(
                  "flex size-11 items-center justify-center rounded-full text-lg ring-2",
                  seat
                    ? seat.isYou
                      ? "bg-primary/30 ring-primary glow-primary"
                      : "glass-panel ring-white/15"
                    : "bg-muted/60 text-muted-foreground ring-white/10"
                )}
              >
                {seat ? (seat.isYou ? "Вы" : seat.nickname.slice(0, 2)) : "—"}
              </div>
              <span className="max-w-[72px] truncate text-center text-[10px] font-medium leading-tight">
                {seat ? seat.nickname : "Свободно"}
              </span>
              {seat && (
                <span className="text-muted-foreground text-[10px] tabular-nums">
                  {formatMoney(seat.stack, mockUser.currency)}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-center">
          <span className="glass-panel rounded-lg px-3 py-1 text-xs font-semibold">
            Раунд 1
          </span>
        </div>

        <div className="mt-4 space-y-3">
          <div>
            <p className="text-muted-foreground mb-1.5 text-[10px] uppercase">
              Ваши карты
            </p>
            <div className="flex flex-wrap gap-2">
              {mockYourCards.map((c) => (
                <div
                  key={c}
                  className="glass-panel flex h-12 min-w-10 items-center justify-center rounded-lg text-sm font-bold ring-1 ring-white/15"
                >
                  {c}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Ваш ход</span>
              <span className="tabular-nums">{mockTurnSecondsLeft} сек</span>
            </div>
            <Progress value={progress} />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="destructive" size="sm">
              Пас
            </Button>
            <Button variant="outline" size="sm">
              Чек
            </Button>
            <Button variant="outline" size="sm">
              Колл
            </Button>
            <Button size="sm">Рейз</Button>
            <Button variant="secondary" size="sm">
              All-in
            </Button>
          </div>

          <p className="text-muted-foreground text-center text-[11px]">
            Банк {formatMoney(mockPot, mockUser.currency)} · к ставке{" "}
            {formatMoney(mockCurrentBet, mockUser.currency)}
          </p>
        </div>

        <Card className="mt-4 glass-panel">
          <CardHeader className="py-3">
            <CardTitle className="text-sm">Ход раздачи</CardTitle>
            <CardDescription className="text-xs">Последние действия</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[140px] px-4">
              <ul className="space-y-2 pb-3 text-sm">
                {recentActions.map((a) => (
                  <li key={a.id} className="border-b border-border/50 pb-2 last:border-0">
                    {a.label}
                  </li>
                ))}
                <li className="text-muted-foreground text-xs">
                  Ожидание действия следующего игрока…
                </li>
              </ul>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      <div className="glass-panel border-t border-white/8 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-lg items-center gap-2">
          <Button type="button" variant="ghost" size="icon-sm" aria-label="Звук">
            <Volume2 className="size-4" />
          </Button>
          <Input
            placeholder="Сообщение…"
            className="bg-background flex-1"
          />
          <Button
            size="icon-sm"
            variant="action"
            className="shrink-0"
            aria-label="Отправить"
          >
            <Send className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
