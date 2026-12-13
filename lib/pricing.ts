/** Plans without a fixed starting price store words ("Custom quote", "On request") instead of an amount. */
export const hasAmount = (price: string) => /\d/.test(price);

/** "from ₹30,000 ($900)", "from ₹18,000" or "custom quote", for plain-text listings. */
export function priceText(inr: string, usd: string) {
  if (!hasAmount(inr)) return inr.toLowerCase();
  return `from ${inr}${hasAmount(usd) ? ` (${usd})` : ""}`;
}

/** Plans billed every month are stored as "₹8,000/mo". */
export const isMonthly = (price: string) => price.endsWith("/mo");

/** The same price with a percentage taken off, e.g. "₹8,000/mo" at 10% is "₹7,200/mo". Words are returned unchanged. */
export function discounted(price: string, percent: number) {
  return price.replace(/\d[\d,]*/, (n) => {
    const value = Math.round((Number(n.replace(/,/g, "")) * (100 - percent)) / 100);
    return value.toLocaleString(price.includes("₹") ? "en-IN" : "en-US");
  });
}
