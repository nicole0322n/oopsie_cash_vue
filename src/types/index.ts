// 注意事項：
// 1. 金額一律是正數，方向由 kind 決定
// 2. 日期格式是 YYYY-MM-DD
// 3. shares 單位是股

// 放錢的地方
export interface MoneyAccount {
  id: string;
  name: string;
  type: AccountType;
  isActive: boolean; // 資料保留，避免刪除已使用帳戶
}

// 放錢的地方類型（銀行、線上支付、信用卡、現金、證券）
export type AccountType =
  | "bank"
  | "onlinePay"
  | "credit"
  | "cash"
  | "securities";

// 分類: 餐飲、居住、醫療、購物、交通、其他
export interface Category {
  id: string;
  name: string;
  isActive: boolean; // 資料保留，避免刪除已使用類別
}

// 4種交易（收入、支出、轉帳、投資）
export type Transaction = IncomeTx | ExpenseTx | TransferTx | InvestTx;

export interface TxBase {
  id: string;
  name: string;
  date: string; // "2026-12-08"
}

// 收入
export interface IncomeTx extends TxBase {
  kind: "income";
  categoryId: string;
  toAccountId: string;
  amount: number; // 新台幣，正數
}

// 支出
export interface ExpenseTx extends TxBase {
  kind: "expense";
  categoryId: string;
  fromAccountId: string;
  amount: number; // 新台幣，正數，由 kind="expense" 判斷負數
}

// 轉帳
export interface TransferTx extends TxBase {
  kind: "transfer";
  fromAccountId: string;
  toAccountId: string;
  amount: number; // 新台幣，正數
}

// 投資
export interface InvestTx extends TxBase {
  kind: "invest";
  side: "buy" | "sell";
  accountId: string; // 需確認 type="securities"
  code: string;
  shares: number; // 1股
  sharePrice: number; // 每股，新台幣
  handlingFee: number; // 預設0
  tax: number; // 預設0，買進時 tax 為 0，賣出時才有值
}
