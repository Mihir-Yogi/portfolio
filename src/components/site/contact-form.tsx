"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendMessage } from "@/app/actions/contact";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, undefined);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={action} className="card space-y-4 p-6 sm:p-8" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="field-label">
            Name
          </label>
          <input id="c-name" name="name" required minLength={2} autoComplete="name" className="input" />
        </div>
        <div>
          <label htmlFor="c-email" className="field-label">
            Email
          </label>
          <input id="c-email" name="email" type="email" required autoComplete="email" className="input" />
        </div>
      </div>
      <div>
        <label htmlFor="c-subject" className="field-label">
          Subject <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="c-subject" name="subject" className="input" placeholder="Internship, project, or just saying hello" />
      </div>
      <div>
        <label htmlFor="c-body" className="field-label">
          Message
        </label>
        <textarea id="c-body" name="body" required minLength={10} rows={5} className="input resize-y" />
      </div>

      {/* honeypot */}
      <div aria-hidden className="hidden">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? "Sending…" : "Send message"}
        </button>
        <p role="status" aria-live="polite" className={`text-sm ${state?.error ? "text-accent" : "text-ok"}`}>
          {state?.error ?? state?.message}
        </p>
      </div>
    </form>
  );
}
