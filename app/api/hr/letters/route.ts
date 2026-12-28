import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getAdmin, requireHr } from "@/lib/admin-auth";
import { joiningFromOffer, numberPrefix, toHrLetter, validateLetterInput, type LetterType } from "@/lib/hr-letters";

/** Unguessable id for the candidate's letter link (144 random bits). */
const newToken = () => randomBytes(18).toString("base64url");

const noStore = { "Cache-Control": "no-store" };

// HR or admin: list letters, newest first
export async function GET() {
  const denied = await requireHr();
  if (denied) return denied;
  const rows = await prisma.hrLetter.findMany({ orderBy: { createdAt: "desc" }, take: 500 });
  return NextResponse.json({ letters: rows.map(toHrLetter) }, { headers: noStore });
}

/** Next number in the series for this type and year, e.g. MWS-OL-2026-004. */
async function nextNumber(type: LetterType) {
  const prefix = numberPrefix(type);
  const last = await prisma.hrLetter.findFirst({ where: { number: { startsWith: prefix } }, orderBy: { number: "desc" }, select: { number: true } });
  const n = last ? Number(last.number.slice(prefix.length)) + 1 : 1;
  return `${prefix}${String(n).padStart(3, "0")}`;
}

const isUniqueClash = (e: unknown) => e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002";

// HR or admin: create a draft letter. With { fromOfferId }, a joining letter is made from an accepted offer in one click.
export async function POST(req: NextRequest) {
  const denied = await requireHr();
  if (denied) return denied;
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const fromOfferId = typeof body?.fromOfferId === "string" ? body.fromOfferId : "";

  let input: unknown = body ? { ...body, offerId: null } : body; // offerId is set only by the server, from an accepted offer
  if (fromOfferId) {
    const offer = await prisma.hrLetter.findUnique({ where: { id: fromOfferId } });
    if (!offer || offer.type !== "OFFER") return NextResponse.json({ error: "Offer letter not found." }, { status: 404 });
    if (offer.status !== "ACCEPTED") return NextResponse.json({ error: "A joining letter can be made only from an accepted offer." }, { status: 409 });
    const existing = await prisma.hrLetter.findFirst({ where: { type: "JOINING", offerId: offer.id }, select: { id: true, number: true } });
    if (existing) return NextResponse.json({ error: `Joining letter ${existing.number} already exists for this offer.`, existingId: existing.id }, { status: 409 });
    input = joiningFromOffer(toHrLetter(offer));
  }

  const v = validateLetterInput(input);
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  if (fromOfferId) v.data.offerId = fromOfferId;
  const me = await getAdmin();

  // The number column is unique. If two letters are created at the same moment, the second retries with the next number.
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const row = await prisma.hrLetter.create({
        data: { ...v.data, status: "DRAFT", token: newToken(), number: await nextNumber(v.data.type), createdBy: me?.email ?? "" },
      });
      return NextResponse.json({ letter: toHrLetter(row) }, { status: 201 });
    } catch (e) {
      if (!isUniqueClash(e)) throw e;
    }
  }
  return NextResponse.json({ error: "Could not assign a letter number. Please try again." }, { status: 409 });
}
