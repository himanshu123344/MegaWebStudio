"use client";

import { useEffect } from "react";
import { contactClickEvent, trackEvent } from "@/lib/analytics";

/** One listener for every WhatsApp, phone and email link on the public site, including links added later. */
export default function ContactClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a[href]") : null;
      const event = link && contactClickEvent(link.getAttribute("href") ?? "");
      if (event) trackEvent(event);
    };
    // Capture phase, so a component that stops the click from bubbling is still counted.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
