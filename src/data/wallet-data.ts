import walletDataJson from "@/data/wallet-data.json";
import type { Transaction, WalletData } from "@/types/transaction";

const walletData = walletDataJson as WalletData;

export function getWalletData(): WalletData {
  return walletData;
}

export function getSortedTransactions(): Transaction[] {
  return [...walletData.transactions].sort((left, right) =>
    right.date.localeCompare(left.date),
  );
}

export function getLatestTransactions(limit = 10): Transaction[] {
  return getSortedTransactions().slice(0, limit);
}

export function getTransactionById(id: string): Transaction | undefined {
  return walletData.transactions.find((transaction) => transaction.id === id);
}
