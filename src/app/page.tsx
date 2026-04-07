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
    <div className="min-h-screen bg-[#f4f4f8] px-[10px] py-[14px] text-[#1d1f24]">
      <main className="mx-auto flex w-full max-w-[304px] flex-col gap-4 rounded-none bg-[#f4f4f8]">
        <section className="grid grid-cols-2 gap-[8px]">
          <article className="rounded-[12px] bg-white px-[11px] py-[10px] shadow-[0_1px_0_rgba(15,23,42,0.04)]">
            <p className="text-[13px] leading-4 text-[#50525c]">Card Balance</p>
            <p className="mt-[3px] text-[17px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#16181d]">
              {formatCurrency(walletData.cardBalance)}
            </p>
            <p className="mt-[4px] text-[11px] font-medium leading-4 text-[#b6b8c0]">
              {formatCurrency(availableBalance)} Available
            </p>
          </article>

          <article className="row-span-2 flex min-h-[126px] flex-col justify-between rounded-[12px] bg-white px-[11px] py-[10px] shadow-[0_1px_0_rgba(15,23,42,0.04)]">
            <div>
              <p className="text-[13px] leading-4 text-[#3a3c44]">
                No Payment Due
              </p>
              <p className="mt-[3px] max-w-[14ch] text-[11px] leading-[1.35] text-[#9fa1aa]">
                You&apos;ve paid your {walletData.statementMonth} balance.
              </p>
            </div>

            <div className="flex justify-end">
              <span className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#f1f1f3] text-[22px] text-[#101216]">
                <FontAwesomeIcon icon={faCheck} />
              </span>
            </div>
          </article>

          <article className="rounded-[12px] bg-white px-[11px] py-[10px] shadow-[0_1px_0_rgba(15,23,42,0.04)]">
            <p className="text-[13px] leading-4 text-[#50525c]">Daily Points</p>
            <p className="mt-[3px] text-[17px] font-medium leading-[1.05] tracking-[-0.03em] text-[#8d8f97]">
              {dailyPoints}
            </p>
          </article>
        </section>

        <section className="flex flex-col gap-[8px]">
          <header className="px-[2px]">
            <h1 className="text-[17px] font-semibold tracking-[-0.03em] text-[#14161b]">
              Latest Transactions
            </h1>
          </header>

          <div className="flex flex-col gap-[4px]">
            {latestTransactions.map((transaction) => (
              <TransactionRow key={transaction.id} transaction={transaction} />
            ))}
          </div>
        </section>

        <div className="mx-auto mt-[2px] h-[5px] w-[110px] rounded-full bg-black" />
      </main>
    </div>
  );
}
