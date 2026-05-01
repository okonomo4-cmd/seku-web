import { storeAvatars, storeTableSkins, mockUser } from "@/data/mock";
import { formatMoney } from "@/lib/format";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function StorePage() {
  const c = mockUser.currency;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Магазин
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Оформление стола и образ — косметика, не влияет на правила игры.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
          Столы
        </h2>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-3 md:gap-4">
          {storeTableSkins.map((item) => (
            <Card key={item.id} size="sm" className="text-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium">{item.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-2 pb-2">
                <div
                  className={`size-14 shrink-0 rounded-full ring-2 ${item.colorClass}`}
                />
                <p className="text-muted-foreground text-[11px]">{item.stockLabel}</p>
                <p className="text-sm font-semibold tabular-nums">
                  {item.price === 0 ? "0" : formatMoney(item.price, c)}
                </p>
              </CardContent>
              <CardFooter className="justify-center pt-0">
                {item.isSelectable ? (
                  <Button
                    size="sm"
                    className="w-full bg-cyan-600 text-white hover:bg-cyan-700"
                  >
                    Выбрать
                  </Button>
                ) : (
                  <Button size="sm" className="w-full bg-emerald-600 hover:bg-emerald-700">
                    Купить
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
          Образы
        </h2>
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {storeAvatars.map((item) => (
            <Card key={item.id} size="sm" className="text-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium">{item.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-2 pb-2">
                <div className="bg-muted flex size-16 items-center justify-center rounded-2xl text-3xl ring-1 ring-border">
                  {item.emoji}
                </div>
                <p className="text-muted-foreground text-[11px]">{item.stockLabel}</p>
                <p className="text-sm font-semibold tabular-nums">
                  {item.price === 0 ? "0" : formatMoney(item.price, c)}
                </p>
              </CardContent>
              <CardFooter className="justify-center pt-0">
                {item.isSelectable ? (
                  <Button
                    size="sm"
                    className="w-full bg-cyan-600 text-white hover:bg-cyan-700"
                  >
                    Выбрать
                  </Button>
                ) : (
                  <Button size="sm" className="w-full bg-emerald-600 hover:bg-emerald-700">
                    Купить
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
