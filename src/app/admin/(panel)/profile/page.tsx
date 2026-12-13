import { saveSettings } from "@/app/actions/admin";
import { ActionForm, Field, Section, Toggle, UploadField } from "@/components/admin/form-bits";
import { PageHeader } from "@/components/admin/page-header";
import { adminSettings } from "@/lib/admin-data";

// Admin pages read the session cookie on every request.
export const instant = false;

export default async function ProfilePage() {
  const s = await adminSettings();

  return (
    <>
      <PageHeader title="Profile & content" description="Everything on the home page outside of projects and experience." />
      <ActionForm action={saveSettings}>
        <div className="card p-4 sm:p-8">
          <Section title="Identity">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" name="name" required defaultValue={s.name} />
              <Field label="Role" name="role" defaultValue={s.role} placeholder="Full-stack developer" />
            </div>
            <Field label="Location" name="location" defaultValue={s.location} placeholder="Gujarat, India" />
            <UploadField label="Hero photo" name="photoUrl" defaultValue={s.photoUrl} aspect="aspect-[4/5]" hint="Shown large at the top of the home page. Portrait (4:5) works best." />
            <UploadField label="About photo" name="aboutPhotoUrl" defaultValue={s.aboutPhotoUrl} aspect="aspect-[4/5]" hint="Optional second photo beside your About text. Portrait (4:5)." />
          </Section>

          <Section title="Hero" description="The first thing visitors read.">
            <Field label="Headline" name="headline" rows={2} defaultValue={s.headline} hint={<>One confident sentence about what you build. Wrap a word in asterisks, like <code className="font-mono">*computer-vision*</code>, to set it in the italic accent colour.</>} />
            <Field label="Intro" name="intro" rows={3} defaultValue={s.intro} hint="2–3 sentences under the headline. Also used as the search description if none is set below." />
          </Section>

          <Section title="Availability">
            <Toggle label="Open to opportunities" name="available" defaultChecked={s.available} hint="Shows a green status dot in the hero." />
            <Field label="Status text" name="availabilityText" defaultValue={s.availabilityText} placeholder="Available for internships from June 2026" />
          </Section>

          <Section title="About & skills">
            <Field label="About" name="about" rows={8} defaultValue={s.about} hint="Leave a blank line between paragraphs." />
            <Field
              label="Skills"
              name="skills"
              rows={6}
              mono
              defaultValue={s.skills.map((g) => `${g.name}: ${g.items.join(", ")}`).join("\n")}
              hint={
                <>
                  One group per line as <code className="font-mono">Group: skill, skill, skill</code>
                </>
              }
            />
          </Section>

          <Section title="Contact & links">
            <Field label="Email" name="email" type="email" defaultValue={s.email} />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Phone" name="phone" defaultValue={s.phone} />
              <div className="sm:pt-7">
                <Toggle label="Show phone publicly" name="showPhone" defaultChecked={s.showPhone} />
              </div>
            </div>
            <Field
              label="Social links"
              name="socials"
              rows={4}
              mono
              defaultValue={s.socials.map((l) => `${l.label} | ${l.url}`).join("\n")}
              hint={
                <>
                  One per line as <code className="font-mono">Label | https://…</code>
                </>
              }
            />
            <UploadField label="Résumé (PDF)" name="resumeUrl" defaultValue={s.resumeUrl} accept="application/pdf" hint="Adds a Résumé button to the header and hero." />
          </Section>

          <Section title="Search & sharing" description="Optional. Defaults to your name, role and intro.">
            <Field label="Page title" name="seoTitle" defaultValue={s.seoTitle} />
            <Field label="Description" name="seoDescription" rows={2} defaultValue={s.seoDescription} />
          </Section>
        </div>
      </ActionForm>
    </>
  );
}
