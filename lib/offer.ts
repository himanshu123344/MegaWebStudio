import { parseJson, str } from "./json";

/** A festival or limited-time offer, edited in Admin > Settings. Dates are YYYY-MM-DD in Indian time, both inclusive. */
export type Offer = {
  enabled: boolean;
  name: string; // short label, e.g. the festival name
  title: string;
  details: string;
  startDate: string;
  endDate: string;
};

export const EMPTY_OFFER: Offer = { enabled: false, name: "", title: "", details: "", startDate: "", endDate: "" };

const DAY = 86_400_000;

function isDate(v: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

export function parseOffer(raw: string | null | undefined): Offer {
  return { ...EMPTY_OFFER, ...parseJson<Partial<Offer>>(raw, {}) };
}

/** Clean an offer sent by the admin panel. Returns an error message when a live offer is incomplete. */
export function validateOffer(input: unknown): { offer: Offer; error?: string } {
  const o = (input ?? {}) as Record<string, unknown>;
  const offer: Offer = {
    enabled: o.enabled === true,
    name: str(o.name, 40),
    title: str(o.title, 120),
    details: str(o.details, 400),
    startDate: str(o.startDate, 10),
    endDate: str(o.endDate, 10),
  };
  if (offer.startDate && !isDate(offer.startDate)) return { offer, error: "Offer start date is not valid." };
  if (offer.endDate && !isDate(offer.endDate)) return { offer, error: "Offer end date is not valid." };
  if (offer.enabled) {
    if (!offer.name || !offer.title) return { offer, error: "Add a festival name and an offer headline, or switch the offer off." };
    if (!offer.startDate || !offer.endDate) return { offer, error: "Add a start date and an end date for the offer." };
    if (offer.endDate < offer.startDate) return { offer, error: "The offer end date must be on or after the start date." };
  }
  return { offer };
}

/** Today's date in India as YYYY-MM-DD, whatever the visitor's time zone is. */
export function todayInIndia(now = Date.now()) {
  return new Date(now + 5.5 * 3_600_000).toISOString().slice(0, 10);
}

export function isOfferLive(o: Offer, today: string) {
  return !!today && o.enabled && o.startDate <= today && today <= o.endDate;
}

/** "Ends today", "Ends tomorrow" or "Ends 14 November". */
export function offerEndsText(o: Offer, today: string) {
  const days = Math.round((Date.parse(o.endDate) - Date.parse(today)) / DAY);
  if (days <= 0) return "Ends today";
  if (days === 1) return "Ends tomorrow";
  return `Ends ${new Date(`${o.endDate}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", timeZone: "UTC" })}`;
}
