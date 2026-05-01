import { Route, Routes, useLocation } from "react-router-dom";
import { AppHeader } from "@/components/layout/AppHeader";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { FriendsPage } from "@/pages/FriendsPage";
import { HomePage } from "@/pages/HomePage";
import { LobbyPage } from "@/pages/LobbyPage";
import { MessagesPage } from "@/pages/MessagesPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { StorePage } from "@/pages/StorePage";
import { TablePage } from "@/pages/TablePage";
import { WalletPage } from "@/pages/WalletPage";
import { cn } from "@/lib/utils";

export default function App() {
  const { pathname } = useLocation();
  const isTable = pathname.startsWith("/table/");
  const showTabBar = !isTable;

  return (
    <div className="dark min-h-dvh bg-background text-foreground">
      {!isTable && <AppHeader />}
      <main
        className={cn(
          "mx-auto w-full max-w-5xl",
          isTable ? "min-h-0" : "px-4 py-6",
          showTabBar && "pb-20 md:pb-6"
        )}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lobby" element={<LobbyPage />} />
          <Route path="/table/:tableId" element={<TablePage />} />
          <Route path="/wallet" element={<WalletPage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/friends" element={<FriendsPage />} />
        </Routes>
      </main>
      {showTabBar && <MobileTabBar />}
    </div>
  );
}
