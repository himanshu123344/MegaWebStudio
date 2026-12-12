"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { parseConsent, readConsentRaw, subscribeConsent } from "@/lib/consent";

/** Meta (Facebook) Pixel ID. */
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1856925632181694";

type Fbq = (...args: unknown[]) => void;

/**
 * Loads the Meta Pixel only after the visitor allows marketing cookies.
 * The <noscript> image from Meta's snippet is left out on purpose: without JavaScript
 * there is no way to give consent, so it would track people who never agreed.
 * If consent is withdrawn, lib/consent reloads the page, which removes the Pixel.
 */
export default function MetaPixel() {
  const raw = useSyncExternalStore(subscribeConsent, readConsentRaw, () => "");
  const allowed = !!parseConsent(raw)?.marketing && !!META_PIXEL_ID;
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  // The script tracks the first PageView; this tracks later in-app page changes.
  useEffect(() => {
    if (!allowed) return;
    if (lastPath.current !== null && lastPath.current !== pathname) {
      (window as unknown as { fbq?: Fbq }).fbq?.("track", "PageView");
    }
    lastPath.current = pathname;
  }, [allowed, pathname]);

  if (!allowed) return null;
  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');
fbq('track','PageView');`}
    </Script>
  );
}
