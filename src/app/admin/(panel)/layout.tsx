import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { logout } from "@/app/actions/auth";
import { AdminNav } from "@/components/admin/nav";
import { adminCounts } from "@/lib/admin-data";

export const instant = false;

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

async function NavWithCounts() {
  const { unread } = await adminCounts();
  return <AdminNav unread={unread} />;
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-paper-2/60 lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className="border-b border-line bg-paper-2 lg:sticky lg:top-0 lg:h-dvh lg:border-b-0 lg:border-r">
        <div className="flex h-full flex-col gap-4 p-4 lg:p-5">
          <div className="flex items-center justify-between lg:block">
            <Link href="/admin" className="flex items-center gap-2 text-sm font-semibold">
              <span className="inline-flex size-7 items-center justify-center rounded-md bg-ink font-serif text-sm text-paper">MY</span>
              Portfolio admin
            </Link>
          </div>
          <Suspense fallback={<AdminNav />}>
            <NavWithCounts />
          </Suspense>
          <div className="mt-auto hidden space-y-1 border-t border-line pt-4 lg:block">
            <a href="/" target="_blank" rel="noopener" className="block rounded-lg px-3 py-2 text-sm text-ink-2 hover:bg-white/60">
              View live site ↗
            </a>
            <form action={logout}>
              <button type="submit" className="w-full rounded-lg px-3 py-2 text-left text-sm text-ink-2 hover:bg-white/60">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>
      <main className="min-w-0 px-4 py-8 sm:px-8 lg:py-10">
        <div className="mx-auto max-w-5xl">
          <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>{children}</Suspense>
        </div>
        <div className="mt-10 flex gap-4 border-t border-line pt-4 text-sm lg:hidden">
          <a href="/" target="_blank" rel="noopener" className="text-ink-2">
            View live site ↗
          </a>
          <form action={logout}>
            <button type="submit" className="text-ink-2">
              Sign out
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
