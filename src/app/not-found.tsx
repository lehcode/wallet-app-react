import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#ffffff_0%,_#f6f1ea_45%,_#efe8de_100%)] px-4 py-6">
      <main className="mx-auto flex w-full max-w-[420px] flex-col items-start gap-6 rounded-[34px] border border-white/60 bg-[rgba(250,248,245,0.96)] p-6 shadow-[0_25px_80px_rgba(95,78,58,0.18)]">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
          404
        </p>
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
            Transaction not found
          </h1>
          <p className="max-w-[28ch] text-base leading-7 text-slate-500">
            The transaction you were looking for does not exist or is no longer
            available.
          </p>
        </div>
        <Link
          href="/"
          className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Return to dashboard
        </Link>
      </main>
    </div>
  );
}
