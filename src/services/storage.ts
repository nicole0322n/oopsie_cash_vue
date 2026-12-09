import type { Transaction, MoneyAccount, Category } from "../types";

export interface StorageService {
  // 注意：id 由呼叫端（store）在新增前產生，StorageService 不負責產生 id
  getTransactions(): Promise<Transaction[]>;
  addTransaction(tx: Transaction): Promise<void>;
  updateTransaction(tx: Transaction): Promise<void>;
  deleteTransaction(txId: string): Promise<void>;

  getAccounts(): Promise<MoneyAccount[]>;
  addAccount(account: MoneyAccount): Promise<void>;
  updateAccount(account: MoneyAccount): Promise<void>;

  getCategories(): Promise<Category[]>;
  addCategory(category: Category): Promise<void>;
  updateCategory(category: Category): Promise<void>;
}
