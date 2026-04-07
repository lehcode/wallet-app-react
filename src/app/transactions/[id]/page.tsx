import { TransactionIcon } from "@/components/transactions/transaction-icon";
import { getTransactionById } from "@/data/wallet-data";
import { formatTransactionAmount } from "@/utils/currency";
import {
  formatDetailDate,
  formatTransactionDateLabel,
} from "@/utils/date";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { notFound } from "next/navigation";

type TransactionDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function TransactionDetailPage({
  params,
}: TransactionDetailPageProps) {
  const { id } = await params;
  const transaction = getTransactionById(id);

  if (!transaction) {
    notFound();
  }

  const details = [
    {
      label: "Transaction ID",
      value: transaction.id,
    },
    {
      label: "Type",
      value: transaction.type === "payment" ? "Payment" : "Credit",
    },
    {
      label: "Status",
      value: transaction.pending ? "Pending" : "Posted",
    },
    {
      label: "Date",
      value: formatDetailDate(transaction.date),
    },
    {
      label: "Relative Date",
      value:
        transaction.displayDateLabel ?? formatTransactionDateLabel(transaction.date),
    },
    {
      label: "Reward Rate",
      value: transaction.rewardRate,
    },
    {
      label: "Description",
      value: transaction.description,
    },
    {
      label: "Authorized User",
      value: transaction.authorizedUser,
    },
    {
      label: "Location",
      value: transaction.location,
    },
    {
      label: "Source",
      value: transaction.source,
    },
  ].filter((detail) => detail.value);

  return (
    <div className="min-h-screen bg-[#f4f4f8] px-[10px] py-[14px] text-[#1d1f24]">
      <main className="mx-auto flex w-full max-w-[304px] flex-col gap-3 bg-[#f4f4f8]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 self-start rounded-[999px] bg-white px-3 py-2 text-[12px] font-semibold text-[#4f525a] shadow-[0_1px_0_rgba(15,23,42,0.04)] transition hover:text-[#13151a]"
        >
          <FontAwesomeIcon icon={faArrowLeftLong} className="text-xs" />
          Back
        </Link>

        <section className="rounded-[14px] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
          <div className="flex items-start gap-3">
            <TransactionIcon
              iconKey={transaction.iconKey}
              iconColor={transaction.iconColor}
              iconForegroundColor={transaction.iconForegroundColor}
              iconLabel={transaction.iconLabel}
              className="h-11 w-11 rounded-[8px] text-[0.95rem]"
            />

            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#b0b2bb]">
                Transaction Detail
              </p>
              <h1 className="mt-1 text-[24px] font-semibold leading-none tracking-[-0.03em] text-[#15171c]">
                {transaction.name}
              </h1>
              <p className="mt-2 text-[12px] leading-5 text-[#9a9ca5]">
                {transaction.pending ? "Pending" : "Posted"} transaction
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-[12px] bg-[#15171c] px-4 py-5 text-white">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/60">
              Amount
            </p>
            <p className="mt-2 text-[30px] font-semibold leading-none tracking-[-0.03em]">
              {formatTransactionAmount(transaction)}
            </p>
          </div>

          <dl className="mt-5 divide-y divide-[#f0f0f3]">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="grid grid-cols-[92px_minmax(0,1fr)] gap-3 py-3"
              >
                <dt className="text-[12px] font-semibold text-[#b0b2bb]">
                  {detail.label}
                </dt>
                <dd className="min-w-0 text-[12px] leading-5 text-[#555861]">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mx-auto mt-[2px] h-[5px] w-[110px] rounded-full bg-black" />
      </main>
    </div>
  );
}
