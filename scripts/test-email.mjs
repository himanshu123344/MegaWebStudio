// Tests the email settings: logs in to the SMTP server and sends one test email to NOTIFY_EMAIL.
// Prints the exact error when something is wrong. Never prints passwords.
//
// Usage:
//   npm run email:test              (uses .env)
//   npm run email:test -- --check   (login only, sends nothing)
import "dotenv/config";
import nodemailer from "nodemailer";

const env = process.env;
const port = Number(env.SMTP_PORT || 465);
const host = env.SMTP_HOST || "smtp.gmail.com";
const user = (env.SMTP_USER || "").trim();
const to = (env.NOTIFY_EMAIL || "").trim();
const checkOnly = process.argv.includes("--check");

const OPTIONAL = ["SMTP_HOST", "SMTP_PORT", "SMTP_FROM"];
const yes = (k) => (env[k] ? "set" : OPTIONAL.includes(k) ? "not set (optional)" : "MISSING");
console.log("Settings (values hidden):");
for (const k of ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "NOTIFY_EMAIL", "SMTP_FROM"]) console.log(`  ${k.padEnd(13)} ${yes(k)}`);
console.log(`  -> ${host}:${port}, ${port === 465 ? "SSL" : "STARTTLS"}`);

if (!user || !env.SMTP_PASS) {
  console.error("\nFAILED: SMTP_USER and SMTP_PASS must both be set.");
  process.exit(1);
}
if (user.toLowerCase() === to.toLowerCase())
  console.warn("\nNote: NOTIFY_EMAIL is the same address as SMTP_USER. Gmail often puts mail you send to yourself under Sent, not the Inbox.");

const transport = nodemailer.createTransport({
  host,
  port,
  secure: port === 465,
  auth: { user, pass: env.SMTP_PASS },
  connectionTimeout: 10000,
  greetingTimeout: 8000,
  socketTimeout: 10000,
});

function explain(e) {
  if (e.code === "EAUTH" || e.responseCode === 535)
    return "Login refused. For Gmail, SMTP_PASS must be an App Password (16 letters, 2-Step Verification on). Changing the Google password cancels old App Passwords.";
  if (["ETIMEDOUT", "ECONNECTION", "ESOCKET", "EDNS"].includes(e.code))
    return `Could not reach ${host}:${port}. Check SMTP_HOST / SMTP_PORT (465 = SSL, 587 = STARTTLS), or the network blocks outgoing mail.`;
  return "See the server reply above.";
}

try {
  const t0 = Date.now();
  await transport.verify();
  console.log(`\nLogin OK (${Date.now() - t0} ms).`);
  if (checkOnly) process.exit(0);
  if (!to) {
    console.error("FAILED: NOTIFY_EMAIL is not set, so there is nowhere to send the test.");
    process.exit(1);
  }
  const at = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  const info = await transport.sendMail({
    from: `"Website test" <${env.SMTP_FROM || user}>`,
    to,
    subject: `Test email from the website script (${at})`,
    text: `Test sent ${at} IST. If you can read this, enquiry emails can reach this inbox.`,
  });
  console.log(`Sent to ${to}. Server reply: ${info.response}`);
  console.log("Check Inbox, Spam and Sent.");
} catch (e) {
  console.error(`\nFAILED: ${e.code || "error"} ${e.responseCode || ""}\n  ${String(e.response || e.message).slice(0, 300)}\n  ${explain(e)}`);
  process.exit(1);
}
