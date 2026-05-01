import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function MessagesPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-heading text-2xl font-semibold">Сообщения</h1>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Чаты</CardTitle>
          <CardDescription>Личные и системные уведомления</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">
            Здесь появятся диалоги с поддержкой и друзьями.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
