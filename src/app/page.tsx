import { TransactionRow } from "@/components/transactions/transaction-row";
import { getLatestTransactions, getWalletData } from "@/data/wallet-data";
import { formatCurrency } from "@/utils/currency";
import { formatDailyPoints, getDailyPointsForDate } from "@/utils/points";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

export default function Home() {
  const walletData = getWalletData();
  const latestTransactions = getLatestTransactions();
  const availableBalance = walletData.cardLimit - walletData.cardBalance;
  const dailyPoints = formatDailyPoints(getDailyPointsForDate());

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#ffffff_0%,_#f6f1ea_45%,_#efe8de_100%)] px-4 py-6 text-slate-950 sm:py-10">
      <main className="mx-auto flex w-full max-w-[420px] flex-col gap-5 rounded-[34px] border border-white/60 bg-[rgba(250,248,245,0.96)] p-4 shadow-[0_25px_80px_rgba(95,78,58,0.18)] backdrop-blur">
        <section className="grid grid-cols-2 gap-3">
          <article className="rounded-[22px] bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-medium text-slate-500">Card Balance</p>
            <p className="mt-1 text-[2rem] font-semibold leading-none tracking-tight text-slate-950">
              {formatCurrency(walletData.cardBalance)}
            </p>
            <p className="mt-2 text-sm font-medium text-slate-400">
              {formatCurrency(availableBalance)} Available
            </p>
          </article>

          <article className="row-span-2 flex min-h-[170px] flex-col justify-between rounded-[22px] bg-[#f7f5f2] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
            <div>
              <p className="text-base font-semibold text-slate-800">
                No Payment Due
              </p>
              <p className="mt-1 max-w-[14ch] text-sm leading-5 text-slate-400">
                You&apos;ve paid your {walletData.statementMonth} balance.
              </p>
            </div>

            <div className="flex justify-end">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl text-slate-900 shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
                <FontAwesomeIcon icon={faCheck} />
              </span>
            </div>
          </article>

          <article className="rounded-[22px] bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-medium text-slate-500">Daily Points</p>
            <p className="mt-1 text-[1.65rem] font-semibold leading-none tracking-tight text-slate-950">
              {dailyPoints}
            </p>
          </article>
        </section>

        <section className="flex flex-col gap-3">
          <header className="px-1">
            <h1 className="text-[1.95rem] font-semibold tracking-tight text-slate-950">
              Latest Transactions
            </h1>
          </header>

          <div className="flex flex-col gap-3">
            {latestTransactions.map((transaction) => (
              <TransactionRow key={transaction.id} transaction={transaction} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
