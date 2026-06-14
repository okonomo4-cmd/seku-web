import { Link } from "react-router-dom";
import { Pencil } from "lucide-react";
import { mockUser } from "@/data/mock";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function ProfilePage() {
  const u = mockUser;

  return (
    <div className="relative flex flex-col gap-6 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]"
        aria-hidden
      >
        <span className="font-heading text-[120px] font-bold">Сека</span>
      </div>

      <div className="relative grid grid-cols-2 gap-2">
        <Link
          to="/wallet"
          className={cn(buttonVariants({ size: "lg", variant: "action" }), "h-11")}
        >
          Пополнение
        </Link>
        <Link
          to="/wallet"
          className={cn(buttonVariants({ size: "lg", variant: "default" }), "h-11")}
        >
          Вывод
        </Link>
      </div>

      <Card className="relative">
        <CardHeader className="flex flex-row items-start justify-between space-y-0">
          <div>
            <CardTitle className="text-base">Аккаунт</CardTitle>
            <CardDescription>Контакты и имя в игре</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-1">
            <Pencil className="size-3.5" />
            Изменить
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-muted-foreground text-xs">Эл. почта</p>
            <p className="font-medium">{u.email}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">Имя пользователя</p>
            <p className="font-medium">{u.username}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">Отображаемое имя</p>
            <p className="font-medium">{u.displayName}</p>
          </div>
        </CardContent>
      </Card>

      <div className="relative grid grid-cols-2 gap-2">
        <Button variant="destructive" className="w-full">
          Выйти
        </Button>
        <Button variant="default" className="w-full">
          Поддержка
        </Button>
      </div>
    </div>
  );
}
