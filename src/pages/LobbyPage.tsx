import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import type { MockTable } from "@/data/mock";
import { mockTables, mockUser } from "@/data/mock";
import { formatMoney } from "@/lib/format";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function LobbyPage() {
  const navigate = useNavigate();
  const [buyOpen, setBuyOpen] = useState(false);
  const [selected, setSelected] = useState<MockTable | null>(null);
  const [buyIn, setBuyIn] = useState("");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return mockTables;
    return mockTables.filter(
      (t) =>
        t.roomTitle.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.roomId.includes(q)
    );
  }, [query]);

  function openBuyIn(table: MockTable) {
    setSelected(table);
    setBuyIn(String(table.minBuyIn));
    setBuyOpen(true);
  }

  function confirmSeat() {
    if (!selected) return;
    const amount = Number(buyIn);
    if (
      Number.isNaN(amount) ||
      amount < selected.minBuyIn ||
      amount > selected.maxBuyIn
    ) {
      return;
    }
    if (amount > mockUser.availableBalance) {
      return;
    }
    setBuyOpen(false);
    navigate(`/table/${selected.id}`);
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Комнаты
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Доступно{" "}
          <span className="text-foreground font-medium tabular-nums">
            {formatMoney(mockUser.availableBalance, mockUser.currency)}
          </span>
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Button variant="secondary" className="h-9 text-xs sm:text-sm">
          Поддержка
        </Button>
        <Button className="h-9 bg-orange-500 text-white hover:bg-orange-600 text-xs sm:text-sm">
          Партнёрство
        </Button>
        <Button className="h-9 bg-emerald-600 text-white hover:bg-emerald-700 text-xs sm:text-sm">
          Новая комната
        </Button>
      </div>

      <div className="relative">
        <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
        <Input
          placeholder="Поиск по названию или ID…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="bg-card pl-9"
        />
      </div>

      <div className="flex flex-col gap-3">
        {filtered.map((table) => (
          <button
            key={table.id}
            type="button"
            onClick={() => openBuyIn(table)}
            className={cn(
              "relative w-full overflow-hidden rounded-xl bg-card p-4 text-left ring-1 ring-border transition-colors hover:bg-accent/20"
            )}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Ctext x='10' y='35' font-size='24' fill='%23fff'%3E♠%3C/text%3E%3C/svg%3E")`,
                backgroundSize: "48px 48px",
              }}
            />
            <div className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-heading font-semibold">{table.roomTitle}</p>
                <p className="text-muted-foreground text-xs">ID {table.roomId}</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-muted-foreground text-[10px] uppercase sm:text-xs">
                  Ставка (ante)
                </p>
                <p className="text-xl font-bold tracking-tight text-orange-400 tabular-nums">
                  {formatMoney(table.ante, mockUser.currency)}
                </p>
              </div>
            </div>
            <div className="relative mt-3 flex items-center justify-between border-t border-border/60 pt-3 text-sm">
              <span className="text-muted-foreground">
                Мест:{" "}
                <span className="text-foreground font-semibold">
                  {table.maxPlayers}
                </span>
              </span>
              <span className="text-muted-foreground">
                Игроков:{" "}
                <span className="text-foreground font-semibold">
                  {table.playersCurrent}
                </span>
              </span>
            </div>
            <p className="text-muted-foreground relative mt-2 text-xs">
              Стол {table.name} · buy-in {table.minBuyIn}–{table.maxBuyIn}{" "}
              {mockUser.currency}
            </p>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-muted-foreground text-center text-sm">
          Ничего не найдено. Сбросьте поиск.
        </p>
      )}

      <Dialog open={buyOpen} onOpenChange={(open) => setBuyOpen(open)}>
        <DialogContent showCloseButton className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Вход за стол</DialogTitle>
            <DialogDescription>
              {selected?.roomTitle}: buy-in со счёта. После подтверждения вы попадёте
              за стол.
            </DialogDescription>
          </DialogHeader>
          {selected && (
            <div className="grid gap-3 py-2">
              <div className="grid gap-2">
                <Label htmlFor="buyin">Сумма buy-in</Label>
                <Input
                  id="buyin"
                  inputMode="decimal"
                  value={buyIn}
                  onChange={(e) => setBuyIn(e.target.value)}
                />
                <p className="text-muted-foreground text-xs">
                  Допустимо {selected.minBuyIn}–{selected.maxBuyIn}{" "}
                  {mockUser.currency}. Доступно{" "}
                  {formatMoney(mockUser.availableBalance, mockUser.currency)}.
                </p>
              </div>
            </div>
          )}
          <DialogFooter showCloseButton={false}>
            <Button variant="outline" onClick={() => setBuyOpen(false)}>
              Отмена
            </Button>
            <Button onClick={confirmSeat}>Играть</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
