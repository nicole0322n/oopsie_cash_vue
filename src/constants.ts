import type { MoneyAccount, Category } from "./types";
// 預設帳戶
export const DEFAULT_ACCOUNTS: MoneyAccount[] = [
  {
    id: "1",
    name: "現金",
    type: "cash",
    isActive: true,
  },
];

// 預設交易分類
export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: "1",
    name: "餐飲",
    isActive: true,
  },
  {
    id: "2",
    name: "居住",
    isActive: true,
  },
  {
    id: "3",
    name: "醫療",
    isActive: true,
  },
  {
    id: "4",
    name: "購物",
    isActive: true,
  },
  {
    id: "5",
    name: "交通",
    isActive: true,
  },
  {
    id: "6",
    name: "其他",
    isActive: true,
  },
];
