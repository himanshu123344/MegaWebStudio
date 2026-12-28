import type { HrLetter as HrLetterRow } from "@prisma/client";
import { parseJson, str } from "./json";

export const LETTER_TYPES = ["OFFER", "JOINING"] as const;
export type LetterType = (typeof LETTER_TYPES)[number];
export const LETTER_STATUSES = ["DRAFT", "SENT", "ACCEPTED", "DECLINED"] as const;
export type LetterStatus = (typeof LETTER_STATUSES)[number];

/** One line of the optional monthly salary breakup, in rupees. */
export type SalaryLine = { label: string; monthly: number };

export const DEFAULT_SIGNATORY_NAME = "[naam]";
export const DEFAULT_SIGNATORY_TITLE = "[designation]";

export type HrLetter = Omit<HrLetterRow, "salaryBreakup" | "joiningDate" | "validUntil" | "sentAt" | "respondedAt" | "createdAt" | "updatedAt"> & {
  salaryBreakup: SalaryLine[];
  joiningDate: string | null;
  validUntil: string | null;
  sentAt: string | null;
  respondedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export const DEFAULT_OFFER_TERMS = [
  "This offer depends on the documents and details you have shared with us being correct.",
  "Salary is paid monthly by bank transfer, after any deductions required by law.",
  "You will keep company and client information, code and designs confidential, during and after your employment.",
  "Work you create for the company and its clients belongs to the company.",
  "Leave, holidays and other policies follow the company's HR policy, which is shared with you on joining.",
].join("\n");

export const DEFAULT_JOINING_TERMS = [
  "Please bring originals and one copy of your ID proof, address proof, educational certificates and your last employer's relieving letter (if any) on your first day.",
  "Share your bank account details for salary payment within your first week.",
  "The terms of your offer letter continue to apply, including confidentiality and ownership of work.",
  "Leave, holidays and other policies follow the company's HR policy, which is shared with you on joining.",
].join("\n");

/** Words used for each letter type, on the page, in the admin panel and in emails. */
export const LETTER_WORDS: Record<LetterType, { name: string; prefix: string; accept: string; accepted: string; deadline: string }> = {
  OFFER: { name: "Offer letter", prefix: "OL", accept: "Accept offer", accepted: "accepted", deadline: "Last date to accept" },
  JOINING: { name: "Joining letter", prefix: "JL", accept: "Confirm joining", accepted: "confirmed", deadline: "Last date to confirm" },
};

/** The candidate's link to a sent letter. */
export const letterPath = (token: string) => `/letter/${token}`;

/** True while the candidate can still accept or decline: the letter is sent and its last day has not passed. */
export const canRespond = (l: Pick<HrLetter, "status" | "validUntil">, now = Date.now()) => l.status === "SENT" && !isPastDeadline(l.validUntil, now);

/** The breakup a new offer starts with: amounts are filled in per letter. */
export const DEFAULT_BREAKUP: SalaryLine[] = [
  { label: "Basic salary", monthly: 0 },
  { label: "House rent allowance (HRA)", monthly: 0 },
  { label: "Other allowances", monthly: 0 },
];

const iso = (d: Date | null) => (d ? d.toISOString() : null);

export function toHrLetter(r: HrLetterRow): HrLetter {
  return {
    ...r,
    salaryBreakup: parseJson<SalaryLine[]>(r.salaryBreakup, []),
    joiningDate: iso(r.joiningDate),
    validUntil: iso(r.validUntil),
    sentAt: iso(r.sentAt),
    respondedAt: iso(r.respondedAt),
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  };
}

/** Number prefix per letter type and year: MWS-OL-2026- for offers, MWS-JL-2026- for joining letters. */
export const numberPrefix = (type: LetterType, year = new Date().getFullYear()) => `MWS-${type === "OFFER" ? "OL" : "JL"}-${year}-`;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const fmtDate = (isoDate: string | null) =>
  isoDate ? new Date(isoDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }) : "";

/** Sum of the monthly breakup, in rupees. */
export const breakupMonthly = (lines: SalaryLine[]) => lines.reduce((n, l) => n + (Number.isFinite(l.monthly) ? l.monthly : 0), 0);

const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
const below100 = (n: number) => (n < 20 ? ONES[n] : `${TENS[Math.floor(n / 10)]}${n % 10 ? ` ${ONES[n % 10]}` : ""}`);
const below1000 = (n: number) =>
  [n >= 100 ? `${ONES[Math.floor(n / 100)]} Hundred` : "", below100(n % 100)].filter(Boolean).join(" ");

