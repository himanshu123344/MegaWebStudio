import { NextRequest, NextResponse } from "next/server";
import { sendInquiryEmails, type InquiryEmailResult } from "@/lib/mailer";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { INQUIRY_STATUSES } from "@/lib/inquiries";
import { SITE_URL } from "@/lib/site";

const EMAIL_RE = /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
const MIN_FILL_MS = 3000; // real people need more than 3 seconds to fill the form
/** How long the form waits for the emails. Kept under the host's 10-second function limit. */
const INQUIRY_EMAIL_WAIT_MS = 7000;

/** Single-line text: no control characters or line breaks (blocks email header injection), trimmed and capped. */
function line(v: unknown, max: number) {
  return typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, max) : "";
}
/** Multi-line text: keeps line breaks, drops other control characters. */
function text(v: unknown, max: number) {
  return typeof v === "string"
    ? v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, "").replace(/\n{4,}/g, "\n\n\n").trim().slice(0, max)
    : "";
}
/** Only keep a page URL that belongs to this site. */
function pageUrl(v: unknown) {
  const s = line(v, 500);
  try {
    const u = new URL(s, SITE_URL);
    return u.origin === new URL(SITE_URL).origin ? u.href : "";
  } catch {
    return "";
  }
}

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

// Public: contact / quote form submission
export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  if (!(await rateLimit(`inquiry:${ip}`, 5, 10 * 60_000))) {
    return fail("Too many submissions. Please try again in a few minutes.", 429);
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Invalid request.");

  // Honeypot: real users never fill this hidden field. Pretend success for bots.
  if (line(body.website, 200)) return NextResponse.json({ ok: true }, { status: 201 });

  // Timing check: the form sends how long it was open before submitting.
  const elapsed = Number(body.elapsed);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return fail("That was a little too quick. Please wait a moment and submit again.");
  }

  if (!(await verifyTurnstile(line(body.turnstileToken, 2048), ip))) {
    return fail("Please complete the security check and try again.");
  }

  const name = line(body.name, 120);
  const email = line(body.email, 200).toLowerCase();
  const phone = line(body.phone, 40);
  const service = line(body.service, 150);
  const budget = line(body.budget, 100);
  const message = text(body.message, 5000);
  const source = line(body.source, 60) || "Contact Page";

  if (name.length < 2 || !/\p{L}/u.test(name)) return fail("Please enter your name.");
  if (/https?:\/\/|www\./i.test(name)) return fail("Please enter your name without links.");
  // Email is optional (many visitors prefer a call or WhatsApp), but must be valid when given.
  if (email && !EMAIL_RE.test(email)) return fail("Please check your email address.");
  const digits = phone.replace(/\D/g, "");
  if (!/^[+\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) return fail("Please enter a valid phone number.");
  if (!service) return fail("Please choose a service.");

  const page = pageUrl(body.page);
  const inquiry = await prisma.inquiry.create({
    data: { name, email, phone, service, budget: budget || null, message, source, pageUrl: page || null },
  });

  // Email the owner and the visitor before responding (work after the response can be cut off on serverless hosts).
  // Capped so a slow mail server can never push the request past the host's function time limit; the mail
  // timeouts in lib/mailer.ts are shorter, so a slow server normally comes back as FAILED with its reason.
  const result: InquiryEmailResult = await Promise.race([
    sendInquiryEmails({ ...inquiry, pageUrl: page }),
    new Promise<InquiryEmailResult>((resolve) =>
      setTimeout(
        () => resolve({ status: "TIMEOUT", error: `The mail server did not finish within ${INQUIRY_EMAIL_WAIT_MS / 1000} seconds. The email may still arrive; if this repeats, use Send test email in the admin panel.` }),
        INQUIRY_EMAIL_WAIT_MS
      )
    ),
  ]);
  if (result.status !== "SENT" || result.error) console.error(`[inquiry ${inquiry.id}] email ${result.status}: ${result.error}`);

  // The enquiry is saved either way; recording the email result must never fail the form.
  await prisma.inquiry
    .update({ where: { id: inquiry.id }, data: { emailStatus: result.status, emailError: result.error } })
    .catch((err) => console.error(`[inquiry ${inquiry.id}] could not save the email status:`, err));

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
