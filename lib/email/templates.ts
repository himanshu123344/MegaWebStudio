/**
 * Branded transactional emails. Table layout + inline styles only, so they render the same in
 * Gmail, Outlook, Apple Mail and phone apps. Every template returns { subject, html, text }.
 */
import { fmtDate, inr, proposalTotals, type Proposal } from "../proposals";
import { LETTER_WORDS, type HrLetter } from "../hr-letters";

export type Brand = {
  siteName: string;
  siteUrl: string;
  email: string;
  phone: string;
  whatsapp: string | null; // wa.me link
};

export type Email = { subject: string; html: string; text: string };

type Inquiry = {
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

/** The person who signs every email. The founder signs them. */

const istTime = (d: Date | string) =>
  new Date(d).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST";

const C = {
  ink: "#0f172a",
  body: "#334155",
  muted: "#64748b",
  line: "#e2e8f0",
  soft: "#f1f5f9",
  blue: "#2563eb",
  violet: "#7c3aed",
  dark: "#0b1020",
  green: "#25d366",
};
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const nl2br = (s: string) => esc(s).replace(/\r?\n/g, "<br>");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 200);
const firstName = (name: string) => name.trim().split(/\s+/)[0] || name;

// ---------------------------------------------------------------------------
// Building blocks
// ---------------------------------------------------------------------------

function button(label: string, href: string, color = C.blue) {
  return `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:8px 0"><tr>
<td style="border-radius:999px;background:${color}"><a href="${esc(href)}" target="_blank" style="display:inline-block;padding:14px 28px;font-family:${FONT};font-size:15px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px">${esc(label)}</a></td>
</tr></table>`;
}

const p = (html: string) => `<p style="margin:0 0 16px;font-family:${FONT};font-size:15px;line-height:1.65;color:${C.body}">${html}</p>`;
const h = (text: string) => `<h2 style="margin:28px 0 12px;font-family:${FONT};font-size:17px;font-weight:700;color:${C.ink}">${esc(text)}</h2>`;

function detailsTable(rows: [string, string][]) {
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid ${C.line};border-radius:12px;border-collapse:separate;overflow:hidden">
${rows
  .map(
    ([k, v], i) => `<tr><td style="padding:12px 16px;width:120px;font-family:${FONT};font-size:13px;color:${C.muted};vertical-align:top;${i ? `border-top:1px solid ${C.line};` : ""}">${esc(k)}</td>
<td style="padding:12px 16px;font-family:${FONT};font-size:14px;color:${C.ink};font-weight:600;${i ? `border-top:1px solid ${C.line};` : ""}">${nl2br(v)}</td></tr>`
  )
  .join("")}
</table>`;
}

function steps(items: [string, string][]) {
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
${items
  .map(
    ([title, desc], i) => `<tr>
<td width="44" valign="top" style="padding:0 0 18px"><div style="width:32px;height:32px;line-height:32px;border-radius:999px;background:#eef2ff;color:${C.blue};font-family:${FONT};font-size:14px;font-weight:800;text-align:center">${i + 1}</div></td>
<td valign="top" style="padding:4px 0 18px;font-family:${FONT}"><div style="font-size:15px;font-weight:700;color:${C.ink}">${esc(title)}</div><div style="margin-top:3px;font-size:14px;line-height:1.55;color:${C.muted}">${esc(desc)}</div></td>
</tr>`
  )
  .join("")}
</table>`;
}

