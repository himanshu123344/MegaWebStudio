import { getPricingContent } from "@/lib/cms/docs/pages";

/**
 * Page text can name a plan price as {price:Plan name}, e.g. {price:Starter}. The amount is filled in from the
 * pricing page (Admin → Content → Pricing), so it always matches /pricing and is never typed twice.
 * Stored text holds only the token, so the CMS rule "prices only on the pricing page" still applies to typed amounts.
 */
const TOKEN = /\{price:([^}]+)\}/g;

/** Plan name → price shown on /pricing (e.g. "Starter" → "₹8,000"). */
export async function planPrices(): Promise<Record<string, string>> {
  const c = await getPricingContent();
  return Object.fromEntries(c.groups.flatMap((g) => g.plans.map((p) => [p.tier.trim(), p.inr.trim()])));
}

/** Replaces every {price:…} token in all strings of a value. An unknown plan becomes a link to the pricing page. */
export function fillPrices<T>(value: T, prices: Record<string, string>): T {
  if (typeof value === "string")
    return value.replace(TOKEN, (_, tier: string) => prices[tier.trim()] || "[see pricing](/pricing)") as T;
  if (Array.isArray(value)) return value.map((v) => fillPrices(v, prices)) as T;
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fillPrices(v, prices)])) as T;
  return value;
}
