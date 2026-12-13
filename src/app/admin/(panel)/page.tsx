import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";
import { adminCounts, adminMessages, adminSettings } from "@/lib/admin-data";

// Admin pages read the session cookie on every request.
export const instant = false;

export default async function AdminDashboard() {
  const [counts, messages, settings] = await Promise.all([adminCounts(), adminMessages(), adminSettings()]);
  const recent = messages.slice(0, 5);

  const checklist = [
    { done: !!settings.photoUrl, label: "Add a profile photo", href: "/admin/profile" },
    { done: !!settings.resumeUrl, label: "Upload your résumé (PDF)", href: "/admin/profile" },
    { done: !!settings.about, label: "Write your About section", href: "/admin/profile" },
    { done: counts.published > 0, label: "Publish at least one project", href: "/admin/projects" },
  ];
  const todo = checklist.filter((c) => !c.done);

  const stats = [
    { label: "Published projects", value: `${counts.published}`, sub: `of ${counts.projects} total`, href: "/admin/projects" },
    { label: "Unread messages", value: `${counts.unread}`, sub: `${counts.messages} total`, href: "/admin/messages" },
    { label: "Availability", value: settings.available ? "Open" : "Closed", sub: settings.availabilityText || "—", href: "/admin/profile" },
  ];

  return (
    <>
      <PageHeader
        title={`Welcome back${settings.name ? `, ${settings.name.split(" ")[0]}` : ""}`}
        description="Here's an overview of your portfolio."
        actions={
          <Link href="/admin/projects/new" className="btn-primary">
            New project
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card p-5 transition-colors hover:border-ink/20">
            <p className="text-sm text-muted">{s.label}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">{s.value}</p>
            <p className="mt-1 truncate text-xs text-muted">{s.sub}</p>
          </Link>
        ))}
      </div>

      {todo.length > 0 && (
        <div className="card mt-6 p-5">
          <h2 className="text-sm font-semibold">Finish setting up</h2>
          <ul className="mt-3 space-y-2">
            {todo.map((t) => (
              <li key={t.label}>
                <Link href={t.href} className="flex items-center gap-3 text-sm text-ink-2 hover:text-ink">
                  <span className="size-4 rounded-full border border-line" aria-hidden />
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="card mt-6">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-sm font-semibold">Recent messages</h2>
          <Link href="/admin/messages" className="text-sm text-muted hover:text-ink">
            View all
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-muted">No messages yet. They&rsquo;ll appear here when visitors use the contact form.</p>
        ) : (
          <ul className="divide-y divide-line">
            {recent.map((m) => (
              <li key={m.id}>
                <Link href={`/admin/messages#${m.id}`} className="flex items-start gap-4 px-5 py-4 hover:bg-paper">
                  <span className={`mt-1.5 size-2 shrink-0 rounded-full ${m.read ? "bg-transparent" : "bg-accent"}`} aria-label={m.read ? undefined : "Unread"} />
                  <div className="min-w-0 flex-1">
                    <p className="flex justify-between gap-4 text-sm">
                      <span className={m.read ? "text-ink-2" : "font-medium"}>{m.name}</span>
                      <time className="shrink-0 text-xs text-muted" dateTime={m.createdAt}>
                        {new Date(m.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                      </time>
                    </p>
                    <p className="truncate text-sm text-muted">{m.subject || m.body}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
