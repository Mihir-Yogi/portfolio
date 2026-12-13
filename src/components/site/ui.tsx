import type { ReactNode } from "react";

/** Renders plain text with blank-line separated paragraphs. */
export function Paragraphs({ text, className = "" }: { text: string; className?: string }) {
  const parts = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (!parts.length) return null;
  return (
    <div className={`prose-body ${className}`}>
      {parts.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

export function SectionHeader({ index, title, aside }: { index: string; title: string; aside?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5 sm:mb-14">
      <div className="flex items-baseline gap-4">
        <span className="eyebrow">{index}</span>
        <h2 className="display text-3xl sm:text-4xl">{title}</h2>
      </div>
      {aside}
    </div>
  );
}

export function ArrowUpRight({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M5 11L11 5M11 5H6M11 5V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StatusDot({ on }: { on: boolean }) {
  return (
    <span className="relative inline-flex size-2">
      {on && <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok/50" />}
      <span className={`relative inline-flex size-2 rounded-full ${on ? "bg-ok" : "bg-muted"}`} />
    </span>
  );
}

/** Headline text where *words in asterisks* are set in the italic accent style. */
export function RichHeadline({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={i} className="whitespace-nowrap italic text-accent">
            {part.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export const isExternal =(url: string) => /^https?:\/\//.test(url);
