"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { clearSession } from "./auth";

const items = [
  { label: "Dashboard", href: "/home-dashboard", match: "/home-dashboard" },
  { label: "My Documents", href: "/documents", match: "/documents" },
  { label: "My Learning", href: "/learning", match: "/learning" },
  { label: "AI Tutor", href: "/documents#ai-tutor", match: null },
  { label: "Assessments", href: "/assessments", match: "/assessments" },
  { label: "Knowledge Map", href: "/knowledge-map", match: "/knowledge-map" },
  { label: "Profile", href: "/profile", match: "/profile" },
];

/** Shared top navigation for signed-in pages. */
export default function AppNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  function signOut() {
    clearSession();
    router.replace("/signin");
  }

  const linkClass = (active: boolean) =>
    `whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
      active
        ? "bg-emerald-50 text-emerald-700"
        : "text-slate-600 hover:bg-slate-50 hover:text-emerald-700"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link
          href="/home-dashboard"
          className="text-lg font-extrabold tracking-tight text-slate-900"
        >
          LearnWeave <span className="text-emerald-700">AI</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {items.map((item) => {
            const active = item.match === pathname;
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={linkClass(active)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={signOut}
            className="hidden rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 lg:inline-flex"
          >
            Sign out
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Toggle navigation"
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-slate-100 bg-white p-3 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="grid grid-cols-2 gap-2">
            {items.map((item) => {
              const active = item.match === pathname;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={linkClass(active)}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={signOut}
              className="rounded-xl border border-red-200 px-3 py-2.5 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              Sign out
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