function checklist(items: string[]) {
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
${items
  .map(
    (t) => `<tr><td width="28" valign="top" style="padding:4px 0;font-family:${FONT};font-size:15px;color:#10b981;font-weight:800">&#10003;</td><td style="padding:4px 0;font-family:${FONT};font-size:15px;line-height:1.55;color:${C.body}">${esc(t)}</td></tr>`
  )
  .join("")}
</table>`;
}

function proposalSummary(pr: Proposal) {
  const { total } = proposalTotals(pr);
  const rows: [string, string][] = [
    ["Proposal", `${pr.number} · ${pr.title}`],
    ["Investment", inr(total)],
  ];
  if (pr.timeline) rows.push(["Timeline", pr.timeline]);
  if (pr.validUntil) rows.push(["Valid until", fmtDate(pr.validUntil)]);
  return detailsTable(rows);
}

/** Wraps content in the branded shell: dark header with logo, white card, contact footer. */
function layout(b: Brand, opts: { preheader: string; eyebrow: string; title: string; body: string; footer?: string }) {
  const [first, last] = /^(.+?)([A-Z][a-z]+)$/.exec(b.siteName)?.slice(1) ?? [b.siteName, ""];
  const tel = b.phone.replace(/[^\d+]/g, "");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(opts.title)}</title></head>
<body style="margin:0;padding:0;background:${C.soft};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.soft}">${esc(opts.preheader)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${C.soft}"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px">

<tr><td style="background:${C.dark};border-radius:20px 20px 0 0;padding:28px 32px 26px">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
    <td style="font-family:${FONT};font-size:22px;font-weight:800;color:#ffffff;letter-spacing:-0.3px"><a href="${esc(b.siteUrl)}" style="color:#ffffff;text-decoration:none">${esc(first)}<span style="color:#60a5fa">${esc(last)}</span></a>
      <div style="margin-top:4px;font-size:10px;font-weight:700;letter-spacing:2.5px;color:#94a3b8;text-transform:uppercase">Digital Growth Agency</div></td>
  </tr></table>
  <div style="margin-top:26px;font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#93c5fd">${esc(opts.eyebrow)}</div>
  <h1 style="margin:8px 0 0;font-family:${FONT};font-size:26px;line-height:1.25;font-weight:800;color:#ffffff">${esc(opts.title)}</h1>
</td></tr>
<tr><td style="height:4px;line-height:4px;font-size:0;background:${C.blue};background-image:linear-gradient(90deg,${C.blue},${C.violet},#06b6d4)">&nbsp;</td></tr>

<tr><td style="background:#ffffff;padding:32px;border-radius:0 0 20px 20px">
${opts.body}
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:28px;border-top:1px solid ${C.line}"><tr><td style="padding-top:20px;font-family:${FONT};font-size:14px;line-height:1.6;color:${C.body}">
    Warm regards,<br><strong style="color:${C.ink}">${esc(b.siteName)}</strong><br>
    <a href="tel:${esc(tel)}" style="color:${C.blue};text-decoration:none">${esc(b.phone)}</a> &nbsp;·&nbsp; <a href="mailto:${esc(b.email)}" style="color:${C.blue};text-decoration:none">${esc(b.email)}</a>
  </td></tr></table>
</td></tr>

<tr><td align="center" style="padding:24px 16px;font-family:${FONT};font-size:12px;line-height:1.7;color:${C.muted}">
  ${b.whatsapp ? `<a href="${esc(b.whatsapp)}" style="color:#16a34a;font-weight:700;text-decoration:none">Chat on WhatsApp</a> &nbsp;·&nbsp; ` : ""}<a href="${esc(b.siteUrl)}" style="color:${C.muted};text-decoration:none">${esc(b.siteUrl.replace(/^https?:\/\//, ""))}</a><br>
  ${esc(b.siteName)}<br>
  ${esc(opts.footer ?? `You are receiving this email because of your enquiry or project with ${b.siteName}.`)}
</td></tr>

</table></td></tr></table>
</body></html>`;
}

const signature = (b: Brand) => `\n\nWarm regards,\n${b.siteName}\n${b.phone} · ${b.email}\n${b.siteUrl}`;

