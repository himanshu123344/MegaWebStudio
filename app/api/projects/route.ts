import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { toProject, validateProjectInput } from "@/lib/projects";
import { revalidateSite } from "@/lib/revalidate";

// Admin only: the public pages read projects straight from the database, not from this route.
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const rows = await prisma.project.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] });
  return NextResponse.json({ projects: rows.map(toProject) }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const v = validateProjectInput(await req.json().catch(() => null));
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  try {
    const row = await prisma.project.create({ data: v.data });
    revalidateSite();
    return NextResponse.json({ project: toProject(row) }, { status: 201 });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")
      return NextResponse.json({ error: "A project with this slug already exists." }, { status: 409 });
    throw e;
  }
}
