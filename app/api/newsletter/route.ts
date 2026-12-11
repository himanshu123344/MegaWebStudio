import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { str } from "@/lib/json";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SOURCE = "Newsletter";

// Public: footer newsletter sign-up. Saved as an inquiry (source "Newsletter") so it shows up in Admin → Inquiries.
export async function POST(req: NextRequest) {
  if (!(await rateLimit(`newsletter:${clientIp(req)}`, 5, 10 * 60_000))) {
    return NextResponse.json({ error: "Too many attempts. Please try again in a few minutes." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  // Honeypot: real visitors never fill this hidden field.
  if (str(body.website)) return NextResponse.json({ ok: true }, { status: 201 });

  const email = str(body.email, 200).toLowerCase();
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });

  const existing = await prisma.inquiry.findFirst({ where: { email, source: SOURCE }, select: { id: true } });
  if (!existing) {
    await prisma.inquiry.create({
      data: {
        name: "Newsletter subscriber",
        email,
        phone: "-",
        service: SOURCE,
        message: "Signed up for email updates from the website footer.",
        source: SOURCE,
      },
    });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
