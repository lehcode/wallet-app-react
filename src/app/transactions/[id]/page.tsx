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
      value: formatTransactionDateLabel(transaction.date),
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
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#ffffff_0%,_#f6f1ea_45%,_#efe8de_100%)] px-4 py-6 text-slate-950 sm:py-10">
      <main className="mx-auto flex w-full max-w-[420px] flex-col gap-4 rounded-[34px] border border-white/60 bg-[rgba(250,248,245,0.96)] p-4 shadow-[0_25px_80px_rgba(95,78,58,0.18)] backdrop-blur">
        <Link
          href="/"
          className="inline-flex items-center gap-2 self-start rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition hover:text-slate-950"
        >
          <FontAwesomeIcon icon={faArrowLeftLong} className="text-xs" />
          Back
        </Link>

        <section className="rounded-[28px] bg-white p-5 shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
          <div className="flex items-start gap-4">
            <TransactionIcon
              iconKey={transaction.iconKey}
              iconColor={transaction.iconColor}
              className="h-14 w-14 text-xl"
            />

            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-400">
                Transaction Detail
              </p>
              <h1 className="mt-1 text-[1.9rem] font-semibold leading-none tracking-tight text-slate-950">
                {transaction.name}
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {transaction.pending ? "Pending" : "Posted"} transaction
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-[24px] bg-slate-950 px-5 py-6 text-white">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-white/60">
              Amount
            </p>
            <p className="mt-2 text-[2.5rem] font-semibold leading-none tracking-tight">
              {formatTransactionAmount(transaction)}
            </p>
          </div>

          <dl className="mt-6 divide-y divide-slate-100">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="grid grid-cols-[110px_minmax(0,1fr)] gap-4 py-4"
              >
                <dt className="text-sm font-semibold text-slate-400">
                  {detail.label}
                </dt>
                <dd className="min-w-0 text-sm leading-6 text-slate-700">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </div>
  );
}
