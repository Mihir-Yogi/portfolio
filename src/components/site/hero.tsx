import Image from "next/image";
import Link from "next/link";
import type { ExperienceData, ProjectData, SiteSettings } from "@/lib/types";
import { ArrowRight, ArrowUpRight, RichHeadline, StatusDot } from "./ui";

export function Hero({
  s,
  current,
  education,
  projectCount,
}: {
  s: SiteSettings;
  current?: ProjectData;
  education?: ExperienceData;
  projectCount: number;
}) {
  const facts = [
    { label: "Focus", value: s.role },
    education && { label: "Education", value: [education.organization || education.title, education.end].filter(Boolean).join(" · ") },
    projectCount > 0 && { label: "Selected work", value: `${projectCount} case ${projectCount === 1 ? "study" : "studies"}` },
    { label: "Based in", value: s.location },
  ].filter((f): f is { label: string; value: string } => !!f && !!f.value);

  return (
    <section className="relative overflow-hidden">
      {/* soft background wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(60%_60%_at_78%_20%,rgba(185,68,31,0.07),transparent_70%)]"
      />

      <div className="container-page grid items-center gap-12 pb-16 pt-12 sm:pt-16 md:grid-cols-12 md:gap-10 lg:gap-16 lg:pb-24 lg:pt-20">
        {/* Text */}
        <div className="md:col-span-7 motion-safe:animate-[rise_.7s_ease-out_both]">
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-ink">{s.name}</span>
            <span aria-hidden className="hidden h-px w-6 bg-line sm:inline-block" />
            <span className="hidden sm:inline">{s.role}</span>
          </p>

          <h1 className="display mt-6 text-[2.75rem] leading-[1.04] sm:text-6xl lg:text-[4.1rem]">
            <RichHeadline text={s.headline || s.name} />
          </h1>

          {s.intro && <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-2">{s.intro}</p>}

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary group">
              View selected work
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
            {s.resumeUrl ? (
              <a href={s.resumeUrl} target="_blank" rel="noopener" className="btn-secondary">
                Résumé <ArrowUpRight />
              </a>
            ) : (
              <a href="#contact" className="btn-secondary">
                Get in touch
              </a>
            )}
          </div>

          {s.availabilityText && (
            <p className="mt-8 inline-flex items-center gap-2.5 text-sm text-ink-2">
              <StatusDot on={s.available} />
              {s.availabilityText}
            </p>
          )}
        </div>

        {/* Photo */}
        {s.photoUrl && (
          <div className="md:col-span-5 motion-safe:animate-[rise_.9s_.1s_ease-out_both]">
            <figure className="relative mx-auto max-w-[26rem] md:ml-auto md:mr-0">
              {/* offset frame */}
              <div aria-hidden className="absolute -right-3 -top-3 hidden h-full w-full rounded-[1.75rem] border border-line md:block" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-paper-2 shadow-[0_30px_60px_-30px_rgba(23,23,26,0.35)]">
                <Image
                  src={s.photoUrl}
                  alt={`Portrait of ${s.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, (min-width: 768px) 40vw, 90vw"
                  className="object-cover"
                />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" />
              </div>

              {current && (
                <Link
                  href={`/projects/${current.slug}`}
                  className="group absolute -bottom-6 left-4 right-4 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/85 p-3 pr-4 shadow-[0_12px_30px_-12px_rgba(23,23,26,0.35)] backdrop-blur-md transition-colors hover:bg-white sm:left-6 sm:right-auto sm:max-w-[19rem] md:-left-8"
                >
                  {current.coverUrl && (
                    <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-paper-2">
                      <Image src={current.coverUrl} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Featured project</span>
                    <span className="block truncate text-sm font-medium text-ink">{current.title}</span>
                  </span>
                  <ArrowUpRight className="size-3.5 shrink-0 text-muted transition-colors group-hover:text-accent" />
                </Link>
              )}

              {s.location && (
                <figcaption className="absolute right-4 top-4 rounded-full bg-black/35 px-3 py-1 text-xs text-white backdrop-blur-sm">
                  {s.location}
                </figcaption>
              )}
            </figure>
          </div>
        )}
      </div>

      {/* Facts strip */}
      {facts.length > 0 && (
        <div className="container-page">
          <dl className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line ${facts.length >= 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
            {facts.map((f) => (
              <div key={f.label} className="bg-paper px-5 py-5 md:py-6">
                <dt className="eyebrow">{f.label}</dt>
                <dd className="mt-2 text-sm leading-snug text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}
