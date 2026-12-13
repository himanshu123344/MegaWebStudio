"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { parseConsent, readConsentRaw, subscribeConsent } from "@/lib/consent";

/** Google Tag Manager container. GA4, Meta Pixel and other tags are configured inside GTM, not here. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-WRMH4TP3";

/** Analytics runs only on the live domain, so local testing and Netlify preview links are never counted. */
const LIVE_HOSTS = ["metawebstudio.in", "www.metawebstudio.in"];

/**
 * Loads GTM only after the visitor allows analytics or marketing cookies.
 * Google Consent Mode v2 signals are set first, so tags inside GTM know exactly what was allowed:
 * GA4 needs analytics_storage, ad tags (Meta Pixel, Google Ads) need ad_storage.
 */
export default function GoogleTagManager() {
  const raw = useSyncExternalStore(subscribeConsent, readConsentRaw, () => "");
  const consent = parseConsent(raw);
  if (!GTM_ID || !consent || (!consent.analytics && !consent.marketing)) return null;
  // Safe to read here: the server render and hydration have no consent yet, so they return above.
  if (!LIVE_HOSTS.includes(window.location.hostname)) return null;

  const a = consent.analytics ? "granted" : "denied";
  const m = consent.marketing ? "granted" : "denied";
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{analytics_storage:'${a}',ad_storage:'${m}',ad_user_data:'${m}',ad_personalization:'${m}',functionality_storage:'granted',security_storage:'granted'});
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}