/** Rupees in words, Indian system: 650000 -> "Six Lakh Fifty Thousand". */
export function rupeesInWords(amount: number): string {
  let n = Math.floor(Math.abs(amount));
  if (!n) return "Zero";
  const parts: string[] = [];
  const crore = Math.floor(n / 1e7);
  n %= 1e7;
  const lakh = Math.floor(n / 1e5);
  n %= 1e5;
  const thousand = Math.floor(n / 1e3);
  n %= 1e3;
  if (crore) parts.push(`${crore >= 1000 ? rupeesInWords(crore) : below1000(crore)} Crore`);
  if (lakh) parts.push(`${below100(lakh)} Lakh`);
  if (thousand) parts.push(`${below100(thousand)} Thousand`);
  if (n) parts.push(below1000(n));
  return parts.join(" ");
}

/** A letter can be accepted until the end of its last day (India time). */
export function isPastDeadline(validUntil: string | Date | null, now = Date.now()) {
  if (!validUntil) return false;
  const day = new Date(validUntil).toISOString().slice(0, 10);
  return now > Date.parse(`${day}T23:59:59.999+05:30`);
}

type ValidInput = {
  type: LetterType;
  offerId: string | null;
  candidateName: string;
  candidateEmail: string;
  candidatePhone: string;
  candidateAddress: string;
  designation: string;
  department: string;
  employmentType: string;
  workLocation: string;
  reportingTo: string;
  workHours: string;
  probation: string;
  noticePeriod: string;
  joiningDate: Date | null;
  validUntil: Date | null;
  ctcAnnual: number;
  salaryBreakup: string;
  intro: string;
  terms: string;
  signatoryName: string;
  signatoryTitle: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** "YYYY-MM-DD" (or any ISO date) to a Date; null when empty or invalid. */
function dateOrNull(v: unknown): Date | null | "invalid" {
  const s = str(v, 30);
  if (!s) return null;
  const t = Date.parse(s);
  return Number.isNaN(t) ? "invalid" : new Date(t);
}

/** Validates HR input for creating or updating a draft letter. */
export function validateLetterInput(body: unknown): { ok: true; data: ValidInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid request." };
  const b = body as Record<string, unknown>;

  const type = (LETTER_TYPES as readonly string[]).includes(b.type as string) ? (b.type as LetterType) : "OFFER";
  const candidateName = str(b.candidateName, 120);
  const candidateEmail = str(b.candidateEmail, 200).toLowerCase();
  const designation = str(b.designation, 120);
  if (candidateName.length < 2) return { ok: false, error: "Candidate name is required." };
  if (!EMAIL_RE.test(candidateEmail)) return { ok: false, error: "Enter a valid candidate email." };
  if (designation.length < 2) return { ok: false, error: "Designation is required." };

  const ctc = Math.round(Number(b.ctcAnnual));
  if (!Number.isFinite(ctc) || ctc < 0 || ctc > 1e9) return { ok: false, error: "Enter the annual CTC in rupees." };
  if (type === "OFFER" && ctc === 0) return { ok: false, error: "Annual CTC is required for an offer letter." };

  const joiningDate = dateOrNull(b.joiningDate);
  const validUntil = dateOrNull(b.validUntil);
  if (joiningDate === "invalid") return { ok: false, error: "Joining date is not a valid date." };
  if (validUntil === "invalid") return { ok: false, error: "Last date to accept is not a valid date." };
  if (type === "JOINING" && !joiningDate) return { ok: false, error: "Date of joining is required for a joining letter." };

  const rawLines = Array.isArray(b.salaryBreakup) ? b.salaryBreakup : [];
  const salaryBreakup: SalaryLine[] = rawLines
    .slice(0, 15)
    .map((l) => {
      const o = (l ?? {}) as Record<string, unknown>;
      const monthly = Math.round(Number(o.monthly));
      return { label: str(o.label, 80), monthly: Number.isFinite(monthly) && monthly > 0 ? monthly : 0 };
    })
    .filter((l) => l.label && l.monthly > 0); // the breakup is optional: empty lines are dropped

  return {
    ok: true,
    data: {
      type,
      offerId: str(b.offerId, 40) || null,
      candidateName,
      candidateEmail,
      candidatePhone: str(b.candidatePhone, 40),
      candidateAddress: str(b.candidateAddress, 400),
      designation,
      department: str(b.department, 120),
      employmentType: str(b.employmentType, 60) || "Full-time",
      workLocation: str(b.workLocation, 200),
      reportingTo: str(b.reportingTo, 120),
      workHours: str(b.workHours, 200),
      probation: str(b.probation, 200),
      noticePeriod: str(b.noticePeriod, 200),
      joiningDate,
      validUntil,
      ctcAnnual: ctc,
      salaryBreakup: JSON.stringify(salaryBreakup),
      intro: str(b.intro, 3000),
      terms: str(b.terms, 6000) || (type === "OFFER" ? DEFAULT_OFFER_TERMS : DEFAULT_JOINING_TERMS),
      signatoryName: str(b.signatoryName, 120) || DEFAULT_SIGNATORY_NAME,
      signatoryTitle: str(b.signatoryTitle, 120) || DEFAULT_SIGNATORY_TITLE,
    },
  };
}

/** Text in square brackets, such as the default "[naam]" and "[designation]", is a placeholder still to be filled in. */
export const hasPlaceholder = (s: string) => /\[[^\]]*\]/.test(s);

