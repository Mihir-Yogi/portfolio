import Image from "next/image";
import { ContactForm } from "@/components/site/contact-form";
import { Hero } from "@/components/site/hero";
import { ProjectCard } from "@/components/site/project-card";
import { ArrowUpRight, Paragraphs, SectionHeader } from "@/components/site/ui";
import { getCertifications, getExperience, getPublishedProjects, getSettings } from "@/lib/data";

export default async function HomePage() {
  const [s, projects, experience, certifications] = await Promise.all([
    getSettings(),
    getPublishedProjects(),
    getExperience(),
    getCertifications(),
  ]);

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const work = experience.filter((e) => e.kind === "work");
  const education = experience.filter((e) => e.kind === "education");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: s.name,
    jobTitle: s.role,
    email: s.email ? `mailto:${s.email}` : undefined,
    address: s.location || undefined,
    sameAs: s.socials.map((l) => l.url),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <Hero s={s} current={featured[0] ?? projects[0]} education={education[0]} projectCount={projects.length} />

      {/* ---------------- Work ---------------- */}
      {projects.length > 0 && (
        <section id="work" className="container-page scroll-mt-20 py-20 md:py-28">
          <SectionHeader index="01" title="Selected work" aside={<p className="text-sm text-muted">{projects.length} projects</p>} />
          <div className="space-y-20 md:space-y-28">
            {featured.map((p, i) => (
              <ProjectCard key={p.id} project={p} large priority={i === 0} />
            ))}
            {rest.length > 0 && (
              <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
                {rest.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------------- About ---------------- */}
      <section id="about" className="scroll-mt-20 border-y border-line bg-white">
        <div className="container-page py-20 md:py-28">
          <SectionHeader index="02" title="About" />
          <div className="grid gap-12 md:grid-cols-12 lg:gap-16">
            {s.aboutPhotoUrl && (
              <div className="md:col-span-5 lg:col-span-4">
                <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-[1.5rem] bg-paper-2 md:sticky md:top-24">
                  <Image src={s.aboutPhotoUrl} alt={`${s.name}`} fill sizes="(min-width: 768px) 380px, 90vw" className="object-cover" />
                </div>
              </div>
            )}
            <div className={s.aboutPhotoUrl ? "md:col-span-7 lg:col-span-8" : "md:col-span-12 lg:max-w-3xl"}>
              <Paragraphs text={s.about} className="text-lg leading-relaxed text-ink-2 [&>p:first-child]:text-xl [&>p:first-child]:text-ink" />
              {s.skills.length > 0 && (
                <div className="mt-12">
                  <h3 className="eyebrow mb-5">Toolkit</h3>
                  <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                    {s.skills.map((g) => (
                      <div key={g.name} className="bg-white p-5">
                        <dt className="text-sm font-medium text-ink">{g.name}</dt>
                        <dd className="mt-3 flex flex-wrap gap-1.5">
                          {g.items.map((item) => (
                            <span key={item} className="chip bg-paper">
                              {item}
                            </span>
                          ))}
                        </dd>
                      </div>
                    ))}
                    {s.skills.length % 2 === 1 && <div aria-hidden className="hidden bg-white sm:block" />}
                  </dl>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Experience ---------------- */}
      {(work.length > 0 || education.length > 0 || certifications.length > 0) && (
        <section id="experience" className="container-page scroll-mt-20 py-20 md:py-28">
          <SectionHeader index="03" title="Experience & education" />
          <div className="space-y-16">
            {[
              { label: "Experience", items: work },
              { label: "Education", items: education },
            ]
              .filter((g) => g.items.length)
              .map((group) => (
                <div key={group.label} className="grid gap-6 md:grid-cols-12">
                  <h3 className="eyebrow md:col-span-3 md:pt-1">{group.label}</h3>
                  <ol className="divide-y divide-line border-t border-line md:col-span-9">
                    {group.items.map((e) => (
                      <li key={e.id} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
                        <div>
                          <p className="font-medium text-ink">{e.title}</p>
                          <p className="mt-0.5 text-ink-2">
                            {[e.organization, e.location].filter(Boolean).join(" · ")}
                          </p>
                          {e.description && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{e.description}</p>}
                          {e.highlights.length > 0 && (
                            <ul className="mt-3 list-disc space-y-1 pl-5 text-[15px] text-muted marker:text-line">
                              {e.highlights.map((h) => (
                                <li key={h}>{h}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <p className="font-mono text-xs text-muted sm:pt-1 sm:text-right">
                          {[e.start, e.end].filter(Boolean).join(" — ")}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}

            {certifications.length > 0 && (
              <div className="grid gap-6 md:grid-cols-12">
                <h3 className="eyebrow md:col-span-3 md:pt-1">Certifications</h3>
                <ul className="divide-y divide-line border-t border-line md:col-span-9">
                  {certifications.map((c) => (
                    <li key={c.id} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-4">
                      <p className="text-ink">
                        {c.url ? (
                          <a href={c.url} target="_blank" rel="noopener" className="link-underline">
                            {c.name}
                          </a>
                        ) : (
                          c.name
                        )}
                        {c.issuer && <span className="text-muted"> — {c.issuer}</span>}
                      </p>
                      <p className="font-mono text-xs text-muted">{c.date}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------------- Contact ---------------- */}
      <section id="contact" className="scroll-mt-20 border-t border-line bg-paper-2">
        <div className="container-page grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-5">
            <p className="eyebrow">04 — Contact</p>
            <h2 className="display mt-4 text-4xl leading-tight sm:text-5xl">
              Let&rsquo;s work <em className="text-accent">together.</em>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-ink-2">
              I&rsquo;m open to internships, freelance projects and collaborations. Send a message or reach me directly.
            </p>
            <ul className="mt-8 space-y-3 text-[15px]">
              {s.email && (
                <li>
                  <a href={`mailto:${s.email}`} className="link-underline">
                    {s.email}
                  </a>
                </li>
              )}
              {s.showPhone && s.phone && (
                <li>
                  <a href={`tel:${s.phone.replace(/\s+/g, "")}`} className="link-underline">
                    {s.phone}
                  </a>
                </li>
              )}
              {s.socials.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 link-underline">
                    {l.label} <ArrowUpRight className="size-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
