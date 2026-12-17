import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

/** Serves a picture uploaded in the admin panel. The address never changes, so browsers and the CDN keep it. */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = await prisma.media.findUnique({ where: { id }, select: { data: true, mime: true } }).catch(() => null);
  if (!row) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(row.data), {
    headers: {
      "Content-Type": row.mime,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
