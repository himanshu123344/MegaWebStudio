import type { Proposal as ProposalRow } from "@prisma/client";
import { parseJson, str } from "./json";

export const PROPOSAL_STATUSES = ["DRAFT", "SENT", "ACCEPTED", "DECLINED"] as const;
export type ProposalStatus = (typeof PROPOSAL_STATUSES)[number];

export type ProposalItem = { title: string; desc: string; price: number };

export type Proposal = Omit<ProposalRow, "items" | "validUntil" | "sentAt" | "followUpAt" | "welcomeAt" | "acceptedAt" | "createdAt" | "updatedAt"> & {
  items: ProposalItem[];
  validUntil: string | null;
  sentAt: string | null;
  followUpAt: string | null;
  welcomeAt: string | null;
  acceptedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export const DEFAULT_TERMS = [
  "Payment: 50% advance to start, 25% on design approval, 25% before launch and handover.",
  "Two rounds of design revisions and one round on the built site are included.",
  "Prices exclude third-party costs such as domain, hosting, paid plugins and ad budgets unless listed above.",
  "Ownership of code, designs and content passes to you on final payment.",
  "Either side may end the project with 7 days' written notice; completed work is billed.",
].join("\n");

const iso = (d: Date | null) => (d ? d.toISOString() : null);

export function toProposal(r: ProposalRow): Proposal {
  return {
    ...r,
    items: parseJson<ProposalItem[]>(r.items, []),
    validUntil: iso(r.validUntil),
    sentAt: iso(r.sentAt),
    followUpAt: iso(r.followUpAt),
    welcomeAt: iso(r.welcomeAt),
    acceptedAt: iso(r.acceptedAt),
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  };
}

export function proposalTotals(p: Pick<Proposal, "items" | "gstPercent">) {
  const subtotal = p.items.reduce((n, i) => n + (Number.isFinite(i.price) ? i.price : 0), 0);
  const gst = Math.round((subtotal * p.gstPercent) / 100);
  return { subtotal, gst, total: subtotal + gst };
}

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const fmtDate = (isoDate: string | null) =>
  isoDate ? new Date(isoDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "";

export const proposalPath = (token: string) => `/proposal/${token}`;

type ValidInput = {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  company: string;
  title: string;
  intro: string;
  items: string;
  gstPercent: number;
  timeline: string;
  terms: string;
  validUntil: Date | null;
  inquiryId: string | null;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Validates admin input for creating or updating a proposal. */
export function validateProposalInput(body: unknown): { ok: true; data: ValidInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid request." };
  const b = body as Record<string, unknown>;

  const clientName = str(b.clientName, 120);
  const clientEmail = str(b.clientEmail, 200).toLowerCase();
  const title = str(b.title, 200);
  if (clientName.length < 2) return { ok: false, error: "Client name is required." };
  if (!EMAIL_RE.test(clientEmail)) return { ok: false, error: "Enter a valid client email." };
  if (title.length < 3) return { ok: false, error: "Proposal title is required." };

  const rawItems = Array.isArray(b.items) ? b.items : [];
  const items: ProposalItem[] = rawItems
    .slice(0, 30)
    .map((i) => {
      const o = (i ?? {}) as Record<string, unknown>;
      const price = Math.round(Number(o.price));
      return { title: str(o.title, 200), desc: str(o.desc, 1000), price: Number.isFinite(price) && price >= 0 ? price : 0 };
    })
    .filter((i) => i.title);
  if (!items.length) return { ok: false, error: "Add at least one line item." };

  const gst = Number(b.gstPercent);
  const gstPercent = Number.isInteger(gst) && gst >= 0 && gst <= 28 ? gst : 18;

  const vu = str(b.validUntil, 30);
  const validUntil = vu && !Number.isNaN(Date.parse(vu)) ? new Date(vu) : null;

  return {
    ok: true,
    data: {
      clientName,
      clientEmail,
      clientPhone: str(b.clientPhone, 40),
      company: str(b.company, 150),
      title,
      intro: str(b.intro, 3000),
      items: JSON.stringify(items),
      gstPercent,
      timeline: str(b.timeline, 300),
      terms: str(b.terms, 5000) || DEFAULT_TERMS,
      validUntil,
      inquiryId: str(b.inquiryId, 40) || null,
    },
  };
}
