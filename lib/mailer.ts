import nodemailer from "nodemailer";
import { getSiteSettings, SITE_URL, whatsappLink } from "./site";
import { proposalPath, type Proposal } from "./proposals";
import {
  inquiryAutoReply,
  inquiryNotification,
  projectWelcome,
  proposalAcceptedNotification,
  proposalEmail,
  proposalFollowUp,
  type Brand,
  type Email,
} from "./email/templates";

type InquiryMail = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string | null;
  message: string;
  source: string;
  createdAt?: Date | string;
  pageUrl?: string;
};

/** True when SMTP login details are present. */
export function smtpConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

/** True when SMTP settings and a team notification address are present in the environment. */
export function mailConfigured() {
  return smtpConfigured() && Boolean(process.env.NOTIFY_EMAIL);
}

let transporter: nodemailer.Transporter | null = null;
function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 465);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure: port === 465,
      // Greet the mail server with our own domain instead of the serverless host's random name.
      name: (process.env.SMTP_FROM || process.env.SMTP_USER || "").split("@")[1]?.replace(/>.*$/, "") || undefined,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      // Keep the contact form responsive even if the mail server is slow or unreachable.
      connectionTimeout: 7000,
      greetingTimeout: 5000,
      socketTimeout: 8000,
    });
  }
  return transporter;
}

export async function getBrand(): Promise<Brand> {
  const s = await getSiteSettings();
  return {
    siteName: s.siteName,
    siteUrl: SITE_URL,
    email: s.contactEmail,
    phone: s.contactPhone,
    whatsapp: whatsappLink(s.whatsappNumber, `Hi ${s.siteName}, `),
    address: s.address,
  };
}

/** Where client replies should land: the team inbox. */
function replyToAddress(brand: Brand) {
  return process.env.REPLY_TO_EMAIL || process.env.NOTIFY_EMAIL || brand.email;
}

/** Turns a nodemailer error into a short reason the admin can act on (no secrets included). */
function smtpErrorMessage(err: unknown) {
  const e = err as { code?: string; responseCode?: number; response?: string; message?: string };
  const host = `${process.env.SMTP_HOST || "smtp.gmail.com"}:${process.env.SMTP_PORT || 465}`;
  if (e.code === "EAUTH" || e.responseCode === 535) {
    return `Email login failed on ${host}. Check SMTP_USER and SMTP_PASS (and that SMTP_HOST matches your email provider).`;
  }
  if (e.code === "ETIMEDOUT" || e.code === "ECONNECTION" || e.code === "ESOCKET" || e.code === "EDNS") {
    return `Could not connect to the mail server ${host}. Check SMTP_HOST and SMTP_PORT.`;
  }
  if (e.code === "EENVELOPE") return "The recipient email address was rejected. Check the client's email.";
  const detail = String(e.response || e.message || "").slice(0, 160);
  return `The email could not be sent (${e.code || "error"}${detail ? `: ${detail}` : ""}).`;
}

/** Sends one email. Never throws; returns an error message on failure. */
async function send(to: string, mail: Email, opts: { replyTo?: string | { name: string; address: string }; fromName: string }) {
  try {
    await getTransporter().sendMail({
      from: `"${opts.fromName.replace(/"/g, "")}" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to,
      replyTo: opts.replyTo,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
    });
    return null;
  } catch (err) {
    console.error("[mailer] Failed to send email:", err);
    return smtpErrorMessage(err);
  }
}

/**
 * Emails the team about a new website inquiry and sends the visitor a branded confirmation.
 * Never throws — failures are only logged, the inquiry is already saved.
 */
export async function sendInquiryEmails(inq: InquiryMail) {
  if (!smtpConfigured()) {
    console.warn("[mailer] SMTP_USER / SMTP_PASS not set — skipping inquiry emails.");
    return;
  }
  const brand = await getBrand();
  const jobs: Promise<unknown>[] = inq.email
    ? [send(inq.email, inquiryAutoReply(inq, brand), { fromName: brand.siteName, replyTo: replyToAddress(brand) })]
    : [];
  if (process.env.NOTIFY_EMAIL) {
    jobs.push(
      send(process.env.NOTIFY_EMAIL, inquiryNotification(inq, brand), {
        fromName: `${brand.siteName} Website`,
        ...(inq.email ? { replyTo: { name: inq.name, address: inq.email } } : {}),
      })
    );
  } else {
    console.warn("[mailer] NOTIFY_EMAIL not set — skipping the team notification.");
  }
  await Promise.all(jobs);
}

export type ProposalEmailKind = "proposal" | "followup" | "welcome";

/** Sends a proposal, follow-up or welcome email to the client. Returns an error message or null. */
export async function sendProposalEmail(kind: ProposalEmailKind, pr: Proposal): Promise<string | null> {
  if (!smtpConfigured()) return "Email is not set up: add SMTP_USER and SMTP_PASS in the hosting environment variables.";
  const brand = await getBrand();
  const link = `${brand.siteUrl}${proposalPath(pr.token)}`;
  const mail = kind === "proposal" ? proposalEmail(pr, link, brand) : kind === "followup" ? proposalFollowUp(pr, link, brand) : projectWelcome(pr, link, brand);
  return send(pr.clientEmail, mail, { fromName: brand.siteName, replyTo: replyToAddress(brand) });
}

/** Tells the team a client accepted a proposal online. Never throws. */
export async function sendProposalAcceptedNotification(pr: Proposal) {
  if (!mailConfigured()) return;
  const brand = await getBrand();
  await send(process.env.NOTIFY_EMAIL!, proposalAcceptedNotification(pr, brand), {
    fromName: `${brand.siteName} Website`,
    replyTo: { name: pr.clientName, address: pr.clientEmail },
  });
}
