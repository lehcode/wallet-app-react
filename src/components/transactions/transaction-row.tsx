import type { Transaction } from "@/types/transaction";
import { formatTransactionAmount } from "@/utils/currency";
import { formatTransactionDateLabel } from "@/utils/date";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { TransactionIcon } from "./transaction-icon";

type TransactionRowProps = {
  transaction: Transaction;
};

export function TransactionRow({ transaction }: TransactionRowProps) {
  const dateLabel = formatTransactionDateLabel(transaction.date);
  const metaLabel = transaction.authorizedUser
    ? `${transaction.authorizedUser} - ${dateLabel}`
    : dateLabel;
  const description = transaction.pending
    ? `Pending - ${transaction.description}`
    : transaction.description;

  return (
    <Link
      href={`/transactions/${transaction.id}`}
      className="flex items-center gap-3 rounded-[24px] bg-white px-3 py-3 shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(15,23,42,0.09)]"
    >
      <TransactionIcon
        iconKey={transaction.iconKey}
        iconColor={transaction.iconColor}
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="truncate text-[1.05rem] font-semibold tracking-tight text-slate-900">
              {transaction.name}
            </h2>
            <p className="truncate text-sm leading-5 text-slate-400">
              {description}
            </p>
            <p className="truncate text-sm leading-5 text-slate-400">
              {metaLabel}
            </p>
          </div>

          <div className="flex items-center gap-3 pt-0.5">
            <p className="whitespace-nowrap text-lg font-semibold tracking-tight text-slate-900">
              {formatTransactionAmount(transaction)}
            </p>
            <FontAwesomeIcon
              icon={faChevronRight}
              className="text-sm text-slate-300"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
