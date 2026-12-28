import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireHr } from "@/lib/admin-auth";
import { toHrLetter, validateLetterInput } from "@/lib/hr-letters";

type Ctx = { params: Promise<{ id: string }> };

const notFound = () => NextResponse.json({ error: "Not found" }, { status: 404 });
const locked = () =>
  NextResponse.json({ error: "Only a draft letter can be changed or deleted. This letter has already been sent." }, { status: 409 });

/** 404 when the letter does not exist, 409 when it exists but is no longer a draft. */
async function missingOrLocked(id: string) {
  const exists = await prisma.hrLetter.findUnique({ where: { id }, select: { id: true } });
  return exists ? locked() : notFound();
}

// HR or admin: one letter
export async function GET(_req: NextRequest, { params }: Ctx) {
  const denied = await requireHr();
  if (denied) return denied;
  const { id } = await params;
  const row = await prisma.hrLetter.findUnique({ where: { id } });
  if (!row) return notFound();
  return NextResponse.json({ letter: toHrLetter(row) }, { headers: { "Cache-Control": "no-store" } });
}

// HR or admin: update a draft. The status check is part of the update itself, so a letter sent meanwhile is never changed.
export async function PUT(req: NextRequest, { params }: Ctx) {
  const denied = await requireHr();
  if (denied) return denied;
  const { id } = await params;
  const v = validateLetterInput(await req.json().catch(() => null));
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  const { type: _type, offerId: _offerId, ...data } = v.data; // the type, offer link, number and token of a letter never change
  void _type;
  void _offerId;
  const { count } = await prisma.hrLetter.updateMany({ where: { id, status: "DRAFT" }, data });
  if (!count) return missingOrLocked(id);
  const row = await prisma.hrLetter.findUnique({ where: { id } });
  return row ? NextResponse.json({ letter: toHrLetter(row) }) : notFound();
}

// HR or admin: delete a draft. Sent, accepted and declined letters are kept.
export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const denied = await requireHr();
  if (denied) return denied;
  const { id } = await params;
  const { count } = await prisma.hrLetter.deleteMany({ where: { id, status: "DRAFT" } });
  if (!count) return missingOrLocked(id);
  return NextResponse.json({ ok: true });
}
