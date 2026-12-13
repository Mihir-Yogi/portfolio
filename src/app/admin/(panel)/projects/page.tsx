import Link from "next/link";
import { moveProject, toggleProjectPublished } from "@/app/actions/admin";
import { PendingButton } from "@/components/admin/form-bits";
import { PageHeader } from "@/components/admin/page-header";
import { adminProjects } from "@/lib/admin-data";

// Admin pages read the session cookie on every request.
export const instant = false;

export default async function AdminProjectsPage() {
  const projects = await adminProjects();

  return (
    <>
      <PageHeader
        title="Projects"
        description="Order here is the order on your site. Featured projects are shown large at the top."
        actions={
          <Link href="/admin/projects/new" className="btn-primary">
            New project
          </Link>
        }
      />

      {projects.length === 0 ? (
        <div className="card px-6 py-16 text-center">
          <p className="font-medium">No projects yet</p>
          <p className="mt-1 text-sm text-muted">Create your first case study to show it on the site.</p>
          <Link href="/admin/projects/new" className="btn-primary mt-6">
            New project
          </Link>
        </div>
      ) : (
        <ul className="card divide-y divide-line">
          {projects.map((p, i) => (
            <li key={p.id} className="flex items-center gap-4 px-4 py-3">
              <div className="flex flex-col">
                <form action={moveProject.bind(null, p.id, -1)}>
                  <PendingButton title="Move up" className="rounded p-1 text-muted hover:bg-paper-2 hover:text-ink disabled:opacity-30">
                    <Chevron up />
                  </PendingButton>
                </form>
                <form action={moveProject.bind(null, p.id, 1)}>
                  <PendingButton title="Move down" className="rounded p-1 text-muted hover:bg-paper-2 hover:text-ink disabled:opacity-30">
                    <Chevron />
                  </PendingButton>
                </form>
              </div>
              <div className="relative hidden h-12 w-20 shrink-0 overflow-hidden rounded-md border border-line bg-paper-2 sm:block">
                {p.coverUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.coverUrl} alt="" className="size-full object-cover" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Link href={`/admin/projects/${p.id}`} className="font-medium hover:text-accent">
                  {p.title}
                </Link>
                <p className="truncate text-sm text-muted">
                  /projects/{p.slug} {p.featured && <span className="ml-2 chip py-0">Featured</span>}
                  {p.status === "ongoing" && <span className="ml-2 chip py-0">In progress</span>}
                </p>
              </div>
              <span className="hidden font-mono text-xs text-muted md:inline">#{i + 1}</span>
              <form action={toggleProjectPublished.bind(null, p.id)}>
                <PendingButton
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    p.published ? "bg-ok/10 text-ok hover:bg-ok/15" : "bg-paper-2 text-muted hover:bg-line"
                  }`}
                  title={p.published ? "Published — click to unpublish" : "Draft — click to publish"}
                >
                  {p.published ? "Published" : "Draft"}
                </PendingButton>
              </form>
              <Link href={`/admin/projects/${p.id}`} className="btn-ghost py-1.5 text-sm">
                Edit
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Chevron({ up }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={`size-3.5 ${up ? "rotate-180" : ""}`} fill="none" aria-hidden>
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
