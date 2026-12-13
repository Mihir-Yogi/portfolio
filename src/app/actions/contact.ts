"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { Message } from "@/lib/models";
import type { ActionState } from "@/lib/form";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  subject: z.string().trim().max(200).optional().default(""),
  body: z.string().trim().min(10, "Your message is a little short.").max(5000),
});

const recent = new Map<string, number[]>();

export async function sendMessage(_prev: ActionState, formData: FormData): Promise<ActionState> {
  // Honeypot: real visitors never fill this hidden field.
  if (String(formData.get("company") ?? "")) return { ok: true, message: "Thanks, your message was sent." };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  if (hits.length >= 5) return { error: "You've sent several messages already. Please try again later." };

  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject") ?? "",
    body: formData.get("body"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Please check the form." };

  try {
    await connectDB();
    await Message.create(parsed.data);
  } catch {
    return { error: "Something went wrong. Please email me directly instead." };
  }

  recent.set(ip, [...hits, now]);
  return { ok: true, message: "Thanks, your message was sent. I'll reply within a couple of days." };
}
