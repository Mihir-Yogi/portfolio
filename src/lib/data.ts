import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connectDB } from "./db";
import { Certification, Experience, Project, Settings } from "./models";
import { toCertification, toExperience, toProject, toSettings } from "./serialize";

/**
 * Public, cached reads. Every admin mutation calls updateTag(CONTENT_TAG),
 * so visitors see changes immediately after saving.
 */
export const CONTENT_TAG = "content";

export async function getSettings() {
  "use cache";
  cacheLife("days");
  cacheTag(CONTENT_TAG);
  await connectDB();
  const doc = await Settings.findOne({ key: "site" }).lean();
  return toSettings(doc);
}

export async function getPublishedProjects() {
  "use cache";
  cacheLife("days");
  cacheTag(CONTENT_TAG);
  await connectDB();
  const docs = await Project.find({ published: true }).sort({ order: 1, createdAt: -1 }).lean();
  return docs.map(toProject);
}

export async function getProjectBySlug(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag(CONTENT_TAG);
  await connectDB();
  const doc = await Project.findOne({ slug, published: true }).lean();
  return doc ? toProject(doc) : null;
}

export async function getExperience() {
  "use cache";
  cacheLife("days");
  cacheTag(CONTENT_TAG);
  await connectDB();
  const docs = await Experience.find().sort({ order: 1, createdAt: 1 }).lean();
  return docs.map(toExperience);
}

export async function getCertifications() {
  "use cache";
  cacheLife("days");
  cacheTag(CONTENT_TAG);
  await connectDB();
  const docs = await Certification.find().sort({ order: 1, createdAt: 1 }).lean();
  return docs.map(toCertification);
}
