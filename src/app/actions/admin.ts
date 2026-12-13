"use server";

import mongoose from "mongoose";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { CONTENT_TAG } from "@/lib/data";
import { bool, lines, pairs, safeUrl, slugify, text, type ActionState } from "@/lib/form";
import { Certification, Experience, Message, Project, Settings } from "@/lib/models";
import { requireAdmin } from "@/lib/session";

async function guard() {
  await requireAdmin();
  await connectDB();
}

const validId = (id: string) => mongoose.isValidObjectId(id);

function published() {
  updateTag(CONTENT_TAG);
}

/* ---------------- Settings / profile ---------------- */

export async function saveSettings(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await guard();

  const skills = lines(fd, "skills")
    .map((l) => {
      const i = l.indexOf(":");
      if (i === -1) return null;
      return {
        name: l.slice(0, i).trim(),
        items: l
          .slice(i + 1)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };
    })
    .filter((g) => g && g.name && g.items.length);

  const socials = pairs(fd, "socials")
    .map((p) => ({ label: p.label, url: safeUrl(p.value) }))
    .filter((p) => p.url);

  const name = text(fd, "name", 120);
  if (!name) return { error: "Name is required." };

  await Settings.findOneAndUpdate(
    { key: "site" },
    {
      key: "site",
      name,
      role: text(fd, "role", 160),
      headline: text(fd, "headline", 300),
      intro: text(fd, "intro", 1000),
      about: text(fd, "about", 6000),
      location: text(fd, "location", 120),
      email: text(fd, "email", 200),
      phone: text(fd, "phone", 40),
      showPhone: bool(fd, "showPhone"),
      available: bool(fd, "available"),
      availabilityText: text(fd, "availabilityText", 160),
      photoUrl: safeUrl(text(fd, "photoUrl", 500)),
      aboutPhotoUrl: safeUrl(text(fd, "aboutPhotoUrl", 500)),
      resumeUrl: safeUrl(text(fd, "resumeUrl", 500)),
      socials,
      skills,
      seoTitle: text(fd, "seoTitle", 120),
      seoDescription: text(fd, "seoDescription", 300),
    },
    { upsert: true },
  );

  published();
  return { ok: true, message: "Profile saved." };
}

/* ---------------- Projects ---------------- */

export async function saveProject(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await guard();

  const id = text(fd, "id", 40);
  const title = text(fd, "title", 160);
  if (!title) return { error: "Title is required." };

  const slug = slugify(text(fd, "slug", 80) || title);
  if (!slug) return { error: "Slug could not be generated from the title." };

  const clash = await Project.findOne({ slug, ...(id && validId(id) ? { _id: { $ne: id } } : {}) }).lean();
  if (clash) return { error: `Another project already uses the URL "/projects/${slug}".` };

  const data = {
    slug,
    title,
    tagline: text(fd, "tagline", 200),
    summary: text(fd, "summary", 600),
    category: text(fd, "category", 80),
    role: text(fd, "role", 120),
    year: text(fd, "year", 40),
    status: fd.get("status") === "ongoing" ? "ongoing" : "completed",
    stack: text(fd, "stack", 1000)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    coverUrl: safeUrl(text(fd, "coverUrl", 500)),
    gallery: lines(fd, "gallery").map(safeUrl).filter(Boolean),
    liveUrl: safeUrl(text(fd, "liveUrl", 500)),
    repoUrl: safeUrl(text(fd, "repoUrl", 500)),
    overview: text(fd, "overview", 8000),
    challenge: text(fd, "challenge", 8000),
    solution: text(fd, "solution", 8000),
    features: lines(fd, "features"),
    architecture: pairs(fd, "architecture"),
    outcome: text(fd, "outcome", 8000),
    featured: bool(fd, "featured"),
    published: bool(fd, "published"),
  };

  if (id) {
    if (!validId(id)) return { error: "Unknown project." };
    await Project.findByIdAndUpdate(id, data);
    published();
    return { ok: true, message: "Project saved." };
  }

  const last = await Project.findOne().sort({ order: -1 }).lean();
  const created = await Project.create({ ...data, order: (last?.order ?? 0) + 1 });
  published();
  redirect(`/admin/projects/${created._id}?created=1`);
}

