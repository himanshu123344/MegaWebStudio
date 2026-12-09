import nodemailer from "nodemailer";

type InquiryMail = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string | null;
  message: string;
  source: string;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** True when SMTP settings and a notification address are present in the environment. */
export function mailConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS && process.env.NOTIFY_EMAIL);
}

let transporter: nodemailer.Transporter | null = null;
function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 465);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      // Keep the contact form responsive even if the mail server is slow or unreachable.
      connectionTimeout: 7000,
      greetingTimeout: 5000,
      socketTimeout: 8000,
    });
  }
  return transporter;
}

/** Emails the team about a new website inquiry. Never throws — failures are only logged. */
export async function sendInquiryNotification(inq: InquiryMail) {
  if (!mailConfigured()) {
    console.warn("[mailer] SMTP_USER / SMTP_PASS / NOTIFY_EMAIL not set — skipping inquiry email.");
    return;
  }
  const site = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
  const rows: [string, string][] = [
    ["Name", inq.name],
    ["Email", inq.email],
    ["Phone", inq.phone],
    ["Service", inq.service],
    ["Budget", inq.budget || "—"],
    ["Source", inq.source],
  ];

  const text = [
    `New inquiry from ${inq.name}`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message:",
    inq.message,
    "",
    `Manage inquiries: ${site}/admin?tab=inquiries`,
  ].join("\n");

  const html = `
<div style="font-family:Arial,sans-serif;max-width:600px;color:#0f172a">
  <h2 style="margin:0 0 16px">New website inquiry</h2>
  <table style="border-collapse:collapse;width:100%;font-size:14px">
    ${rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 12px 6px 0;color:#64748b;width:90px;vertical-align:top">${k}</td><td style="padding:6px 0">${esc(v)}</td></tr>`
      )
      .join("")}
  </table>
  <p style="margin:20px 0 6px;color:#64748b;font-size:13px">Message</p>
  <div style="white-space:pre-wrap;background:#f1f5f9;border-radius:8px;padding:14px;font-size:14px">${esc(inq.message)}</div>
  <p style="margin-top:24px"><a href="${esc(site)}/admin?tab=inquiries" style="background:#3267e8;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-size:14px">Open admin panel</a></p>
  <p style="color:#94a3b8;font-size:12px">Reply to this email to answer ${esc(inq.name)} directly.</p>
</div>`;

  try {
    await getTransporter().sendMail({
      from: `"MetaWebStudio Website" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to: process.env.NOTIFY_EMAIL,
      replyTo: { name: inq.name, address: inq.email },
      subject: `New inquiry: ${inq.service} — ${inq.name}`.replace(/[\r\n]+/g, " ").slice(0, 200),
      text,
      html,
    });
  } catch (err) {
    console.error("[mailer] Failed to send inquiry notification:", err);
  }
}
