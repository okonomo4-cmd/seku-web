export type TableStatus = "waiting" | "playing" | "paused";

/** Ключи категорий для главной / лобби */
export type TableCategoryId =
  | "all"
  | "beginners"
  | "popular"
  | "midstakes"
  | "highroller"
  | "express";

export interface MockTable {
  id: string;
  name: string;
  /** Номер комнаты для списка (как в аналогах) */
  roomId: string;
  /** Заголовок карточки комнаты */
  roomTitle: string;
  playersCurrent: number;
  maxPlayers: number;
  ante: number;
  minBuyIn: number;
  maxBuyIn: number;
  rakePercent: number;
  rakeCap: number;
  status: TableStatus;
  avgPot: number;
  /** Для фильтрации на главной */
  categoryIds: TableCategoryId[];
  /** Короткий тег на карточке */
  tagline?: string;
  turnTimerSeconds?: number;
}

export interface MockHomeBanner {
  id: string;
  badge?: string;
  title: string;
  subtitle: string;
  href: string;
  /** tailwind gradient classes */
  gradientClass: string;
}

export interface MockHomeCategory {
  id: TableCategoryId;
  label: string;
  description: string;
}

export interface MockUser {
  displayName: string;
  email: string;
  username: string;
  availableBalance: number;
  lockedBalance: number;
  pendingWithdrawal: number;
  currency: string;
}

export interface StoreTableSkin {
  id: string;
  name: string;
  price: number;
  stockLabel: string;
  colorClass: string;
  isSelectable?: boolean;
}

export interface StoreAvatar {
  id: string;
  name: string;
  price: number;
  stockLabel: string;
  emoji: string;
  isSelectable?: boolean;
}

export interface MockTransaction {
  id: string;
  type: string;
  amount: number;
  status: "completed" | "pending" | "failed";
  createdAt: string;
  reference?: string;
}

export interface MockSeat {
  seatNumber: number;
  nickname: string;
  stack: number;
  isYou?: boolean;
  isDealer?: boolean;
  isActiveTurn?: boolean;
  status: "active" | "sit_out" | "folded";
}

export const mockUser: MockUser = {
  displayName: "Вы",
  email: "player@example.com",
  username: "NorthStar",
  availableBalance: 142.5,
  lockedBalance: 40,
  pendingWithdrawal: 0,
  currency: "USD",
};

export const storeTableSkins: StoreTableSkin[] = [
  {
    id: "skin-red",
    name: "Красный стол",
    price: 5,
    stockLabel: "100 шт.",
    colorClass: "bg-red-600 ring-red-400/40",
  },
  {
    id: "skin-default",
    name: "Стандарт",
    price: 0,
    stockLabel: "Без лимита",
    colorClass: "bg-emerald-700 ring-emerald-400/30",
    isSelectable: true,
  },
  {
    id: "skin-blue",
    name: "Синий стол",
    price: 5,
    stockLabel: "100 шт.",
    colorClass: "bg-blue-600 ring-blue-400/40",
  },
];

export const storeAvatars: StoreAvatar[] = [
  {
    id: "av-default",
    name: "Стандарт",
    price: 0,
    stockLabel: "Без лимита",
    emoji: "👤",
    isSelectable: true,
  },
  {
    id: "av-1",
    name: "Образ 1",
    price: 6,
    stockLabel: "50 шт.",
    emoji: "🎭",
  },
  {
    id: "av-2",
    name: "Образ 2",
    price: 6,
    stockLabel: "50 шт.",
    emoji: "👩",
  },
];

export const mockHomeCategories: MockHomeCategory[] = [
  {
    id: "all",
    label: "Все столы",
    description: "Любые лимиты",
  },
  {
    id: "beginners",
    label: "Новичкам",
    description: "Низкий buy-in",
  },
  {
    id: "popular",
    label: "Горячее",
    description: "Сейчас играют",
  },
  {
    id: "midstakes",
    label: "Средние",
    description: "Баланс риска",
  },
  {
    id: "highroller",
    label: "Хайроллы",
    description: "Крупные банки",
  },
  {
    id: "express",
    label: "Быстрый стол",
    description: "Короткий таймер хода",
  },
];

