import type {
  CertificationData,
  ExperienceData,
  Fact,
  Link,
  MessageData,
  ProjectData,
  SiteSettings,
  SkillGroup,
} from "./types";
import { EMPTY_SETTINGS } from "./types";

/* eslint-disable @typescript-eslint/no-explicit-any */
const str = (v: any) => (typeof v === "string" ? v : v == null ? "" : String(v));
const strs = (v: any): string[] => (Array.isArray(v) ? v.map(str).filter(Boolean) : []);
const iso = (v: any) => (v instanceof Date ? v.toISOString() : str(v));

export function toSettings(doc: any): SiteSettings {
  if (!doc) return { ...EMPTY_SETTINGS };
  return {
    name: str(doc.name),
    role: str(doc.role),
    headline: str(doc.headline),
    intro: str(doc.intro),
    about: str(doc.about),
    location: str(doc.location),
    email: str(doc.email),
    phone: str(doc.phone),
    showPhone: Boolean(doc.showPhone),
    available: doc.available !== false,
    availabilityText: str(doc.availabilityText),
    photoUrl: str(doc.photoUrl),
    aboutPhotoUrl: str(doc.aboutPhotoUrl),
    resumeUrl: str(doc.resumeUrl),
    socials: (doc.socials ?? []).map((l: any): Link => ({ label: str(l.label), url: str(l.url) })),
    skills: (doc.skills ?? []).map((g: any): SkillGroup => ({ name: str(g.name), items: strs(g.items) })),
    seoTitle: str(doc.seoTitle),
    seoDescription: str(doc.seoDescription),
  };
}

export function toProject(doc: any): ProjectData {
  return {
    id: str(doc._id),
    slug: str(doc.slug),
    title: str(doc.title),
    tagline: str(doc.tagline),
    summary: str(doc.summary),
    category: str(doc.category),
    role: str(doc.role),
    year: str(doc.year),
    status: doc.status === "ongoing" ? "ongoing" : "completed",
    stack: strs(doc.stack),
    coverUrl: str(doc.coverUrl),
    gallery: strs(doc.gallery),
    liveUrl: str(doc.liveUrl),
    repoUrl: str(doc.repoUrl),
    overview: str(doc.overview),
    challenge: str(doc.challenge),
    solution: str(doc.solution),
    features: strs(doc.features),
    architecture: (doc.architecture ?? []).map((f: any): Fact => ({ label: str(f.label), value: str(f.value) })),
    outcome: str(doc.outcome),
    featured: Boolean(doc.featured),
    published: Boolean(doc.published),
    order: Number(doc.order) || 0,
    updatedAt: iso(doc.updatedAt),
  };
}

export function toExperience(doc: any): ExperienceData {
  return {
    id: str(doc._id),
    kind: doc.kind === "education" ? "education" : "work",
    title: str(doc.title),
    organization: str(doc.organization),
    location: str(doc.location),
    start: str(doc.start),
    end: str(doc.end),
    description: str(doc.description),
    highlights: strs(doc.highlights),
    order: Number(doc.order) || 0,
  };
}

export function toCertification(doc: any): CertificationData {
  return {
    id: str(doc._id),
    name: str(doc.name),
    issuer: str(doc.issuer),
    date: str(doc.date),
    url: str(doc.url),
    order: Number(doc.order) || 0,
  };
}

export function toMessage(doc: any): MessageData {
  return {
    id: str(doc._id),
    name: str(doc.name),
    email: str(doc.email),
    subject: str(doc.subject),
    body: str(doc.body),
    read: Boolean(doc.read),
    createdAt: iso(doc.createdAt),
  };
}
