export type TransactionType = "payment" | "credit";

export type Transaction = {
  id: string;
  type: TransactionType;
  name: string;
  description: string;
  amount: number;
  date: string;
  pending: boolean;
  authorizedUser?: string;
  iconKey: string;
  iconColor: string;
  iconForegroundColor?: string;
  iconLabel?: string;
  rewardRate?: string;
  displayDateLabel?: string;
  location?: string;
  source?: string;
};

export type WalletData = {
  cardLimit: number;
  cardBalance: number;
  statementMonth: string;
  transactions: Transaction[];
};
