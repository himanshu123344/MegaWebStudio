import { readConsent } from "./consent";

type Gtag = (command: "event", name: string, params?: Record<string, string>) => void;

/** Analytics runs only on the live domain, so local testing and Netlify preview links are never counted. */
export const LIVE_HOSTS = ["metawebstudio.in", "www.metawebstudio.in"];

/** True on the live site only (never on localhost or any *.netlify.app address). Browser-only. */
export function isLiveHost() {
  return typeof window !== "undefined" && LIVE_HOSTS.includes(window.location.hostname);
}

/**
 * Send an event to Google Analytics 4 (through Google Tag Manager). Browser-only.
 * Does nothing without analytics consent, or off the live domain (local testing, preview links).
 * Never pass a name, phone number, email address or message text.
 */
export function trackEvent(name: string, params?: Record<string, string>) {
  if (!isLiveHost() || !readConsent()?.analytics) return;
  (window as unknown as { gtag?: Gtag }).gtag?.("event", name, params);
}

/**
 * The one lead event, sent by every enquiry form only after the server has saved the enquiry
 * (never on form start, a validation error or a failed request).
 */
export function trackLead(formName: string, service: string) {
  trackEvent("generate_lead", { form_name: formName, service: safeService(service), page_path: window.location.pathname });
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
