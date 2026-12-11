/**
 * Cookie consent state, shared by the banner, the footer "Cookie Settings" link and the tag loader.
 * Stored in localStorage and mirrored to a first-party cookie (so the choice survives either being cleared).
 * Browser-only: every function here touches window/document.
 */
export type Consent = {
  necessary: true;
  analytics: boolean; // Google Analytics (via Google Tag Manager)
  marketing: boolean; // ad and remarketing tags such as Meta Pixel (via Google Tag Manager)
  version: 1;
  savedAt: string;
};

export const CONSENT_KEY = "mws_consent";
const CHANGE_EVENT = "mws:consent-change";
const OPEN_EVENT = "mws:open-cookie-settings";
const MAX_AGE = 60 * 60 * 24 * 180; // ask again after 6 months

function parse(raw: string | null): Consent | null {
  if (!raw) return null;
  try {
    const c = JSON.parse(raw) as Partial<Consent>;
    if (c.version !== 1 || typeof c.analytics !== "boolean" || typeof c.marketing !== "boolean") return null;
    return { necessary: true, analytics: c.analytics, marketing: c.marketing, version: 1, savedAt: String(c.savedAt ?? "") };
  } catch {
    return null;
  }
}

function readCookie(): string | null {
  const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_KEY}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : null;
}

/** Raw stored value (a stable string, so it can be used as a useSyncExternalStore snapshot). */
export function readConsentRaw(): string {
  try {
    return localStorage.getItem(CONSENT_KEY) ?? readCookie() ?? "";
  } catch {
    return readCookie() ?? "";
  }
}

export function readConsent(): Consent | null {
  return parse(readConsentRaw() || null);
}

export function parseConsent(raw: string): Consent | null {
  return parse(raw || null);
}

export function saveConsent(choice: { analytics: boolean; marketing: boolean }) {
  const previous = readConsent();
  const value: Consent = { necessary: true, ...choice, version: 1, savedAt: new Date().toISOString() };
  const raw = JSON.stringify(value);
  try {
    localStorage.setItem(CONSENT_KEY, raw);
  } catch {
    /* private mode: the cookie below still works */
  }
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_KEY}=${encodeURIComponent(raw)}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event(CHANGE_EVENT));

  // If Tag Manager is already running (consent was widened), tell it about the new choice right away.
  const w = window as unknown as { dataLayer?: unknown[] };
  if (w.dataLayer) {
    const a = choice.analytics ? "granted" : "denied";
    const m = choice.marketing ? "granted" : "denied";
    // Consent Mode expects the gtag() `arguments` object, not a plain array.
    const gtag = function () {
      w.dataLayer!.push(arguments); // eslint-disable-line prefer-rest-params
    } as (...args: unknown[]) => void;
    gtag("consent", "update", { analytics_storage: a, ad_storage: m, ad_user_data: m, ad_personalization: m });
  }

  // Scripts that already loaded cannot be unloaded; reload so a withdrawn consent takes effect immediately.
  const withdrawn = previous && ((previous.analytics && !choice.analytics) || (previous.marketing && !choice.marketing));
  if (withdrawn) location.reload();
}

export function subscribeConsent(onChange: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === CONSENT_KEY) onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookieSettings(handler: () => void) {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}
