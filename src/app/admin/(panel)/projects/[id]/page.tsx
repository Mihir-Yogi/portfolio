import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteProject } from "@/app/actions/admin";
import { ConfirmSubmit } from "@/components/admin/form-bits";
import { PageHeader } from "@/components/admin/page-header";
import { ProjectForm } from "@/components/admin/project-form";
import { adminProject } from "@/lib/admin-data";

// Admin pages read the session cookie on every request.
export const instant = false;

export default async function EditProjectPage({ params, searchParams }: PageProps<"/admin/projects/[id]">) {
  const { id } = await params;
  const { created } = await searchParams;
  const project = await adminProject(id);
  if (!project) notFound();

  return (
    <>
      <Link href="/admin/projects" className="text-sm text-muted hover:text-ink">
        ← Projects
      </Link>
      <div className="mt-4">
        <PageHeader
          title={project.title}
          description={project.published ? "Published" : "Draft — not visible on the site"}
          actions={
            <>
              {project.published && (
                <a href={`/projects/${project.slug}`} target="_blank" rel="noopener" className="btn-secondary">
                  View on site ↗
                </a>
              )}
              <form action={deleteProject.bind(null, project.id)}>
                <ConfirmSubmit message={`Delete "${project.title}"? This can't be undone.`} className="btn-ghost text-accent hover:bg-accent-soft">
                  Delete
                </ConfirmSubmit>
              </form>
            </>
          }
        />
      </div>
      <ProjectForm key={project.id} project={project} created={created === "1"} />
    </>
  );
}
