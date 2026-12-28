import nodemailer, { type Transporter } from "nodemailer";
import { getSiteSettings, SITE_URL, whatsappLink } from "./site";
import { proposalPath, type Proposal } from "./proposals";
import { letterPath, type HrLetter } from "./hr-letters";
import {
  inquiryAutoReply,
  inquiryNotification,
  projectWelcome,
  hrLetterEmail,
  hrLetterResponseNotification,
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

let transporter: Transporter | null = null;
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
      // Keep the contact form responsive even if the mail server is slow or unreachable. These stay below the
      // enquiry route's own wait (INQUIRY_EMAIL_WAIT_MS), so a slow server is reported as an error, not lost.
      connectionTimeout: 5000,
      greetingTimeout: 4000,
      socketTimeout: 6000,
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
    return host.includes("gmail")
      ? `Gmail refused the login on ${host}. SMTP_PASS must be a Gmail App Password (16 letters) for SMTP_USER, with 2-Step Verification on. App Passwords stop working when the Google password is changed: create a new one and update SMTP_PASS.`
      : `Email login failed on ${host}. Check SMTP_USER and SMTP_PASS (and that SMTP_HOST matches your email provider).`;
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

/** What happened to the team email about one enquiry. Saved on the enquiry and shown in the admin panel. */
export type InquiryEmailResult = { status: "SENT" | "FAILED" | "SKIPPED" | "TIMEOUT"; error: string | null };

/** Env variables the email setup reads. Only names: values are never returned or logged. */
export const EMAIL_ENV = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "NOTIFY_EMAIL", "SMTP_FROM", "REPLY_TO_EMAIL"] as const;

const NOT_SET_UP =
  "Email is not set up on the server: SMTP_USER and SMTP_PASS are missing. Add them in Netlify (scope: Functions or All) and redeploy.";
const NO_NOTIFY = "NOTIFY_EMAIL is missing on the server, so there is no address to send enquiries to.";

/**
 * Emails the team about a new website inquiry and sends the visitor a branded confirmation.
 * Never throws. Returns what happened to the team email, so the caller can save it on the enquiry.
 */
export async function sendInquiryEmails(inq: InquiryMail): Promise<InquiryEmailResult> {
  if (!smtpConfigured()) {
    console.error("[mailer] " + NOT_SET_UP);
    return { status: "SKIPPED", error: NOT_SET_UP };
  }
  const brand = await getBrand();
  const autoReply = inq.email ? send(inq.email, inquiryAutoReply(inq, brand), { fromName: brand.siteName, replyTo: replyToAddress(brand) }) : null;
  const notify = process.env.NOTIFY_EMAIL
    ? send(process.env.NOTIFY_EMAIL, inquiryNotification(inq, brand), {
        fromName: `${brand.siteName} Website`,
        ...(inq.email ? { replyTo: { name: inq.name, address: inq.email } } : {}),
      })
    : null;
  if (!notify) console.error("[mailer] " + NO_NOTIFY);

  const [notifyError, autoReplyError] = await Promise.all([notify, autoReply]);
  const replyNote = autoReplyError ? `Confirmation to the visitor failed: ${autoReplyError}` : null;
  if (!notify) return { status: "SKIPPED", error: [NO_NOTIFY, replyNote].filter(Boolean).join(" ") };
  if (notifyError) return { status: "FAILED", error: [notifyError, replyNote].filter(Boolean).join(" ") };
  return { status: "SENT", error: replyNote };
}

