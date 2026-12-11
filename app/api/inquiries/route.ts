import { NextRequest, NextResponse } from "next/server";
import { sendInquiryEmails } from "@/lib/mailer";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { str } from "@/lib/json";
import { INQUIRY_STATUSES } from "@/lib/inquiries";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Public: contact / quote form submission
export async function POST(req: NextRequest) {
  if (!rateLimit(`inquiry:${clientIp(req)}`, 5, 10 * 60_000)) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field. Pretend success for bots.
  if (str(body.website)) return NextResponse.json({ ok: true }, { status: 201 });

  const name = str(body.name, 120);
  const email = str(body.email, 200).toLowerCase();
  const phone = str(body.phone, 40);
  const service = str(body.service, 150);
  const budget = str(body.budget, 100);
  const message = str(body.message, 5000);
  const source = str(body.source, 60) || "Contact Page";

  if (name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  // Email is optional (many visitors prefer a call or WhatsApp), but must be valid when given.
  if (email && !EMAIL_RE.test(email)) return NextResponse.json({ error: "Please check your email address." }, { status: 400 });
  if (phone.replace(/\D/g, "").length < 7)
    return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  if (!service) return NextResponse.json({ error: "Please choose a service." }, { status: 400 });

  const inquiry = await prisma.inquiry.create({
    data: { name, email, phone, service, budget: budget || null, message, source },
  });

  // Email the team and the visitor before responding: on serverless hosts (Netlify/Vercel) work scheduled after
  // the response can be cut off. The mailer has short timeouts and never throws, so a mail problem
  // can't block or fail the visitor's submission — the inquiry is already saved.
  // Capped so a slow mail server can never push the request past the host's function time limit.
  await Promise.race([sendInquiryEmails(inquiry), new Promise((resolve) => setTimeout(resolve, 6000))]);

  return NextResponse.json({ ok: true }, { status: 201 });
}

// Admin: list inquiries (optional ?status=NEW)
export async function GET(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const status = req.nextUrl.searchParams.get("status");
  const where = status && (INQUIRY_STATUSES as readonly string[]).includes(status) ? { status } : {};
  const inquiries = await prisma.inquiry.findMany({ where, orderBy: { createdAt: "desc" }, take: 500 });
  return NextResponse.json({ inquiries }, { headers: { "Cache-Control": "no-store" } });
}
