export type Link = { label: string; url: string };
export type SkillGroup = { name: string; items: string[] };
export type Fact = { label: string; value: string };

export type SiteSettings = {
  name: string;
  role: string;
  headline: string;
  intro: string;
  about: string;
  location: string;
  email: string;
  phone: string;
  showPhone: boolean;
  available: boolean;
  availabilityText: string;
  photoUrl: string;
  aboutPhotoUrl: string;
  resumeUrl: string;
  socials: Link[];
  skills: SkillGroup[];
  seoTitle: string;
  seoDescription: string;
};

export type ProjectData = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  category: string;
  role: string;
  year: string;
  status: "completed" | "ongoing";
  stack: string[];
  coverUrl: string;
  gallery: string[];
  liveUrl: string;
  repoUrl: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  architecture: Fact[];
  outcome: string;
  featured: boolean;
  published: boolean;
  order: number;
  updatedAt: string;
};

export type ExperienceData = {
  id: string;
  kind: "work" | "education";
  title: string;
  organization: string;
  location: string;
  start: string;
  end: string;
  description: string;
  highlights: string[];
  order: number;
};

export type CertificationData = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
  order: number;
};

export type MessageData = {
  id: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  read: boolean;
  createdAt: string;
};

export const EMPTY_SETTINGS: SiteSettings = {
  name: "",
  role: "",
  headline: "",
  intro: "",
  about: "",
  location: "",
  email: "",
  phone: "",
  showPhone: false,
  available: true,
  availabilityText: "",
  photoUrl: "",
  aboutPhotoUrl: "",
  resumeUrl: "",
  socials: [],
  skills: [],
  seoTitle: "",
  seoDescription: "",
};
