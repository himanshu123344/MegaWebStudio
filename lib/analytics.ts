import { readConsent } from "./consent";

type Gtag = (command: "event", name: string, params?: Record<string, string>) => void;

/**
 * Send an event to Google Analytics 4. Browser-only.
 * Does nothing without analytics consent, or where Tag Manager is not loaded (local testing, preview links).
 * Never pass a name, phone number, email address or message text.
 */
export function trackEvent(name: string, params?: Record<string, string>) {
  if (!readConsent()?.analytics) return;
  (window as unknown as { gtag?: Gtag }).gtag?.("event", name, params);
}

/** A service name that is safe to send. It can come from the page address, so anything like an email or phone number is dropped. */
export function safeService(service: string) {
  return /@|\d{5,}/.test(service.replace(/[\s()+.-]/g, "")) ? "Other" : service.slice(0, 100);
}

/** The event for a contact link, or null for any other link. */
export function contactClickEvent(href: string) {
  if (href.startsWith("tel:")) return "phone_click";
  if (href.startsWith("mailto:")) return "email_click";
  if (href.startsWith("whatsapp:")) return "whatsapp_click";
  try {
    const url = new URL(href, window.location.origin);
    // The site's own WhatsApp buttons point to /whatsapp, which forwards to wa.me.
    const ownButton = url.origin === window.location.origin && url.pathname === "/whatsapp";
    return ownButton || /(^|\.)(wa\.me|whatsapp\.com)$/.test(url.hostname) ? "whatsapp_click" : null;
  } catch {
    return null;
  }
}
