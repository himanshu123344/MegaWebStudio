import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdmin, requireHr } from "@/lib/admin-auth";
import { getSiteSettings } from "@/lib/site";
import { toHrDefaults, validateHrDefaults } from "@/lib/hr-letters";

const noStore = { "Cache-Control": "no-store" };

/** The letterhead shown in the editor's live preview, from the site settings. */
async function letterhead() {
  const s = await getSiteSettings();
  return { siteName: s.siteName, email: s.contactEmail, phone: s.contactPhone };
}

// HR or admin: the defaults new letters start with, and the letterhead for the preview
export async function GET() {
  const denied = await requireHr();
  if (denied) return denied;
  const [row, head] = await Promise.all([prisma.hrDefaults.findUnique({ where: { id: "default" } }), letterhead()]);
  return NextResponse.json({ defaults: toHrDefaults(row), head }, { headers: noStore });
}

// HR or admin: save the defaults. Only new letters use them; letters already written are not changed.
export async function PUT(req: NextRequest) {
  const denied = await requireHr();
  if (denied) return denied;
  const v = validateHrDefaults(await req.json().catch(() => null));
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  const me = await getAdmin();
  const data = { ...v.data, updatedBy: me?.email ?? "" };
  const row = await prisma.hrDefaults.upsert({ where: { id: "default" }, create: { id: "default", ...data }, update: data });
  return NextResponse.json({ defaults: toHrDefaults(row) });
}
