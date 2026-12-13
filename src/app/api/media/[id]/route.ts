import { readFile } from "@/lib/media";

export async function GET(_req: Request, ctx: RouteContext<"/api/media/[id]">) {
  const { id } = await ctx.params;
  const file = await readFile(id);
  if (!file) return new Response("Not found", { status: 404 });

  const headers: Record<string, string> = {
    "Content-Type": file.type,
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  };
  if (file.type === "application/pdf") {
    headers["Content-Disposition"] = `inline; filename="${file.name.replace(/[^\w.-]/g, "_")}"`;
  }
  return new Response(new Uint8Array(file.data), { headers });
}
