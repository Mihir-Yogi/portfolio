import { saveProject } from "@/app/actions/admin";
import type { ProjectData } from "@/lib/types";
import { ActionForm, Field, Section, Toggle, UploadField } from "./form-bits";

export function ProjectForm({ project, created }: { project?: ProjectData; created?: boolean }) {
  const p = project;
  return (
    <ActionForm action={saveProject} submitLabel={p ? "Save changes" : "Create project"} initialMessage={created ? "Project created." : undefined}>
      {p && <input type="hidden" name="id" value={p.id} />}

      <div className="card p-4 sm:p-8">
        <Section title="Basics" description="Shown on the project card and at the top of the case study.">
          <Field label="Title" name="title" required defaultValue={p?.title} />
          <Field
            label="URL slug"
            name="slug"
            defaultValue={p?.slug}
            placeholder="generated-from-title"
            hint="The project's address: /projects/your-slug. Leave blank to generate it from the title."
          />
          <Field label="Tagline" name="tagline" defaultValue={p?.tagline} hint="One line that sells the project." />
          <Field label="Summary" name="summary" rows={3} defaultValue={p?.summary} hint="2–3 sentences for the card and the case-study intro." />
          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Category" name="category" defaultValue={p?.category} placeholder="Computer vision" />
            <Field label="Your role" name="role" defaultValue={p?.role} placeholder="Full-stack developer" />
            <Field label="Year" name="year" defaultValue={p?.year} placeholder="2025" />
          </div>
          <Field label="Tech stack" name="stack" defaultValue={p?.stack.join(", ")} hint="Comma-separated, e.g. React, FastAPI, MongoDB" />
          <div>
            <span className="field-label">Status</span>
            <div className="flex gap-4 text-sm">
              {(["completed", "ongoing"] as const).map((s) => (
                <label key={s} className="flex items-center gap-2">
                  <input type="radio" name="status" value={s} defaultChecked={(p?.status ?? "completed") === s} className="accent-ink" />
                  {s === "completed" ? "Completed" : "In progress"}
                </label>
              ))}
            </div>
          </div>
        </Section>

        <Section title="Visibility">
          <Toggle label="Published" name="published" defaultChecked={p?.published} hint="Drafts are only visible here in the admin." />
          <Toggle label="Featured" name="featured" defaultChecked={p?.featured} hint="Shown large at the top of the Selected work section." />
        </Section>

        <Section title="Media & links">
          <UploadField label="Cover image" name="coverUrl" defaultValue={p?.coverUrl} hint="16:10 works best. JPG, PNG or WebP up to 4 MB." />
          <Field label="Gallery images" name="gallery" rows={3} mono defaultValue={p?.gallery.join("\n")} hint="Optional. One image URL per line (upload with the cover field, then copy the URL)." />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Live URL" name="liveUrl" type="url" defaultValue={p?.liveUrl} placeholder="https://" />
            <Field label="Repository URL" name="repoUrl" type="url" defaultValue={p?.repoUrl} placeholder="https://github.com/…" />
          </div>
        </Section>

        <Section title="Case study" description="Write in plain text. Leave a blank line between paragraphs. Empty sections are hidden.">
          <Field label="Overview" name="overview" rows={5} defaultValue={p?.overview} />
          <Field label="The challenge" name="challenge" rows={5} defaultValue={p?.challenge} />
          <Field label="Approach" name="solution" rows={5} defaultValue={p?.solution} />
          <Field label="Key features" name="features" rows={6} defaultValue={p?.features.join("\n")} hint="One feature per line." />
          <Field
            label="Architecture"
            name="architecture"
            rows={5}
            mono
            defaultValue={p?.architecture.map((a) => `${a.label} | ${a.value}`).join("\n")}
            hint={
              <>
                One row per line as <code className="font-mono">Layer | Details</code>, e.g. <code className="font-mono">Backend | FastAPI, async workers</code>
              </>
            }
          />
          <Field label="Outcome" name="outcome" rows={4} defaultValue={p?.outcome} hint="Results, what you learned, or what's next." />
        </Section>
      </div>
    </ActionForm>
  );
}
