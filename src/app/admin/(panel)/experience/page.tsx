import Link from "next/link";
import { deleteExperience, moveExperience, saveExperience } from "@/app/actions/admin";
import { ActionForm, ConfirmSubmit, Field, PendingButton, Section } from "@/components/admin/form-bits";
import { PageHeader } from "@/components/admin/page-header";
import { adminExperience } from "@/lib/admin-data";

// Admin pages read the session cookie on every request.
export const instant = false;

export default async function ExperiencePage({ searchParams }: PageProps<"/admin/experience">) {
  const sp = await searchParams;
  const items = await adminExperience();
  const editing = typeof sp.edit === "string" ? items.find((i) => i.id === sp.edit) : undefined;
  const newKind = sp.new === "education" ? "education" : sp.new === "work" ? "work" : null;
  const showForm = !!editing || !!newKind;
  const kind = editing?.kind ?? newKind ?? "work";

  return (
    <>
      <PageHeader
        title="Experience & education"
        description="Shown in the Experience section of the home page."
        actions={
          <>
            <Link href="/admin/experience?new=work" className="btn-primary">
              Add experience
            </Link>
            <Link href="/admin/experience?new=education" className="btn-secondary">
              Add education
            </Link>
          </>
        }
      />

      {showForm && (
        <div className="mb-8">
          <ActionForm key={editing?.id ?? `new-${kind}`} action={saveExperience} submitLabel={editing ? "Save changes" : "Add entry"}>
            <div className="card p-4 sm:p-8">
              {editing && <input type="hidden" name="id" value={editing.id} />}
              <Section title={editing ? "Edit entry" : kind === "education" ? "New education" : "New experience"}>
                <div>
                  <span className="field-label">Type</span>
                  <div className="flex gap-4 text-sm">
                    {(["work", "education"] as const).map((k) => (
                      <label key={k} className="flex items-center gap-2">
                        <input type="radio" name="kind" value={k} defaultChecked={kind === k} className="accent-ink" />
                        {k === "work" ? "Experience" : "Education"}
                      </label>
                    ))}
                  </div>
                </div>
                <Field label={kind === "education" ? "Degree / programme" : "Role / title"} name="title" required defaultValue={editing?.title} />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={kind === "education" ? "Institution" : "Company / organisation"} name="organization" defaultValue={editing?.organization} />
                  <Field label="Location" name="location" defaultValue={editing?.location} />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Start" name="start" defaultValue={editing?.start} placeholder="2024" />
                  <Field label="End" name="end" defaultValue={editing?.end} placeholder="Present, or Expected 2027" />
                </div>
                <Field label="Description" name="description" rows={3} defaultValue={editing?.description} />
                <Field label="Highlights" name="highlights" rows={4} defaultValue={editing?.highlights.join("\n")} hint="Optional. One per line." />
              </Section>
              <Link href="/admin/experience" className="text-sm text-muted hover:text-ink">
                Cancel
              </Link>
            </div>
          </ActionForm>
        </div>
      )}

      {(["work", "education"] as const).map((k) => {
        const list = items.filter((i) => i.kind === k);
        return (
          <section key={k} className="mb-8">
            <h2 className="mb-3 text-sm font-semibold">{k === "work" ? "Experience" : "Education"}</h2>
            {list.length === 0 ? (
              <p className="card px-5 py-6 text-sm text-muted">Nothing here yet.</p>
            ) : (
              <ul className="card divide-y divide-line">
                {list.map((e) => (
                  <li key={e.id} className="flex items-center gap-4 px-4 py-3">
                    <div className="flex flex-col text-muted">
                      <form action={moveExperience.bind(null, e.id, -1)}>
                        <PendingButton title="Move up" className="rounded px-1 hover:bg-paper-2 hover:text-ink">
                          ↑
                        </PendingButton>
                      </form>
                      <form action={moveExperience.bind(null, e.id, 1)}>
                        <PendingButton title="Move down" className="rounded px-1 hover:bg-paper-2 hover:text-ink">
                          ↓
                        </PendingButton>
                      </form>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{e.title}</p>
                      <p className="truncate text-sm text-muted">
                        {[e.organization, [e.start, e.end].filter(Boolean).join(" — ")].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                    <Link href={`/admin/experience?edit=${e.id}`} className="btn-ghost py-1.5">
                      Edit
                    </Link>
                    <form action={deleteExperience.bind(null, e.id)}>
                      <ConfirmSubmit message={`Delete "${e.title}"?`} className="btn-ghost py-1.5 text-accent hover:bg-accent-soft">
                        Delete
                      </ConfirmSubmit>
                    </form>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </>
  );
}
