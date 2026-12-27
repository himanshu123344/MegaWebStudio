"use client";

import { useEffect, useSyncExternalStore } from "react";
import { parseConsent, readConsentRaw, subscribeConsent } from "@/lib/consent";
import { resumePush, stopPush } from "@/lib/push";

/**
 * Keeps push notifications in step with cookie consent for visitors who subscribed earlier: resumes their
 * subscription while marketing cookies are allowed and ends it when they are turned off. It shows nothing.
 * The "Get updates from Meta Web Studio?" box was removed from the site on 2026-12-27, so no new visitor is asked.
 */
export default function PushSync() {
  const consent = parseConsent(useSyncExternalStore(subscribeConsent, readConsentRaw, () => ""));
  const decided = consent !== null;
  const allowed = consent?.marketing === true;

  useEffect(() => {
    if (allowed) resumePush();
    else if (decided) stopPush().catch(() => {}); // tried again on the next page load
  }, [allowed, decided]);

  return null;
}
