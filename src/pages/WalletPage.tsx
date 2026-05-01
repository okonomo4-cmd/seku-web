import { mockTransactions, mockUser } from "@/data/mock";
import { formatMoney } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const typeRu: Record<string, string> = {
  deposit: "Пополнение",
  withdrawal: "Вывод",
  buy_in: "Вход за стол",
  win: "Выигрыш",
  ante: "Анте",
  bet: "Ставка",
  rake: "Комиссия",
  refund: "Возврат",
};

const statusRu: Record<string, string> = {
  completed: "Исполнено",
  pending: "В обработке",
  failed: "Отклонено",
};

function txVariant(
  status: (typeof mockTransactions)[0]["status"]
): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "completed":
      return "secondary";
    case "pending":
      return "outline";
    case "failed":
      return "destructive";
    default:
      return "secondary";
  }
}

export function WalletPage() {
  const { availableBalance, lockedBalance, pendingWithdrawal, currency } =
    mockUser;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Кошелёк
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          История операций по счёту: пополнения, столы, выводы.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Доступно</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-heading text-xl font-semibold tabular-nums">
              {formatMoney(availableBalance, currency)}
            </p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium">За столами</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-heading text-xl font-semibold tabular-nums">
              {formatMoney(lockedBalance, currency)}
            </p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium">На выводе</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-heading text-xl font-semibold tabular-nums">
              {formatMoney(pendingWithdrawal, currency)}
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue={0}>
        <TabsList variant="line">
          <TabsTrigger value={0}>Операции</TabsTrigger>
          <TabsTrigger value={1}>Справка</TabsTrigger>
        </TabsList>
        <TabsContent value={0} className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">История</CardTitle>
              <CardDescription>
                Дата, тип операции, сумма и статус обработки.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[360px]">
                <div className="divide-y divide-border px-4">
                  {mockTransactions.map((t) => (
                    <div
                      key={t.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-4"
                    >
                      <div>
                        <p className="font-medium">
                          {typeRu[t.type] ?? t.type}
                        </p>
                        <p className="text-muted-foreground text-xs">
                          {new Date(t.createdAt).toLocaleString("ru-RU")}
                          {t.reference ? ` · ${t.reference}` : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-medium tabular-nums ${
                            t.amount < 0 ? "text-destructive" : "text-primary"
                          }`}
                        >
                          {t.amount > 0 ? "+" : ""}
                          {formatMoney(t.amount, currency)}
                        </span>
                        <Badge variant={txVariant(t.status)}>
                          {statusRu[t.status] ?? t.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value={1} className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Как устроен баланс</CardTitle>
              <CardDescription>
                Коротко о том, откуда берутся суммы на столе и в доступных средствах.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-2 text-sm">
              <p>
                Buy-in списывается с доступного баланса и становится вашим стеком за
                конкретным столом. После выхода со стола остаток стека возвращается на
                счёт.
              </p>
              <Separator />
              <p>
                Комиссия платформы (rake) удерживается из банка при выплате победителю
                раздачи — см. правила стола.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
