import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { toProject, validateProjectInput } from "@/lib/projects";
import { revalidateSite } from "@/lib/revalidate";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const v = validateProjectInput(await req.json().catch(() => null));
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  try {
    const row = await prisma.project.update({ where: { id }, data: v.data });
    revalidateSite();
    return NextResponse.json({ project: toProject(row) });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError) {
      if (e.code === "P2002") return NextResponse.json({ error: "A project with this slug already exists." }, { status: 409 });
      if (e.code === "P2025") return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    throw e;
  }
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const { count } = await prisma.project.deleteMany({ where: { id } });
  if (!count) return NextResponse.json({ error: "Not found" }, { status: 404 });
  revalidateSite();
  return NextResponse.json({ ok: true });
}
