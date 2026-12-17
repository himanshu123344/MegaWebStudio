import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { str } from "@/lib/json";

const noStore = { headers: { "Cache-Control": "no-store" } };
const TYPES = ["image/jpeg", "image/png", "image/webp"];
/** The editor shrinks pictures before upload, so this is generous. */
const MAX_BYTES = 2_500_000;

/** Pictures uploaded in the admin panel, newest first. */
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const rows = await prisma.media.findMany({
      orderBy: { createdAt: "desc" },
      select: { id: true, name: true, width: true, height: true, size: true, createdAt: true },
    });
    return NextResponse.json({ ready: true, media: rows.map((r) => ({ ...r, url: `/media/${r.id}`, createdAt: r.createdAt.toISOString() })) }, noStore);
  } catch {
    return NextResponse.json({ ready: false, media: [] }, noStore);
  }
}

export async function POST(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Choose a picture to upload." }, { status: 400 });
  if (!TYPES.includes(file.type)) return NextResponse.json({ error: "Use a JPG, PNG or WebP picture." }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "This picture is too large. Use one under 2.5 MB." }, { status: 400 });

  const width = Math.round(Number(form?.get("width")) || 0);
  const height = Math.round(Number(form?.get("height")) || 0);
  const name = str(form?.get("name"), 120) || file.name.slice(0, 120) || "Picture";
  try {
    const row = await prisma.media.create({
      data: { name, mime: file.type, width, height, size: file.size, data: new Uint8Array(await file.arrayBuffer()) },
      select: { id: true },
    });
    return NextResponse.json({ ok: true, url: `/media/${row.id}` });
  } catch {
    return NextResponse.json({ error: "The database is not ready for picture uploads yet." }, { status: 503 });
  }
}

export async function DELETE(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const id = req.nextUrl.searchParams.get("id") ?? "";
  try {
    await prisma.media.deleteMany({ where: { id } });
  } catch {
    return NextResponse.json({ error: "Could not delete the picture." }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
