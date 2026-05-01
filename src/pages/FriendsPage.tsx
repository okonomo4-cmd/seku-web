import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function FriendsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-heading text-2xl font-semibold">Друзья</h1>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Список друзей</CardTitle>
          <CardDescription>Приглашения и онлайн-статус</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">
            Добавляйте игроков после матчей или по нику.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
