/**
 * Cloudflare Turnstile (bot check on the contact form).
 * Keys come from the environment: NEXT_PUBLIC_TURNSTILE_SITE_KEY (browser) and TURNSTILE_SECRET_KEY (server).
 * Until BOTH are set the check is skipped, so the form never breaks because of a half-finished setup.
 */
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

export function turnstileEnabled() {
  return Boolean(process.env.TURNSTILE_SECRET_KEY && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
}

/** Server-side token check. Returns true when the visitor passed (or when Turnstile is not configured). */
export async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  if (!turnstileEnabled()) return true;
  if (!token || token.length > 2048) return false;
  try {
    const body = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY!, response: token });
    if (ip && ip !== "local") body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    // Cloudflare unreachable: let the enquiry through (the honeypot, timing check and rate limit still apply)
    // rather than lose a real lead.
    console.error("[turnstile] verification request failed:", err instanceof Error ? err.message : err);
    return true;
  }
}
