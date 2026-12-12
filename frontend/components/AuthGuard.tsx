"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { getToken } from "./auth";

/**
 * Sends signed-out visitors to /signin and brings them back to the page they
 * asked for afterwards (the sign-in page already honours ?next=).
 */
export default function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (getToken()) {
      // Browser storage is only readable after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAllowed(true);
    } else {
      router.replace(`/signin?next=${encodeURIComponent(pathname)}`);
    }
  }, [pathname, router]);

  if (!allowed) {
    return (
      <main
        role="status"
        aria-live="polite"
        className="flex min-h-screen items-center justify-center bg-[#f2f7f1] text-slate-600"
      >
        <p className="text-sm font-medium">Checking your session…</p>
      </main>
    );
  }

  return <>{children}</>;
}
