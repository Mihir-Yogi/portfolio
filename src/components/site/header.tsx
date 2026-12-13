import Link from "next/link";
import { getSettings } from "@/lib/data";

const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export async function SiteHeader() {
  const s = await getSettings();
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-white focus:px-3 focus:py-1.5 focus:text-sm">
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="text-[15px] font-semibold tracking-tight">
          {s.name || "Portfolio"}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-1 text-sm">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-full px-3 py-1.5 text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink ${
                n.label === "Contact" ? "" : "hidden md:inline-flex"
              }`}
            >
              {n.label}
            </Link>
          ))}
          {s.resumeUrl && (
            <a href={s.resumeUrl} target="_blank" rel="noopener" className="btn-secondary ml-2 py-1.5">
              Résumé
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
