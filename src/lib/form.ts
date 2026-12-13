/** Helpers for reading admin form fields. Shared by server actions. */

export type ActionState = { ok?: boolean; error?: string; message?: string } | undefined;

export const text = (fd: FormData, key: string, max = 5000) =>
  String(fd.get(key) ?? "").trim().slice(0, max);

export const bool = (fd: FormData, key: string) => fd.get(key) === "on" || fd.get(key) === "true";

/** One item per line, blanks dropped. */
export const lines = (fd: FormData, key: string) =>
  text(fd, key, 20000)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

/** "Label | value" per line. */
export const pairs = (fd: FormData, key: string) =>
  lines(fd, key)
    .map((l) => {
      const i = l.indexOf("|");
      if (i === -1) return null;
      return { label: l.slice(0, i).trim(), value: l.slice(i + 1).trim() };
    })
    .filter((p): p is { label: string; value: string } => !!p && !!p.label && !!p.value);

/** Accepts http(s) links, mailto:, and site-relative paths. Anything else becomes "". */
export function safeUrl(value: string) {
  const v = value.trim();
  if (!v) return "";
  if (v.startsWith("/") && !v.startsWith("//")) return v;
  try {
    const u = new URL(v);
    return ["http:", "https:", "mailto:"].includes(u.protocol) ? u.toString() : "";
  } catch {
    return "";
  }
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
