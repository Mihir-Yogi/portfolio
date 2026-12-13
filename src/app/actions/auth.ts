"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkCredentials, createSession, destroySession } from "@/lib/session";
import { text, type ActionState } from "@/lib/form";

// Simple in-memory throttle: 5 failed attempts per IP per 15 minutes.
// Resets on cold start, which is acceptable for a single-admin site.
const attempts = new Map<string, { count: number; until: number }>();
const WINDOW_MS = 15 * 60 * 1000;

export async function login(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const entry = attempts.get(ip);
  if (entry && entry.until > now && entry.count >= 5) {
    return { error: "Too many attempts. Try again in a few minutes." };
  }

  const email = text(formData, "email", 200);
  const password = String(formData.get("password") ?? "");

  if (!checkCredentials(email, password)) {
    const next = entry && entry.until > now ? entry.count + 1 : 1;
    attempts.set(ip, { count: next, until: now + WINDOW_MS });
    return { error: "Incorrect email or password." };
  }

  attempts.delete(ip);
  await createSession(email);
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}