// ---------------------------------------------------------------------------
// 1. Auto-reply to the visitor who filled the contact form
// ---------------------------------------------------------------------------
export function inquiryAutoReply(inq: Inquiry, b: Brand): Email {
  const name = firstName(inq.name);
  const details: [string, string][] = [
    ["Service", inq.service],
    ...(inq.budget ? ([["Budget", inq.budget]] as [string, string][]) : []),
    ["Phone", inq.phone],
    // The visitor's message is deliberately not echoed: this email goes to whatever address was typed
    // into a public form, so repeating free text would let the form be used to send spam.
  ];
  const nextSteps: [string, string][] = [
    ["I read your request", "I look at your message and, if you have one, your current website or brand online."],
    ["I reply within 24 hours", "Usually by phone or WhatsApp, Monday to Saturday, 10 AM to 7 PM IST."],
    ["You get a clear, fixed quote", "After a short call I send a written proposal with scope, timeline and price. No obligation."],
  ];
  const body = [
    p(`Hi ${esc(name)},`),
    p(`Thanks, I have received your message about <strong style="color:${C.ink}">${esc(inq.service)}</strong>. I will reply within 24 hours. You will hear from me directly, not from a sales team.`),
    h("What happens next"),
    steps(nextSteps),
    h("Your request"),
    detailsTable(details),
    `<div style="height:24px"></div>`,
    p("If it is urgent, message me on WhatsApp and I will reply as soon as I can during working hours. You can also simply reply to this email."),
    b.whatsapp ? button("Message on WhatsApp", b.whatsapp, "#16a34a") : button("Call me", `tel:${b.phone.replace(/[^\d+]/g, "")}`),
    `<div style="height:8px"></div>`,
    p(`Meanwhile you can look at <a href="${esc(b.siteUrl)}/portfolio" style="color:${C.blue}">my recent work</a> or <a href="${esc(b.siteUrl)}/pricing" style="color:${C.blue}">pricing</a>.`),
  ].join("\n");

  return {
    subject: oneLine(`Thanks ${name}, I've received your message | ${b.siteName}`),
    html: layout(b, { preheader: `Thanks ${name}! I'll reply within 24 hours about your ${inq.service} enquiry.`, eyebrow: "Message received", title: `Thanks, ${name}! Your message reached me.`, body }),
    text: [
      `Hi ${name},`,
      "",
      `Thanks, I have received your message about ${inq.service}. I will reply within 24 hours.`,
      "",
      "What happens next:",
      ...nextSteps.map(([t, d], i) => `${i + 1}. ${t} - ${d}`),
      "",
      "Your request:",
      ...details.map(([k, v]) => `${k}: ${v}`),
      "",
      b.whatsapp ? `Urgent? WhatsApp me: ${b.whatsapp}` : `Call me: ${b.phone}`,
      "You can also reply to this email.",
    ].join("\n") + signature(b),
  };
}

