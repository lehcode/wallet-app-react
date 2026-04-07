import type { Transaction } from "@/types/transaction";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount);
}

export function formatTransactionAmount(
  transaction: Pick<Transaction, "type" | "amount">,
): string {
  const formattedAmount = formatCurrency(transaction.amount);

  return transaction.type === "payment"
    ? `+${formattedAmount}`
    : formattedAmount;
}
