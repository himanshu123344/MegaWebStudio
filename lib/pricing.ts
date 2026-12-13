/** Plans without a fixed starting price store words ("Custom quote", "On request") instead of an amount. */
export const hasAmount = (price: string) => /\d/.test(price);

/** "from ₹30,000 ($900)", "from ₹18,000" or "custom quote", for plain-text listings. */
export function priceText(inr: string, usd: string) {
  if (!hasAmount(inr)) return inr.toLowerCase();
  return `from ${inr}${hasAmount(usd) ? ` (${usd})` : ""}`;
}

/** Plans billed every month are stored as "₹14,000/mo". */
export const isMonthly = (price: string) => price.endsWith("/mo");

/** The same price with a percentage taken off, e.g. "₹14,000/mo" at 10% is "₹12,600/mo". Words are returned unchanged. */
export function discounted(price: string, percent: number) {
  return price.replace(/\d[\d,]*(\.\d+)?/, (n, decimals?: string) => {
    const digits = decimals ? 2 : 0; // "$199.99" stays in cents, "₹14,000" in whole rupees
    const value = (Number(n.replace(/,/g, "")) * (100 - percent)) / 100;
    return value.toLocaleString(price.includes("₹") ? "en-IN" : "en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  });
}

const EXCLUDED = "✗ ";

/** Splits a plan's stored features: one starting with "✗ " is listed on the card as not included. */
export const planFeatures = (features: string[]) =>
  features.map((f) => (f.startsWith(EXCLUDED) ? { name: f.slice(EXCLUDED.length), included: false } : { name: f, included: true }));

/** Only what the plan includes, for plain-text listings. */
export const includedFeatures = (features: string[]) => planFeatures(features).filter((f) => f.included).map((f) => f.name);
