import "server-only";
import mongoose from "mongoose";
import { connectDB } from "./db";

/**
 * Uploaded images and the resume PDF are stored in MongoDB GridFS,
 * so the site needs only one external service (MongoDB Atlas).
 * Files are served from /api/media/<id>.
 */
async function bucket() {
  await connectDB();
  const db = mongoose.connection.db;
  if (!db) throw new Error("Database not connected");
  return new mongoose.mongo.GridFSBucket(db, { bucketName: "media" });
}

export const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "application/pdf": "pdf",
};

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // stays under Vercel's 4.5 MB request limit

export async function saveFile(name: string, type: string, data: Buffer) {
  const b = await bucket();
  return new Promise<string>((resolve, reject) => {
    const stream = b.openUploadStream(name, { metadata: { contentType: type } });
    stream.on("error", reject);
    stream.on("finish", () => resolve(String(stream.id)));
    stream.end(data);
  });
}

export async function readFile(id: string) {
  if (!mongoose.isValidObjectId(id)) return null;
  const b = await bucket();
  const _id = new mongoose.Types.ObjectId(id);
  const [file] = await b.find({ _id }).toArray();
  if (!file) return null;
  const chunks: Buffer[] = [];
  for await (const chunk of b.openDownloadStream(_id)) chunks.push(chunk as Buffer);
  return {
    data: Buffer.concat(chunks),
    type: String(file.metadata?.contentType ?? "application/octet-stream"),
    name: file.filename,
  };
}

export async function deleteFileByUrl(url: string) {
  const match = /^\/api\/media\/([a-f0-9]{24})$/.exec(url);
  if (!match) return;
  try {
    const b = await bucket();
    await b.delete(new mongoose.Types.ObjectId(match[1]));
  } catch {
    // already gone
  }
}
