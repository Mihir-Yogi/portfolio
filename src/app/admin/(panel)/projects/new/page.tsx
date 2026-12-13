import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";
import { ProjectForm } from "@/components/admin/project-form";
import { requireAdmin } from "@/lib/session";

// Admin pages read the session cookie on every request.
export const instant = false;

export default async function NewProjectPage() {
  await requireAdmin();
  return (
    <>
      <Link href="/admin/projects" className="text-sm text-muted hover:text-ink">
        ← Projects
      </Link>
      <div className="mt-4">
        <PageHeader title="New project" description="Start with the basics. You can save it as a draft and finish later." />
      </div>
      <ProjectForm />
    </>
  );
}
