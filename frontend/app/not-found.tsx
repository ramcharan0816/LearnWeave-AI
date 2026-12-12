import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f2f7f1] px-5 text-slate-800">
      <div className="max-w-md text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-slate-600">
          The link may be broken or the page may have moved. Head back to a
          page that does exist.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/home-dashboard"
            className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
          >
            Go to dashboard
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-white"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