export const mockHomeBanners: MockHomeBanner[] = [
  {
    id: "b-1",
    badge: "Бонус",
    title: "Первый buy-in — rake −50%",
    subtitle: "Сегодня на столах Low и Mid — половина комиссии платформы.",
    href: "/lobby",
    gradientClass:
      "from-lime-400/90 via-emerald-500/85 to-emerald-950/95 shadow-[0_0_30px_oklch(0.78_0.22_145/25%)]",
  },
  {
    id: "b-2",
    badge: "Турнир скоро",
    title: "Субботний стол · призовой фонд",
    subtitle: "Регистрация в лобби открыта, старт в субботу в 20:00.",
    href: "/lobby",
    gradientClass:
      "from-fuchsia-500/90 via-purple-600/85 to-violet-950/95 shadow-[0_0_30px_oklch(0.72_0.24_330/25%)]",
  },
  {
    id: "b-3",
    title: "Ответственная игра",
    subtitle: "Лимиты депозита, самоисключение и пауза — в профиле и кошельке.",
    href: "/wallet",
    gradientClass:
      "from-sky-400/85 via-blue-600/80 to-indigo-950/95 shadow-[0_0_30px_oklch(0.68_0.17_240/20%)]",
  },
];

export const mockTables: MockTable[] = [
  {
    id: "t-low",
    name: "Low",
    roomId: "67750119",
    roomTitle: "Комната Classic",
    playersCurrent: 3,
    maxPlayers: 6,
    ante: 1,
    minBuyIn: 10,
    maxBuyIn: 100,
    rakePercent: 5,
    rakeCap: 3,
    status: "playing",
    avgPot: 28,
    categoryIds: ["beginners", "popular"],
    tagline: "Самый оживлённый стол",
    turnTimerSeconds: 20,
  },
  {
    id: "t-mid",
    name: "Mid",
    roomId: "88492001",
    roomTitle: "Без названия",
    playersCurrent: 1,
    maxPlayers: 6,
    ante: 5,
    minBuyIn: 50,
    maxBuyIn: 500,
    rakePercent: 5,
    rakeCap: 15,
    status: "waiting",
    avgPot: 0,
    categoryIds: ["midstakes", "beginners"],
    tagline: "Свободные места",
    turnTimerSeconds: 25,
  },
  {
    id: "t-high",
    name: "High",
    roomId: "55190244",
    roomTitle: "High rollers",
    playersCurrent: 4,
    maxPlayers: 6,
    ante: 25,
    minBuyIn: 500,
    maxBuyIn: 5000,
    rakePercent: 5,
    rakeCap: 50,
    status: "playing",
    avgPot: 820,
    categoryIds: ["highroller", "popular"],
    tagline: "Крупные банки",
    turnTimerSeconds: 30,
  },
  {
    id: "t-express",
    name: "Express",
    roomId: "99123777",
    roomTitle: "Быстрый стол",
    playersCurrent: 5,
    maxPlayers: 6,
    ante: 2,
    minBuyIn: 20,
    maxBuyIn: 200,
    rakePercent: 5,
    rakeCap: 5,
    status: "playing",
    avgPot: 44,
    categoryIds: ["express", "popular", "beginners"],
    tagline: "12 сек на ход",
    turnTimerSeconds: 12,
  },
  {
    id: "t-micro",
    name: "Micro",
    roomId: "22001488",
    roomTitle: "Micro lounge",
    playersCurrent: 2,
    maxPlayers: 6,
    ante: 0.5,
    minBuyIn: 5,
    maxBuyIn: 25,
    rakePercent: 5,
    rakeCap: 1,
    status: "waiting",
    avgPot: 0,
    categoryIds: ["beginners"],
    tagline: "Минимальные лимиты",
    turnTimerSeconds: 20,
  },
];

export const mockTransactions: MockTransaction[] = [
  {
    id: "tx-1",
    type: "deposit",
    amount: 100,
    status: "completed",
    createdAt: "2026-04-30T10:00:00Z",
    reference: "ADM-8821",
  },
  {
    id: "tx-2",
    type: "buy_in",
    amount: -40,
    status: "completed",
    createdAt: "2026-04-30T11:12:00Z",
    reference: "table:t-low",
  },
  {
    id: "tx-3",
    type: "win",
    amount: 36.4,
    status: "completed",
    createdAt: "2026-04-28T19:44:00Z",
    reference: "round:r-991",
  },
  {
    id: "tx-4",
    type: "withdrawal",
    amount: -25,
    status: "pending",
    createdAt: "2026-04-29T08:00:00Z",
  },
];

export const mockTableSeats: MockSeat[] = [
  {
    seatNumber: 1,
    nickname: "Orbit",
    stack: 72,
    isDealer: true,
    status: "active",
  },
  {
    seatNumber: 2,
    nickname: "Вы",
    stack: 40,
    isYou: true,
    isActiveTurn: true,
    status: "active",
  },
  {
    seatNumber: 4,
    nickname: "Nova",
    stack: 55,
    status: "active",
  },
];

export const mockGamePhase = "Торговля" as const;

export const mockPot = 12;
export const mockCurrentBet = 3;
export const mockYourCards = ["A♠", "10♠", "K♥"];
export const mockTurnSecondsLeft = 14;

export function tableById(id: string | undefined): MockTable | undefined {
  return mockTables.find((t) => t.id === id);
}
