import { parseJson, str } from "./json";

/** A festival or limited-time offer, edited in Admin > Settings. Dates are YYYY-MM-DD in Indian time, both inclusive. */
export type Offer = {
  enabled: boolean;
  name: string; // short label, e.g. the festival name
  title: string;
  details: string;
  startDate: string; // first day the banner shows
  endDate: string;
  /** First day the offer can be used, when the banner starts earlier. Empty = same as startDate. */
  validFrom: string;
  /** Percent taken off every plan on the pricing page while the offer is valid. 0 = prices stay as they are. */
  discountPercent: number;
};

export const EMPTY_OFFER: Offer = { enabled: false, name: "", title: "", details: "", startDate: "", endDate: "", validFrom: "", discountPercent: 0 };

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
    validFrom: str(o.validFrom, 10),
    discountPercent: Number(o.discountPercent) || 0,
  };
  if (offer.startDate && !isDate(offer.startDate)) return { offer, error: "Offer start date is not valid." };
  if (offer.endDate && !isDate(offer.endDate)) return { offer, error: "Offer end date is not valid." };
  if (offer.validFrom && !isDate(offer.validFrom)) return { offer, error: "Offer valid-from date is not valid." };
  if (!Number.isInteger(offer.discountPercent) || offer.discountPercent < 0 || offer.discountPercent > 90)
    return { offer, error: "Offer discount must be a whole number from 0 to 90." };
  if (offer.enabled) {
    if (!offer.name || !offer.title) return { offer, error: "Add a festival name and an offer headline, or switch the offer off." };
    if (!offer.startDate || !offer.endDate) return { offer, error: "Add a start date and an end date for the offer." };
    if (offer.endDate < offer.startDate) return { offer, error: "The offer end date must be on or after the start date." };
    if (offer.validFrom && offer.validFrom > offer.endDate) return { offer, error: "The valid-from date must be on or before the end date." };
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

const dayMonth = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", timeZone: "UTC" });

/** The offer dates, e.g. "15–31 December" or "28 December – 5 January". On the last two days: "Ends tomorrow", "Ends today". */
export function offerDatesText(o: Offer, today: string) {
  const days = Math.round((Date.parse(o.endDate) - Date.parse(today)) / DAY);
  if (days <= 0) return "Ends today";
  if (days === 1) return "Ends tomorrow";
  const from = o.validFrom || o.startDate;
  if (from === o.endDate) return dayMonth(o.endDate);
  return from.slice(0, 7) === o.endDate.slice(0, 7) ? `${Number(from.slice(8))}–${dayMonth(o.endDate)}` : `${dayMonth(from)} – ${dayMonth(o.endDate)}`;
}