export async function deleteProject(id: string) {
  await guard();
  if (!validId(id)) return;
  await Project.findByIdAndDelete(id);
  published();
  redirect("/admin/projects");
}

export async function toggleProjectPublished(id: string) {
  await guard();
  if (!validId(id)) return;
  const p = await Project.findById(id);
  if (!p) return;
  p.published = !p.published;
  await p.save();
  published();
}

/** Swap order with the neighbour above (-1) or below (+1). */
async function move(model: typeof Project | typeof Experience | typeof Certification, id: string, dir: -1 | 1, filter = {}) {
  if (!validId(id)) return;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const items: any[] = await (model as any).find(filter).sort({ order: 1, createdAt: 1 });
  items.forEach((it, i) => (it.order = i));
  const i = items.findIndex((it) => String(it._id) === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= items.length) return;
  [items[i].order, items[j].order] = [items[j].order, items[i].order];
  await Promise.all(items.map((it) => it.save()));
}

export async function moveProject(id: string, dir: -1 | 1) {
  await guard();
  await move(Project, id, dir);
  published();
}

/* ---------------- Experience & education ---------------- */

export async function saveExperience(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await guard();
  const id = text(fd, "id", 40);
  const title = text(fd, "title", 160);
  if (!title) return { error: "Title is required." };

  const data = {
    kind: fd.get("kind") === "education" ? "education" : "work",
    title,
    organization: text(fd, "organization", 160),
    location: text(fd, "location", 120),
    start: text(fd, "start", 40),
    end: text(fd, "end", 40),
    description: text(fd, "description", 3000),
    highlights: lines(fd, "highlights"),
  };

  if (id) {
    if (!validId(id)) return { error: "Unknown entry." };
    await Experience.findByIdAndUpdate(id, data);
  } else {
    const last = await Experience.findOne().sort({ order: -1 }).lean();
    await Experience.create({ ...data, order: (last?.order ?? 0) + 1 });
  }
  published();
  redirect("/admin/experience");
}

export async function deleteExperience(id: string) {
  await guard();
  if (validId(id)) await Experience.findByIdAndDelete(id);
  published();
}

export async function moveExperience(id: string, dir: -1 | 1) {
  await guard();
  const doc = validId(id) ? await Experience.findById(id).lean() : null;
  if (!doc) return;
  await move(Experience, id, dir, { kind: doc.kind });
  published();
}

/* ---------------- Certifications ---------------- */

export async function saveCertification(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await guard();
  const id = text(fd, "id", 40);
  const name = text(fd, "name", 200);
  if (!name) return { error: "Name is required." };

  const data = {
    name,
    issuer: text(fd, "issuer", 160),
    date: text(fd, "date", 40),
    url: safeUrl(text(fd, "url", 500)),
  };

  if (id) {
    if (!validId(id)) return { error: "Unknown entry." };
    await Certification.findByIdAndUpdate(id, data);
  } else {
    const last = await Certification.findOne().sort({ order: -1 }).lean();
    await Certification.create({ ...data, order: (last?.order ?? 0) + 1 });
  }
  published();
  redirect("/admin/certifications");
}

export async function deleteCertification(id: string) {
  await guard();
  if (validId(id)) await Certification.findByIdAndDelete(id);
  published();
}

export async function moveCertification(id: string, dir: -1 | 1) {
  await guard();
  await move(Certification, id, dir);
  published();
}

/* ---------------- Messages ---------------- */

export async function setMessageRead(id: string, read: boolean) {
  await guard();
  if (validId(id)) await Message.findByIdAndUpdate(id, { read });
  updateTag("messages");
}

export async function deleteMessage(id: string) {
  await guard();
  if (validId(id)) await Message.findByIdAndDelete(id);
  updateTag("messages");
}
