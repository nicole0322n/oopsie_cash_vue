import { DEFAULT_ACCOUNTS, DEFAULT_CATEGORIES } from "../constants";
import type { Transaction, MoneyAccount, Category } from "../types";
import type { StorageService } from "./storage";

const KEYS = {
  transactions: "ledger:transactions",
  accounts: "ledger:accounts",
  categories: "ledger:categories",
};

function readData<T>(key: string): T[] | null {
  const raw = localStorage.getItem(key);
  if (raw === null) return null; // 從來沒存過

  const parsed = JSON.parse(raw); // 檢查是否為陣列
  if (!Array.isArray(parsed))
    throw new Error(`Data for key ${key} is not an array`);
  return parsed as T[];
}

function writeData<T>(key: string, list: T[]): void {
  localStorage.setItem(key, JSON.stringify(list));
}

export class LocalStorageService implements StorageService {
  // 讀取交易紀錄(收入、支出、轉帳、投資)
  async getTransactions(): Promise<Transaction[]> {
    return readData<Transaction>(KEYS.transactions) || [];
  }

  // 新增交易紀錄(收入、支出、轉帳、投資)
  async addTransaction(tx: Transaction): Promise<void> {
    const transactions = await this.getTransactions();
    transactions.push(tx);
    writeData(KEYS.transactions, transactions);
  }

  // 更新交易紀錄(收入、支出、轉帳、投資)
  async updateTransaction(tx: Transaction): Promise<void> {
    const transactions = await this.getTransactions();
    const index = transactions.findIndex((t) => t.id === tx.id);
    if (index === -1) throw new Error(`Transaction with id ${tx.id} not found`);
    transactions[index] = tx;
    writeData(KEYS.transactions, transactions);
  }

  // 刪除交易紀錄(收入、支出、轉帳、投資)
  async deleteTransaction(txId: string): Promise<void> {
    const transactions = await this.getTransactions();
    const items = transactions.filter((item) => item.id !== txId);
    writeData(KEYS.transactions, items);
  }

  // 讀取帳戶清單
  async getAccounts(): Promise<MoneyAccount[]> {
    return readData<MoneyAccount>(KEYS.accounts) || [...DEFAULT_ACCOUNTS];
  }

  // 新增帳戶
  async addAccount(account: MoneyAccount): Promise<void> {
    const accounts = await this.getAccounts();
    accounts.push(account);
    writeData(KEYS.accounts, accounts);
  }

  // 更新帳戶
  async updateAccount(account: MoneyAccount): Promise<void> {
    const accounts = await this.getAccounts();
    const index = accounts.findIndex((a) => a.id === account.id);
    if (index === -1)
      throw new Error(`Account with id ${account.id} not found`);
    accounts[index] = account;
    writeData(KEYS.accounts, accounts);
  }

  // 讀取交易分類清單
  async getCategories(): Promise<Category[]> {
    return readData<Category>(KEYS.categories) || [...DEFAULT_CATEGORIES];
  }

  // 新增交易分類
  async addCategory(category: Category): Promise<void> {
    const categories = await this.getCategories();
    categories.push(category);
    writeData(KEYS.categories, categories);
  }

  // 更新交易分類
  async updateCategory(category: Category): Promise<void> {
    const categories = await this.getCategories();
    const index = categories.findIndex((c) => c.id === category.id);
    if (index === -1)
      throw new Error(`Category with id ${category.id} not found`);
    categories[index] = category;
    writeData(KEYS.categories, categories);
  }
}
