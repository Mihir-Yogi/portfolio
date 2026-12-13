import { getAdmin } from "@/lib/session";
import { ALLOWED_TYPES, MAX_UPLOAD_BYTES, saveFile } from "@/lib/media";

export async function POST(req: Request) {
  if (!(await getAdmin())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return Response.json({ error: "No file received." }, { status: 400 });
  }
  if (!ALLOWED_TYPES[file.type]) {
    return Response.json({ error: "Use JPG, PNG, WebP, AVIF or PDF." }, { status: 400 });
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return Response.json({ error: "File is larger than 4 MB." }, { status: 400 });
  }

  const id = await saveFile(file.name, file.type, Buffer.from(await file.arrayBuffer()));
  return Response.json({ url: `/api/media/${id}` });
}
