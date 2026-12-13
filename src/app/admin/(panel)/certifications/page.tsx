import Link from "next/link";
import { deleteCertification, moveCertification, saveCertification } from "@/app/actions/admin";
import { ActionForm, ConfirmSubmit, Field, PendingButton, Section } from "@/components/admin/form-bits";
import { PageHeader } from "@/components/admin/page-header";
import { adminCertifications } from "@/lib/admin-data";

// Admin pages read the session cookie on every request.
export const instant = false;

export default async function CertificationsPage({ searchParams }: PageProps<"/admin/certifications">) {
  const sp = await searchParams;
  const items = await adminCertifications();
  const editing = typeof sp.edit === "string" ? items.find((i) => i.id === sp.edit) : undefined;
  const showForm = !!editing || sp.new === "1";

  return (
    <>
      <PageHeader
        title="Certifications"
        description="Listed under Experience & education on the home page."
        actions={
          <Link href="/admin/certifications?new=1" className="btn-primary">
            Add certification
          </Link>
        }
      />

      {showForm && (
        <div className="mb-8">
          <ActionForm key={editing?.id ?? "new"} action={saveCertification} submitLabel={editing ? "Save changes" : "Add certification"}>
            <div className="card p-4 sm:p-8">
              {editing && <input type="hidden" name="id" value={editing.id} />}
              <Section title={editing ? "Edit certification" : "New certification"}>
                <Field label="Name" name="name" required defaultValue={editing?.name} />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Issuer" name="issuer" defaultValue={editing?.issuer} placeholder="IBM" />
                  <Field label="Date" name="date" defaultValue={editing?.date} placeholder="May 2024" />
                </div>
                <Field label="Credential URL" name="url" type="url" defaultValue={editing?.url} placeholder="https://" />
              </Section>
              <Link href="/admin/certifications" className="text-sm text-muted hover:text-ink">
                Cancel
              </Link>
            </div>
          </ActionForm>
        </div>
      )}

      {items.length === 0 ? (
        <p className="card px-5 py-6 text-sm text-muted">No certifications yet.</p>
      ) : (
        <ul className="card divide-y divide-line">
          {items.map((c) => (
            <li key={c.id} className="flex items-center gap-4 px-4 py-3">
              <div className="flex flex-col text-muted">
                <form action={moveCertification.bind(null, c.id, -1)}>
                  <PendingButton title="Move up" className="rounded px-1 hover:bg-paper-2 hover:text-ink">
                    ↑
                  </PendingButton>
                </form>
                <form action={moveCertification.bind(null, c.id, 1)}>
                  <PendingButton title="Move down" className="rounded px-1 hover:bg-paper-2 hover:text-ink">
                    ↓
                  </PendingButton>
                </form>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{c.name}</p>
                <p className="truncate text-sm text-muted">{[c.issuer, c.date].filter(Boolean).join(" · ")}</p>
              </div>
              <Link href={`/admin/certifications?edit=${c.id}`} className="btn-ghost py-1.5">
                Edit
              </Link>
              <form action={deleteCertification.bind(null, c.id)}>
                <ConfirmSubmit message={`Delete "${c.name}"?`} className="btn-ghost py-1.5 text-accent hover:bg-accent-soft">
                  Delete
                </ConfirmSubmit>
              </form>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
