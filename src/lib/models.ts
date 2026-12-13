import mongoose, { Schema, type Model } from "mongoose";

/* ---------- Site settings (singleton) ---------- */

const skillGroupSchema = new Schema(
  { name: { type: String, required: true }, items: { type: [String], default: [] } },
  { _id: false },
);

const linkSchema = new Schema(
  { label: { type: String, required: true }, url: { type: String, required: true } },
  { _id: false },
);

const settingsSchema = new Schema(
  {
    key: { type: String, default: "site", unique: true },
    name: { type: String, default: "" },
    role: { type: String, default: "" },
    headline: { type: String, default: "" },
    intro: { type: String, default: "" },
    about: { type: String, default: "" },
    location: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    showPhone: { type: Boolean, default: false },
    available: { type: Boolean, default: true },
    availabilityText: { type: String, default: "" },
    photoUrl: { type: String, default: "" },
    aboutPhotoUrl: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    socials: { type: [linkSchema], default: [] },
    skills: { type: [skillGroupSchema], default: [] },
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
  },
  { timestamps: true },
);

/* ---------- Projects ---------- */

const factSchema = new Schema(
  { label: { type: String, required: true }, value: { type: String, required: true } },
  { _id: false },
);

const projectSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    tagline: { type: String, default: "" },
    summary: { type: String, default: "" },
    category: { type: String, default: "" },
    role: { type: String, default: "" },
    year: { type: String, default: "" },
    status: { type: String, enum: ["completed", "ongoing"], default: "completed" },
    stack: { type: [String], default: [] },
    coverUrl: { type: String, default: "" },
    gallery: { type: [String], default: [] },
    liveUrl: { type: String, default: "" },
    repoUrl: { type: String, default: "" },
    overview: { type: String, default: "" },
    challenge: { type: String, default: "" },
    solution: { type: String, default: "" },
    features: { type: [String], default: [] },
    architecture: { type: [factSchema], default: [] },
    outcome: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

/* ---------- Experience & education ---------- */

const experienceSchema = new Schema(
  {
    kind: { type: String, enum: ["work", "education"], default: "work" },
    title: { type: String, required: true },
    organization: { type: String, default: "" },
    location: { type: String, default: "" },
    start: { type: String, default: "" },
    end: { type: String, default: "" },
    description: { type: String, default: "" },
    highlights: { type: [String], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

/* ---------- Certifications ---------- */

const certificationSchema = new Schema(
  {
    name: { type: String, required: true },
    issuer: { type: String, default: "" },
    date: { type: String, default: "" },
    url: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

/* ---------- Contact messages ---------- */

const messageSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, default: "" },
    body: { type: String, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
);

// Models are typed loosely on purpose: Mongoose's full schema inference is very
// expensive for the TypeScript checker. Data leaving the DB goes through the
// typed serializers in serialize.ts.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyModel = Model<any>;

function model(name: string, schema: Schema): AnyModel {
  return (mongoose.models[name] as AnyModel) ?? mongoose.model(name, schema);
}

export const Settings = model("Settings", settingsSchema);
export const Project = model("Project", projectSchema);
export const Experience = model("Experience", experienceSchema);
export const Certification = model("Certification", certificationSchema);
export const Message = model("Message", messageSchema);