// ---------------------------------------------------------------------------
// 2. New-inquiry alert for the team
// ---------------------------------------------------------------------------
export function inquiryNotification(inq: Inquiry, b: Brand): Email {
  const wa = inq.phone.replace(/\D/g, "");
  const rows: [string, string][] = [
    ["Name", inq.name],
    ["Email", inq.email || "Not given (call or WhatsApp)"],
    ["Phone", inq.phone],
    ["Service", inq.service],
    ["Budget", inq.budget || "—"],
    ["Source", inq.source],
    ["Received", istTime(inq.createdAt ?? new Date())],
    ...(inq.pageUrl ? ([["Page", inq.pageUrl]] as [string, string][]) : []),
  ];
  const body = [
    p(`<strong style="color:${C.ink}">${esc(inq.name)}</strong> just sent an enquiry from the website. ${inq.email ? "Reply to this email to answer them directly." : "They left no email, so call or WhatsApp them."}`),
    detailsTable(rows),
    h("Message"),
    `<div style="padding:16px;border-radius:12px;background:${C.soft};font-family:${FONT};font-size:14px;line-height:1.65;color:${C.ink}">${nl2br(inq.message || "No message added. Call them to understand the requirement.")}</div>`,
    `<div style="height:20px"></div>`,
    button("Open in admin panel", `${b.siteUrl}/admin?tab=inquiries`),
    wa.length >= 7 ? p(`Quick reply: <a href="https://wa.me/${wa}" style="color:#16a34a;font-weight:700">WhatsApp ${esc(inq.name)}</a> · <a href="tel:${esc(inq.phone.replace(/[^\d+]/g, ""))}" style="color:${C.blue};font-weight:700">Call</a>`) : "",
  ].join("\n");
  return {
    subject: oneLine(`New inquiry: ${inq.service} — ${inq.name}`),
    html: layout(b, { preheader: `${inq.name} · ${inq.service} · ${inq.phone}`, eyebrow: "New website inquiry", title: `${inq.service}`, body }),
    text: [`New inquiry from ${inq.name}`, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", "Message:", inq.message || "(none)", "", `Manage: ${b.siteUrl}/admin?tab=inquiries`].join("\n"),
  };
}

// ---------------------------------------------------------------------------
// 3. Proposal / quote email to a client
// ---------------------------------------------------------------------------
export function proposalEmail(pr: Proposal, link: string, b: Brand): Email {
  const name = firstName(pr.clientName);
  const body = [
    p(`Hi ${esc(name)},`),
    p(`Thank you for your time. As discussed, here is my proposal for <strong style="color:${C.ink}">${esc(pr.title)}</strong>. It covers the scope, timeline and a fixed price, with no hidden charges.`),
    proposalSummary(pr),
    `<div style="height:20px"></div>`,
    button("View your proposal", link),
    p(`You can read it on any device, save it as a PDF and accept it online in one click. If anything needs changing, simply reply to this email.`),
  ].join("\n");
  return {
    subject: oneLine(`Your proposal: ${pr.title} | ${b.siteName}`),
    html: layout(b, { preheader: `Scope, timeline and a fixed price for ${pr.title}.`, eyebrow: `Proposal ${pr.number}`, title: `Your proposal is ready, ${name}`, body }),
    text: [`Hi ${name},`, "", `Here is my proposal for ${pr.title}.`, "", `View it here: ${link}`, "", `Total: ${inr(proposalTotals(pr).total)}`, pr.timeline ? `Timeline: ${pr.timeline}` : "", pr.validUntil ? `Valid until: ${fmtDate(pr.validUntil)}` : ""]
      .filter((l) => l !== "")
      .join("\n") + signature(b),
  };
}

// ---------------------------------------------------------------------------
// 4. Follow-up when a client has not replied to a proposal
// ---------------------------------------------------------------------------
export function proposalFollowUp(pr: Proposal, link: string, b: Brand): Email {
  const name = firstName(pr.clientName);
  const body = [
    p(`Hi ${esc(name)},`),
    p(`Just checking in on the proposal I sent for <strong style="color:${C.ink}">${esc(pr.title)}</strong>. Did you get a chance to look at it?`),
    p("If you have questions about the scope, timeline or price, I am happy to adjust it or walk you through it on a quick 15-minute call."),
    proposalSummary(pr),
    `<div style="height:20px"></div>`,
    button("Review the proposal", link),
    b.whatsapp ? p(`Prefer chat? <a href="${esc(b.whatsapp)}" style="color:#16a34a;font-weight:700">Message me on WhatsApp</a>.`) : "",
    pr.validUntil ? p(`<span style="color:${C.muted};font-size:13px">The quoted price is held until ${esc(fmtDate(pr.validUntil))}.</span>`) : "",
  ].join("\n");
  return {
    subject: oneLine(`Following up on your proposal: ${pr.title}`),
    html: layout(b, { preheader: `Any questions about the ${pr.title} proposal? Happy to help.`, eyebrow: "Quick follow-up", title: `Any questions, ${name}?`, body }),
    text: [`Hi ${name},`, "", `Just checking in on the proposal for ${pr.title}. Happy to answer questions or adjust it.`, "", `Proposal: ${link}`].join("\n") + signature(b),
  };
}

// ---------------------------------------------------------------------------
// 5. Welcome email once the project is confirmed
// ---------------------------------------------------------------------------
export function projectWelcome(pr: Proposal, link: string, b: Brand): Email {
  const name = firstName(pr.clientName);
  const plan: [string, string][] = [
    ["Kick-off call (this week)", "I confirm goals, pages and priorities, and set up a shared folder for your files."],
    ["Design", "You review the designs and give feedback. Two rounds of revisions are included."],
    ["Build and content", "I develop the site, add your content and set up SEO, forms and analytics."],
    ["Launch and training", "I take the site live, check speed and security, and show you how to update it."],
  ];
  const needs = [
    "Logo files (SVG or high-resolution PNG) and brand colours",
    "Page text, or a go-ahead for me to draft it",
    "Photos of your team, office, products or work",
    "Domain and hosting login, or permission to buy them in your name",
    "One point of contact for feedback, replying within 2 working days",
  ];
  const body = [
    p(`Hi ${esc(name)},`),
    p(`Welcome aboard! I am excited to start work on <strong style="color:${C.ink}">${esc(pr.title)}</strong>. Here is how the next few weeks will look${pr.timeline ? ` (estimated timeline: ${esc(pr.timeline)})` : ""}.`),
    h("Your project plan"),
    steps(plan),
    h("What I need from you"),
    checklist(needs),
    `<div style="height:12px"></div>`,
    p("The sooner I receive these, the sooner your project goes live. You can reply to this email with files or share a Google Drive link."),
    b.whatsapp ? button("Send files on WhatsApp", b.whatsapp, "#16a34a") : "",
    p(`Your proposal and agreed scope are always available <a href="${esc(link)}" style="color:${C.blue}">here</a>.`),
  ].join("\n");
  return {
    subject: oneLine(`Welcome to ${b.siteName}, ${name}! Next steps for ${pr.title}`),
    html: layout(b, { preheader: `Your project plan and the few things I need from you to get started.`, eyebrow: "Project confirmed", title: `Welcome aboard, ${name}!`, body }),
    text: [
      `Hi ${name},`,
      "",
      `Welcome aboard! I am excited to start work on ${pr.title}.`,
      "",
      "Your project plan:",
      ...plan.map(([t, d], i) => `${i + 1}. ${t} - ${d}`),
      "",
      "What I need from you:",
      ...needs.map((n) => `- ${n}`),
      "",
      `Proposal: ${link}`,
    ].join("\n") + signature(b),
  };
}

// ---------------------------------------------------------------------------
// 6. Team alert when a client accepts a proposal online
// ---------------------------------------------------------------------------
export function proposalAcceptedNotification(pr: Proposal, b: Brand): Email {
  const { total } = proposalTotals(pr);
  const body = [
    p(`<strong style="color:${C.ink}">${esc(pr.clientName)}</strong>${pr.company ? ` (${esc(pr.company)})` : ""} accepted proposal ${esc(pr.number)} online.`),
    detailsTable([
      ["Project", pr.title],
      ["Total", inr(total)],
      ["Email", pr.clientEmail],
      ["Phone", pr.clientPhone || "—"],
    ]),
    `<div style="height:20px"></div>`,
    p("Next: raise the 50% advance invoice and send the welcome email from the admin panel."),
    button("Open proposals", `${b.siteUrl}/admin?tab=proposals`),
  ].join("\n");
  return {
    subject: oneLine(`Proposal accepted: ${pr.title} — ${pr.clientName}`),
    html: layout(b, { preheader: `${pr.clientName} accepted ${pr.number} (${inr(total)}).`, eyebrow: "Proposal accepted", title: `${pr.clientName} said yes!`, body }),
    text: `${pr.clientName} accepted proposal ${pr.number} (${pr.title}), total ${inr(total)}.\n${b.siteUrl}/admin?tab=proposals`,
  };
}

// ---------------------------------------------------------------------------
// HR: the offer or joining letter link to a candidate, and the team notice when they respond
// ---------------------------------------------------------------------------
function letterSummary(l: HrLetter) {
  const w = LETTER_WORDS[l.type as keyof typeof LETTER_WORDS] ?? LETTER_WORDS.OFFER;
  const rows: [string, string][] = [
    [w.name, l.number],
    ["Role", l.designation + (l.department ? `, ${l.department}` : "")],
  ];
  if (l.joiningDate) rows.push(["Joining date", fmtDate(l.joiningDate)]);
  if (l.validUntil) rows.push([w.deadline, fmtDate(l.validUntil)]);
  return detailsTable(rows);
}

export function hrLetterEmail(l: HrLetter, link: string, b: Brand): Email {
  const name = firstName(l.candidateName);
  const offer = l.type !== "JOINING";
  const w = offer ? LETTER_WORDS.OFFER : LETTER_WORDS.JOINING;
  const lead = offer
    ? `We are pleased to offer you the role of <strong style="color:${C.ink}">${esc(l.designation)}</strong> at ${esc(b.siteName)}. Your offer letter is ready.`
    : `Thank you for accepting our offer. Your joining letter for the role of <strong style="color:${C.ink}">${esc(l.designation)}</strong> is ready.`;
  const ask = offer
    ? `Open the letter to read the full details, save it as a PDF, and accept or decline it online${l.validUntil ? ` by ${esc(fmtDate(l.validUntil))}` : ""}.`
    : `Open the letter to read it, save it as a PDF and confirm your joining online.`;
  const body = [p(`Hi ${esc(name)},`), p(lead), letterSummary(l), `<div style="height:20px"></div>`, button(offer ? "View your offer letter" : "View your joining letter", link), p(`${ask} If you have any questions, simply reply to this email.`)].join("\n");
  return {
    subject: oneLine(`${w.name} for ${l.designation} | ${b.siteName}`),
    html: layout(b, { preheader: `${w.name} ${l.number} for the role of ${l.designation}.`, eyebrow: `${w.name} ${l.number}`, title: offer ? `Welcome aboard, ${name}` : `Your joining letter, ${name}`, body, footer: `You are receiving this email because you applied for a role at ${b.siteName}.` }),
    text:
      [
        `Hi ${name},`,
        "",
        offer ? `We are pleased to offer you the role of ${l.designation} at ${b.siteName}.` : `Your joining letter for the role of ${l.designation} is ready.`,
        "",
        `Open your letter: ${link}`,
        l.joiningDate ? `Joining date: ${fmtDate(l.joiningDate)}` : null,
        l.validUntil ? `${w.deadline}: ${fmtDate(l.validUntil)}` : null,
      ]
        .filter((x) => x !== null)
        .join("\n") + signature(b),
  };
}

export function hrLetterResponseNotification(l: HrLetter, b: Brand): Email {
  const w = l.type === "JOINING" ? LETTER_WORDS.JOINING : LETTER_WORDS.OFFER;
  const yes = l.status === "ACCEPTED";
  const verb = yes ? w.accepted : "declined";
  const rows: [string, string][] = [
    [w.name, l.number],
    ["Role", l.designation],
    ["Email", l.candidateEmail],
    ["Phone", l.candidatePhone || "—"],
  ];
  if (l.responseNote) rows.push(["Note", l.responseNote]);
  const body = [
    p(`<strong style="color:${C.ink}">${esc(l.candidateName)}</strong> ${verb} ${w.name.toLowerCase()} ${esc(l.number)} online.`),
    detailsTable(rows),
    `<div style="height:20px"></div>`,
    p(yes && l.type !== "JOINING" ? "Next: create the joining letter from the HR tab in one click." : "The letter is updated in the HR tab."),
    button("Open HR", `${b.siteUrl}/admin?tab=hr`),
  ].join("\n");
  return {
    subject: oneLine(`${w.name} ${verb}: ${l.candidateName} (${l.designation})`),
    html: layout(b, { preheader: `${l.candidateName} ${verb} ${l.number}.`, eyebrow: `${w.name} ${verb}`, title: `${l.candidateName} ${verb} the ${w.name.toLowerCase()}`, body, footer: `HR notification from ${b.siteName}.` }),
    text: `${l.candidateName} ${verb} ${w.name.toLowerCase()} ${l.number} (${l.designation}).${l.responseNote ? `\nNote: ${l.responseNote}` : ""}\n${b.siteUrl}/admin?tab=hr`,
  };
}
