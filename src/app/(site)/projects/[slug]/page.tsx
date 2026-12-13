import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, ArrowUpRight, Paragraphs } from "@/components/site/ui";
import { getProjectBySlug, getPublishedProjects } from "@/lib/data";

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  // Cache Components needs at least one param to validate the route at build time.
  return projects.length ? projects.map((p) => ({ slug: p.slug })) : [{ slug: "__none" }];
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProjectBySlug(slug);
  if (!p) return { title: "Project not found" };
  return {
    title: p.title,
    description: p.summary || p.tagline,
    openGraph: { title: p.title, description: p.summary || p.tagline, images: p.coverUrl ? [{ url: p.coverUrl }] : undefined },
  };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<div className="container-page min-h-[60vh] pt-16" aria-busy="true" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, all] = await Promise.all([getProjectBySlug(slug), getPublishedProjects()]);
  if (!p) notFound();

  const idx = all.findIndex((x) => x.id === p.id);
  const next = all.length > 1 ? all[(idx + 1) % all.length] : null;

  const meta = [
    { label: "Role", value: p.role },
    { label: "Year", value: p.year },
    { label: "Status", value: p.status === "ongoing" ? "In progress" : "Completed" },
    { label: "Category", value: p.category },
  ].filter((m) => m.value);

  const sections = [
    { title: "Overview", body: p.overview },
    { title: "The challenge", body: p.challenge },
    { title: "Approach", body: p.solution },
  ].filter((s) => s.body);

  return (
    <article>
      <header className="container-page pb-12 pt-12 sm:pt-16">
        <Link href="/#work" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
          <ArrowRight className="size-3.5 rotate-180" /> All work
        </Link>
        <h1 className="display mt-8 max-w-4xl text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">{p.title}</h1>
        {p.tagline && <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-2">{p.tagline}</p>}

        <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12">
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:col-span-8">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="eyebrow">{m.label}</dt>
                <dd className="mt-1.5 text-sm text-ink">{m.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-start gap-3 md:col-span-4 md:justify-end">
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener" className="btn-primary">
                Visit live site <ArrowUpRight />
              </a>
            )}
            {p.repoUrl && (
              <a href={p.repoUrl} target="_blank" rel="noopener" className="btn-secondary">
                Source code <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
      </header>

      {p.coverUrl && (
        <div className="container-page">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-paper-2">
            <Image src={p.coverUrl} alt={`${p.title} screenshot`} fill priority sizes="(min-width: 1120px) 1060px, 100vw" className="object-cover" />
          </div>
        </div>
      )}

      <div className="container-page grid gap-14 py-16 md:grid-cols-12 md:py-24">
        <aside className="md:col-span-4">
          <div className="md:sticky md:top-24">
            {p.stack.length > 0 && (
              <>
                <h2 className="eyebrow">Technology</h2>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </aside>

        <div className="space-y-14 md:col-span-8">
          {p.summary && <p className="text-xl leading-relaxed text-ink">{p.summary}</p>}

          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="display text-3xl">{s.title}</h2>
              <Paragraphs text={s.body} className="mt-4 text-[17px] leading-relaxed text-ink-2" />
            </section>
          ))}

          {p.features.length > 0 && (
            <section>
              <h2 className="display text-3xl">Key features</h2>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {p.features.map((f, i) => (
                  <li key={i} className="flex gap-5 py-4 text-[16px] leading-relaxed text-ink-2">
                    <span className="font-mono text-xs text-muted pt-1.5">{String(i + 1).padStart(2, "0")}</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {p.architecture.length > 0 && (
            <section>
              <h2 className="display text-3xl">Architecture</h2>
              <dl className="mt-5 divide-y divide-line border-y border-line">
                {p.architecture.map((a) => (
                  <div key={a.label} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="text-sm font-medium text-ink">{a.label}</dt>
                    <dd className="text-[15px] leading-relaxed text-muted">{a.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {p.outcome && (
            <section>
              <h2 className="display text-3xl">Outcome</h2>
              <Paragraphs text={p.outcome} className="mt-4 text-[17px] leading-relaxed text-ink-2" />
            </section>
          )}

          {p.gallery.length > 0 && (
            <section className="space-y-6">
              {p.gallery.map((src) => (
                <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-paper-2">
                  <Image src={src} alt="" fill sizes="(min-width: 768px) 700px, 100vw" className="object-cover" />
                </div>
              ))}
            </section>
          )}
        </div>
      </div>

      {next && (
        <div className="border-t border-line">
          <Link href={`/projects/${next.slug}`} className="container-page group flex items-center justify-between gap-6 py-14">
            <div>
              <p className="eyebrow">Next project</p>
              <p className="display mt-2 text-3xl transition-colors group-hover:text-accent sm:text-4xl">{next.title}</p>
            </div>
            <ArrowRight className="size-6 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      )}
    </article>
  );
}
