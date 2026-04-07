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
  const dateLabel =
    transaction.displayDateLabel ?? formatTransactionDateLabel(transaction.date);
  const metaLabel = transaction.authorizedUser
    ? `${transaction.authorizedUser} - ${dateLabel}`
    : dateLabel;
  const description = transaction.pending
    ? `Pending - ${transaction.description}`
    : transaction.description;

  return (
    <Link
      href={`/transactions/${transaction.id}`}
      className="flex items-center gap-2.5 rounded-[10px] border border-[#ededf2] bg-white px-2.5 py-2 shadow-[0_1px_0_rgba(15,23,42,0.03)] transition hover:bg-[#fcfcfd]"
    >
      <TransactionIcon
        iconKey={transaction.iconKey}
        iconColor={transaction.iconColor}
        iconForegroundColor={transaction.iconForegroundColor}
        iconLabel={transaction.iconLabel}
        className="h-9 w-9 rounded-[7px] text-[0.95rem]"
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="truncate text-[0.95rem] font-semibold leading-4 tracking-tight text-[#21252c]">
              {transaction.name}
            </h2>
            <p className="truncate text-[0.82rem] leading-4 text-[#9a9ca5]">
              {description}
            </p>
            <p className="truncate text-[0.82rem] leading-4 text-[#9a9ca5]">
              {metaLabel}
            </p>
          </div>

          <div className="flex items-center gap-2 pt-0.5">
            <div className="min-w-[3.8rem] text-right">
              <p className="whitespace-nowrap text-[0.95rem] font-medium leading-4 tracking-tight text-[#1f232b]">
                {formatTransactionAmount(transaction)}
              </p>
              <p className="mt-1 text-[0.67rem] font-semibold leading-3 text-[#c0c2cb]">
                {transaction.rewardRate ?? ""}
              </p>
            </div>
            <FontAwesomeIcon
              icon={faChevronRight}
              className="text-[0.75rem] text-[#d6d7dd]"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
