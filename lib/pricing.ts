/** Plans without a fixed starting price store words ("Custom quote", "On request") instead of an amount. */
export const hasAmount = (price: string) => /\d/.test(price);

/** "from ₹30,000 ($900)", "from ₹18,000" or "custom quote", for plain-text listings. */
export function priceText(inr: string, usd: string) {
  if (!hasAmount(inr)) return inr.toLowerCase();
  return `from ${inr}${hasAmount(usd) ? ` (${usd})` : ""}`;
}
