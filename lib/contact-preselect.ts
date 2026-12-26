/**
 * Pre-selecting a service on the contact form without a query string: a contact link stores the
 * chosen service in sessionStorage on click, and the form on /contact reads it once and clears it.
 * Old links with ?service= still work: the form reads the value and cleans the address bar.
 */
const KEY = "mws:contact-service";
const MAX = 150;

export function rememberService(service: string) {
  try {
    if (service) sessionStorage.setItem(KEY, service.slice(0, MAX));
    else sessionStorage.removeItem(KEY);
  } catch {
    // Storage blocked (private mode, cookies off): the form simply opens with nothing pre-selected.
  }
}

/** Reads the stored service and clears it, so it applies to one visit to the form only. */
export function takeService(): string {
  try {
    const v = sessionStorage.getItem(KEY) ?? "";
    sessionStorage.removeItem(KEY);
    return v.slice(0, MAX);
  } catch {
    return "";
  }
}

/** Splits a link such as "/contact?service=Free%20SEO%20Audit" (old admin content) into a clean href and the service. */
export function splitContactHref(href: string): { href: string; service: string } {
  const i = href.indexOf("?");
  if (i < 0) return { href, service: "" };
  const params = new URLSearchParams(href.slice(i + 1));
  const service = params.get("service") ?? params.get("plan") ?? params.get("package") ?? "";
  for (const k of ["service", "plan", "package"]) params.delete(k);
  const rest = params.toString();
  return { href: href.slice(0, i) + (rest ? `?${rest}` : ""), service };
}