/** Reasons a letter cannot be sent yet. Empty when it is ready. Checked on the server before any letter leaves the draft state. */
export function sendBlockers(l: Pick<HrLetter, "status" | "signatoryName" | "signatoryTitle" | "validUntil">, now = Date.now()): string[] {
  const out: string[] = [];
  if (l.status !== "DRAFT") out.push("This letter has already been sent.");
  if (!l.signatoryName.trim() || hasPlaceholder(l.signatoryName)) out.push("Fill in the signatory's name (replace [naam]).");
  if (!l.signatoryTitle.trim() || hasPlaceholder(l.signatoryTitle)) out.push("Fill in the signatory's designation (replace [designation]).");
  if (isPastDeadline(l.validUntil, now)) out.push("The last date to accept has passed. Set a new date first.");
  return out;
}

/** The fields of a new joining letter, copied from an accepted offer. HR can edit the draft before sending. */
export function joiningFromOffer(o: HrLetter) {
  return {
    type: "JOINING",
    offerId: o.id,
    candidateName: o.candidateName,
    candidateEmail: o.candidateEmail,
    candidatePhone: o.candidatePhone,
    candidateAddress: o.candidateAddress,
    designation: o.designation,
    department: o.department,
    employmentType: o.employmentType,
    workLocation: o.workLocation,
    reportingTo: o.reportingTo,
    workHours: o.workHours,
    probation: o.probation,
    noticePeriod: o.noticePeriod,
    joiningDate: o.joiningDate,
    validUntil: null,
    ctcAnnual: o.ctcAnnual,
    salaryBreakup: o.salaryBreakup,
    intro: "",
    terms: DEFAULT_JOINING_TERMS,
    signatoryName: o.signatoryName,
    signatoryTitle: o.signatoryTitle,
  };
}

/** Values every new letter starts with, saved once in HR defaults. Letters already written keep their own values. */
export type HrDefaultsData = {
  signatoryName: string;
  signatoryTitle: string;
  workLocation: string;
  employmentType: string;
  probation: string;
  offerValidDays: number;
  extraTerms: string;
};

export const EMPLOYMENT_TYPES = ["Full-time", "Part-time", "Internship", "Contract"];

export const EMPTY_HR_DEFAULTS: HrDefaultsData = {
  signatoryName: "",
  signatoryTitle: "",
  workLocation: "",
  employmentType: "Full-time",
  probation: "",
  offerValidDays: 7,
  extraTerms: "",
};

export function toHrDefaults(r: Partial<HrDefaultsData> | null | undefined): HrDefaultsData {
  return { ...EMPTY_HR_DEFAULTS, ...(r ? Object.fromEntries(Object.entries(r).filter(([k]) => k in EMPTY_HR_DEFAULTS)) : {}) } as HrDefaultsData;
}

/** Validates HR input for the defaults. */
export function validateHrDefaults(body: unknown): { ok: true; data: HrDefaultsData } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid request." };
  const b = body as Record<string, unknown>;
  const days = Math.round(Number(b.offerValidDays));
  if (!Number.isFinite(days) || days < 1 || days > 90) return { ok: false, error: "Days to accept an offer must be between 1 and 90." };
  const employmentType = str(b.employmentType, 60);
  return {
    ok: true,
    data: {
      signatoryName: str(b.signatoryName, 120),
      signatoryTitle: str(b.signatoryTitle, 120),
      workLocation: str(b.workLocation, 200),
      employmentType: EMPLOYMENT_TYPES.includes(employmentType) ? employmentType : "Full-time",
      probation: str(b.probation, 200),
      offerValidDays: days,
      extraTerms: str(b.extraTerms, 4000),
    },
  };
}

/** The standard terms for a letter type, with the saved extra terms after them. */
export const termsWithExtra = (type: LetterType, extra: string) =>
  [type === "OFFER" ? DEFAULT_OFFER_TERMS : DEFAULT_JOINING_TERMS, extra.trim()].filter(Boolean).join("\n");
