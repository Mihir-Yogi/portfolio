import { deleteMessage, setMessageRead } from "@/app/actions/admin";
import { ConfirmSubmit, PendingButton } from "@/components/admin/form-bits";
import { PageHeader } from "@/components/admin/page-header";
import { adminMessages } from "@/lib/admin-data";

// Admin pages read the session cookie on every request.
export const instant = false;

export default async function MessagesPage() {
  const messages = await adminMessages();
  const unread = messages.filter((m) => !m.read).length;

  return (
    <>
      <PageHeader title="Inbox" description={`${messages.length} messages${unread ? ` · ${unread} unread` : ""}`} />

      {messages.length === 0 ? (
        <div className="card px-6 py-16 text-center">
          <p className="font-medium">No messages yet</p>
          <p className="mt-1 text-sm text-muted">Messages sent through the contact form on your site will appear here.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {messages.map((m) => {
            const reply = `mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject || "Your message"}`)}`;
            return (
              <li key={m.id} id={m.id} className={`card scroll-mt-6 p-5 ${m.read ? "" : "border-l-4 border-l-accent"}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className={m.read ? "text-ink-2" : "font-semibold"}>{m.subject || "(no subject)"}</p>
                    <p className="mt-0.5 text-sm text-muted">
                      {m.name} · <a href={`mailto:${m.email}`} className="link-underline">{m.email}</a>
                    </p>
                  </div>
                  <time className="text-xs text-muted" dateTime={m.createdAt}>
                    {new Date(m.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
                  </time>
                </div>
                <p className="mt-4 whitespace-pre-wrap text-[15px] leading-relaxed text-ink-2">{m.body}</p>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                  <a href={reply} className="btn-secondary py-1.5">
                    Reply by email
                  </a>
                  <form action={setMessageRead.bind(null, m.id, !m.read)}>
                    <PendingButton className="btn-ghost py-1.5">{m.read ? "Mark as unread" : "Mark as read"}</PendingButton>
                  </form>
                  <form action={deleteMessage.bind(null, m.id)} className="ml-auto">
                    <ConfirmSubmit message="Delete this message? This can't be undone." className="btn-ghost py-1.5 text-accent hover:bg-accent-soft">
                      Delete
                    </ConfirmSubmit>
                  </form>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
