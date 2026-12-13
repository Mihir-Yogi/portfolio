"use client";

import { useActionState, useRef, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { ActionState } from "@/lib/form";

type Action = (prev: ActionState, fd: FormData) => Promise<ActionState>;

/** A form wired to a server action, with a sticky save bar and status message. */
export function ActionForm({
  action,
  children,
  submitLabel = "Save changes",
  className = "",
  initialMessage,
}: {
  action: Action;
  children: ReactNode;
  submitLabel?: string;
  className?: string;
  initialMessage?: string;
}) {
  const [state, formAction, pending] = useActionState(action, initialMessage ? { ok: true, message: initialMessage } : undefined);
  const [dirty, setDirty] = useState(false);
  const [seenState, setSeenState] = useState(state);

  // Reset the "unsaved changes" hint whenever a save succeeds.
  if (state !== seenState) {
    setSeenState(state);
    if (state?.ok) setDirty(false);
  }

  return (
    <form action={formAction} onChange={() => setDirty(true)} className={className}>
      {children}
      <div className="sticky bottom-0 z-10 -mx-4 mt-8 flex items-center gap-4 border-t border-line bg-paper/95 px-4 py-4 backdrop-blur sm:-mx-8 sm:px-8">
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? "Saving…" : submitLabel}
        </button>
        <p role="status" aria-live="polite" className={`text-sm ${state?.error ? "text-accent" : "text-ok"}`}>
          {state?.error ?? (dirty ? <span className="text-muted">Unsaved changes</span> : state?.message)}
        </p>
      </div>
    </form>
  );
}

export function Field({
  label,
  name,
  hint,
  defaultValue,
  required,
  type = "text",
  placeholder,
  rows,
  mono,
}: {
  label: string;
  name: string;
  hint?: ReactNode;
  defaultValue?: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  rows?: number;
  mono?: boolean;
}) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      {rows ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          defaultValue={defaultValue}
          required={required}
          placeholder={placeholder}
          className={`input resize-y ${mono ? "font-mono text-[13px]" : ""}`}
        />
      ) : (
        <input id={id} name={name} type={type} defaultValue={defaultValue} required={required} placeholder={placeholder} className="input" />
      )}
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}

export function Toggle({ label, name, defaultChecked, hint }: { label: string; name: string; defaultChecked?: boolean; hint?: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
      <span className="relative mt-0.5 inline-flex h-5 w-9 shrink-0 rounded-full bg-line transition-colors after:absolute after:left-0.5 after:top-0.5 after:size-4 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-ink peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-accent" />
      <span>
        <span className="block text-sm font-medium text-ink">{label}</span>
        {hint && <span className="block text-xs text-muted">{hint}</span>}
      </span>
    </label>
  );
}

export function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line py-8 first:border-t-0 first:pt-0 lg:grid-cols-[16rem_1fr] lg:gap-10">
      <div>
        <h2 className="text-sm font-semibold text-ink">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

/** Upload an image or PDF to /api/admin/upload and store the resulting URL in a hidden field. */
export function UploadField({
  label,
  name,
  defaultValue = "",
  accept = "image/jpeg,image/png,image/webp,image/avif",
  hint,
  aspect = "aspect-[16/10]",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  accept?: string;
  hint?: string;
  aspect?: string;
}) {
  const [url, setUrl] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const hidden = useRef<HTMLInputElement>(null);
  const isPdf = accept.includes("pdf");

  async function upload(file: File) {
    setBusy(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Upload failed");
      setUrl(json.url);
      // let the parent form know something changed
      hidden.current?.dispatchEvent(new Event("change", { bubbles: true }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <span className="field-label">{label}</span>
      <input ref={hidden} type="hidden" name={name} value={url} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        {!isPdf && (
          <div className={`relative w-full overflow-hidden rounded-lg border border-line bg-paper-2 sm:w-56 ${aspect}`}>
            {url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={url} alt="" className="absolute inset-0 size-full object-cover" />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center text-xs text-muted">No image</span>
            )}
          </div>
        )}
        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <label className={`btn-secondary cursor-pointer py-1.5 ${busy ? "pointer-events-none opacity-60" : ""}`}>
              {busy ? "Uploading…" : url ? "Replace" : "Upload"}
              <input
                type="file"
                accept={accept}
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) upload(f);
                  e.target.value = "";
                }}
              />
            </label>
            {url && (
              <button
                type="button"
                className="btn-ghost py-1.5"
                onClick={() => {
                  setUrl("");
                  hidden.current?.dispatchEvent(new Event("change", { bubbles: true }));
                }}
              >
                Remove
              </button>
            )}
          </div>
          <input
            aria-label={`${label} URL`}
            className="input font-mono text-xs"
            value={url}
            placeholder="…or paste a URL"
            onChange={(e) => setUrl(e.target.value)}
          />
          {isPdf && url && (
            <a href={url} target="_blank" rel="noopener" className="text-xs link-underline">
              Open current file
            </a>
          )}
          {error && <p className="text-xs text-accent">{error}</p>}
          {hint && <p className="field-hint">{hint}</p>}
        </div>
      </div>
    </div>
  );
}

/** Button inside a <form action={serverAction}> that asks for confirmation first. */
export function ConfirmSubmit({ children, message, className = "" }: { children: ReactNode; message: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={className}
      onClick={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}

export function PendingButton({ children, className = "", title }: { children: ReactNode; className?: string; title?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={className} title={title} aria-label={title}>
      {children}
    </button>
  );
}
