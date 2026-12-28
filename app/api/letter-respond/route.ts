import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { sendHrResponseNotification } from "@/lib/mailer";
import { isPastDeadline, toHrLetter } from "@/lib/hr-letters";
import { str } from "@/lib/json";

// Public: the candidate accepts or declines a sent letter from its link. The unguessable token is the credential.
export async function POST(req: NextRequest) {
  if (!(await rateLimit(`letter:${clientIp(req)}`, 10, 10 * 60_000))) {
    return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
  }
  const body = (await req.json().catch(() => null)) as { token?: unknown; action?: unknown; note?: unknown } | null;
  const token = str(body?.token, 64);
  const action = body?.action;
  if (!token || (action !== "accept" && action !== "decline")) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const row = await prisma.hrLetter.findUnique({ where: { token } });
  if (!row || row.status === "DRAFT") return NextResponse.json({ error: "Letter not found." }, { status: 404 });
  if (row.status !== "SENT") return NextResponse.json({ error: "You have already responded to this letter.", status: row.status }, { status: 409 });
  if (row.type === "JOINING" && action === "decline") return NextResponse.json({ error: "Please contact us if you cannot join on this date." }, { status: 400 });
  if (isPastDeadline(row.validUntil)) {
    return NextResponse.json({ error: "The last date to respond has passed. Please contact us." }, { status: 410 });
  }

  const status = action === "accept" ? "ACCEPTED" : "DECLINED";
  // Changes the letter only if it is still waiting for a reply, so two clicks cannot both count.
  const { count } = await prisma.hrLetter.updateMany({
    where: { id: row.id, status: "SENT" },
    data: { status, respondedAt: new Date(), responseNote: str(body?.note, 1000) },
  });
  if (!count) return NextResponse.json({ error: "You have already responded to this letter." }, { status: 409 });

  const updated = await prisma.hrLetter.findUnique({ where: { id: row.id } });
  if (updated) await sendHrResponseNotification(toHrLetter(updated));
  return NextResponse.json({ ok: true, status });
}
