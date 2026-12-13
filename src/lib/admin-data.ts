import "server-only";
import mongoose from "mongoose";
import { connectDB } from "./db";
import { Certification, Experience, Message, Project, Settings } from "./models";
import { toCertification, toExperience, toMessage, toProject, toSettings } from "./serialize";
import { requireAdmin } from "./session";

/** Uncached reads for the admin area. Each one checks the session first. */

async function guard() {
  await requireAdmin();
  await connectDB();
}

export async function adminSettings() {
  await guard();
  return toSettings(await Settings.findOne({ key: "site" }).lean());
}

export async function adminProjects() {
  await guard();
  return (await Project.find().sort({ order: 1, createdAt: -1 }).lean()).map(toProject);
}

export async function adminProject(id: string) {
  await guard();
  if (!mongoose.isValidObjectId(id)) return null;
  const doc = await Project.findById(id).lean();
  return doc ? toProject(doc) : null;
}

export async function adminExperience() {
  await guard();
  return (await Experience.find().sort({ order: 1, createdAt: 1 }).lean()).map(toExperience);
}

export async function adminCertifications() {
  await guard();
  return (await Certification.find().sort({ order: 1, createdAt: 1 }).lean()).map(toCertification);
}

export async function adminMessages() {
  await guard();
  return (await Message.find().sort({ createdAt: -1 }).limit(500).lean()).map(toMessage);
}

export async function adminCounts() {
  await guard();
  const [projects, published, unread, messages] = await Promise.all([
    Project.countDocuments(),
    Project.countDocuments({ published: true }),
    Message.countDocuments({ read: false }),
    Message.countDocuments(),
  ]);
  return { projects, published, unread, messages };
}
