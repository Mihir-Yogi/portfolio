import Image from "next/image";
import Link from "next/link";
import type { ProjectData } from "@/lib/types";
import { ArrowRight } from "./ui";

export function ProjectCard({ project, large = false, priority = false }: { project: ProjectData; large?: boolean; priority?: boolean }) {
  const href = `/projects/${project.slug}`;
  return (
    <article className={`group ${large ? "grid gap-8 md:grid-cols-12 md:items-center" : "flex flex-col"}`}>
      <Link
        href={href}
        className={`relative block overflow-hidden rounded-2xl border border-line bg-paper-2 ${large ? "md:col-span-7" : ""}`}
        aria-label={`${project.title} — read case study`}
      >
        <div className="relative aspect-[16/10]">
          {project.coverUrl ? (
            <Image
              src={project.coverUrl}
              alt=""
              fill
              priority={priority}
              sizes={large ? "(min-width: 768px) 640px, 100vw" : "(min-width: 768px) 520px, 100vw"}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex size-full items-center justify-center display text-4xl text-muted">{project.title}</div>
          )}
        </div>
      </Link>

      <div className={large ? "md:col-span-5" : "mt-6"}>
        <div className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
          {project.category && <span>{project.category}</span>}
          {project.year && <span aria-hidden>·</span>}
          {project.year && <span>{project.year}</span>}
          {project.status === "ongoing" && (
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-accent normal-case tracking-normal">In progress</span>
          )}
        </div>
        <h3 className={`mt-3 font-semibold tracking-tight ${large ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          <Link href={href} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>
        {project.tagline && <p className="mt-2 text-ink-2">{project.tagline}</p>}
        {project.summary && <p className={`mt-3 text-[15px] leading-relaxed text-muted ${large ? "" : "line-clamp-3"}`}>{project.summary}</p>}
        {project.stack.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.stack.slice(0, large ? 8 : 5).map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        )}
        <Link href={href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent">
          Read case study <ArrowRight />
        </Link>
      </div>
    </article>
  );
}