/** Problems in the email settings that stop or hide mail, as plain sentences. Reads only names and domains. */
export function emailSetupWarnings() {
  const out: string[] = [];
  const user = (process.env.SMTP_USER || "").trim().toLowerCase();
  const host = (process.env.SMTP_HOST || "smtp.gmail.com").toLowerCase();
  const port = Number(process.env.SMTP_PORT || 465);
  const notify = (process.env.NOTIFY_EMAIL || "").trim().toLowerCase();
  const from = (process.env.SMTP_FROM || "").replace(/^.*</, "").replace(/>.*$/, "").trim().toLowerCase();
  if (!smtpConfigured()) out.push(NOT_SET_UP);
  if (!notify) out.push(NO_NOTIFY);
  if (port !== 465 && port !== 587) out.push(`SMTP_PORT is ${port}. Use 465 (SSL) or 587 (STARTTLS).`);
  if (host.includes("gmail") && /\s/.test(process.env.SMTP_PASS || "")) out.push("SMTP_PASS contains spaces. Paste the Gmail App Password as 16 letters without spaces.");
  if (host.includes("gmail") && process.env.SMTP_PASS && process.env.SMTP_PASS.replace(/\s/g, "").length !== 16)
    out.push("SMTP_PASS is not 16 characters. Gmail needs an App Password (not your normal Gmail password).");
  if (host.includes("gmail") && from && from !== user)
    out.push("SMTP_FROM is a different address from SMTP_USER. Gmail only sends from your own address or a verified alias; remove SMTP_FROM or add it as an alias in Gmail.");
  if (user && notify && user === notify)
    out.push("NOTIFY_EMAIL is the same Gmail address as SMTP_USER. Gmail often files mail you send to yourself under Sent, not the Inbox. Check Sent and All Mail, or use another address for NOTIFY_EMAIL.");
  return out;
}

/** Logs in to the mail server and, when asked, sends a test email to NOTIFY_EMAIL. Never throws. */
export async function testEmailSetup(sendTest: boolean) {
  const env = Object.fromEntries(EMAIL_ENV.map((k) => [k, Boolean(process.env[k])]));
  const result = {
    env,
    host: process.env.SMTP_HOST || "smtp.gmail.com (default)",
    port: Number(process.env.SMTP_PORT || 465),
    to: process.env.NOTIFY_EMAIL || null,
    warnings: emailSetupWarnings(),
    login: null as string | null,
    send: null as string | null,
  };
  if (!smtpConfigured()) return { ...result, login: "Skipped: SMTP_USER / SMTP_PASS are not set." };
  try {
    await getTransporter().verify();
    result.login = "OK";
  } catch (err) {
    console.error("[mailer] SMTP login test failed:", err);
    return { ...result, login: smtpErrorMessage(err) };
  }
  if (sendTest && process.env.NOTIFY_EMAIL) {
    const brand = await getBrand();
    const at = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const err = await send(
      process.env.NOTIFY_EMAIL,
      {
        subject: `Test email from ${brand.siteName} (${at})`,
        text: `This is a test from the admin panel of ${brand.siteUrl}, sent ${at} IST.\n\nIf you can read this, website enquiries will reach this inbox.`,
        html: `<p>This is a test from the admin panel of <a href="${brand.siteUrl}">${brand.siteUrl}</a>, sent ${at} IST.</p><p>If you can read this, website enquiries will reach this inbox.</p>`,
      },
      { fromName: `${brand.siteName} Website` }
    );
    result.send = err ?? "OK";
  }
  return result;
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

/** Emails a candidate the link to their offer or joining letter. Returns an error message or null. */
export async function sendHrLetterEmail(l: HrLetter): Promise<string | null> {
  if (!smtpConfigured()) return "Email is not set up: add SMTP_USER and SMTP_PASS in the hosting environment variables.";
  const brand = await getBrand();
  return send(l.candidateEmail, hrLetterEmail(l, `${brand.siteUrl}${letterPath(l.token)}`, brand), { fromName: brand.siteName, replyTo: replyToAddress(brand) });
}

/** Tells the team (NOTIFY_EMAIL) that a candidate accepted or declined a letter. Never throws. */
export async function sendHrResponseNotification(l: HrLetter) {
  if (!mailConfigured()) return;
  const brand = await getBrand();
  await send(process.env.NOTIFY_EMAIL!, hrLetterResponseNotification(l, brand), {
    fromName: `${brand.siteName} HR`,
    replyTo: { name: l.candidateName, address: l.candidateEmail },
  });
}
