"use client";

import { useEffect, useRef, useState } from "react";
import { Gift, Phone, X } from "lucide-react";
import ContactForm from "@/app/(site)/contact/ContactForm";
import type { Offer } from "@/lib/offer";
import { useLiveOffer } from "./useLiveOffer";
import WhatsAppIcon from "./WhatsAppIcon";

const OPEN_EVENT = "open-enquiry";

/** Opens the side enquiry form from anywhere on the page (for example the offer bar). */
export function openEnquiry() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

/** "Enquiry Now" tab fixed to the right edge of every public page. It slides an enquiry form in from the side. */
export default function EnquiryDrawer({ offer, services, phone, whatsapp }: { offer: Offer; services: string[]; phone: string; whatsapp: string | null }) {
  const live = useLiveOffer(offer);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false); // the form is only rendered after the first open
  const tab = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const show = () => {
    setMounted(true);
    setOpen(true);
  };
  // Focus goes back to the tab only for keyboard users, so a mouse close leaves no focus ring on it.
  const close = (byKeyboard = false) => {
    setOpen(false);
    if (byKeyboard) tab.current?.focus({ preventScroll: true });
  };

  // Open from other components and from old links to #enquiry.
  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash === "#enquiry") {
        show();
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    };
    fromHash();
    window.addEventListener(OPEN_EVENT, show);
    window.addEventListener("hashchange", fromHash);
    return () => {
      window.removeEventListener(OPEN_EVENT, show);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  // While open: Escape closes it, the page behind does not scroll, and focus moves into the form.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    window.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>("input:not([type=hidden]):not([tabindex='-1'])")?.focus(), 320);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      window.clearTimeout(t);
    };
  }, [open]);

  return (
    <>
      {/* Centred with flexbox, not a transform, so the vertical text stays sharp. */}
      <div className="pointer-events-none fixed inset-y-0 right-0 z-[45] flex items-center">
        <button
          ref={tab}
          type="button"
          onClick={show}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="enquiry-drawer"
          className={`rounded-l-xl bg-gradient-to-b from-indigo-600 via-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-bold tracking-wide text-white antialiased shadow-lg shadow-violet-900/25 [writing-mode:vertical-rl] transition-[opacity,background-color] duration-300 hover:from-indigo-500 hover:to-fuchsia-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
            open ? "opacity-0" : "pointer-events-auto opacity-100"
          }`}
        >
          Enquiry Now
        </button>
      </div>

      <div
        className={`fixed inset-0 z-[65] bg-slate-950/50 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => close()}
        aria-hidden
      />

      <div
        ref={panel}
        id="enquiry-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-drawer-title"
        inert={!open}
        data-native-scroll
        className={`fixed inset-y-0 right-0 z-[66] flex w-full max-w-md flex-col overflow-y-auto overscroll-contain bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="relative bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-700 px-6 pb-6 pt-7 text-white sm:px-8">
          <button
            type="button"
            onClick={(e) => close(e.detail === 0)}
            aria-label="Close enquiry form"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
          {live && (
            <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
              <Gift className="h-3.5 w-3.5" aria-hidden /> {live.offer.name}: {live.offer.title}
            </p>
          )}
          <h2 id="enquiry-drawer-title" className="pr-10 font-display text-2xl font-extrabold">
            {live ? "Claim this offer" : "Tell us about your project"}
          </h2>
          <p className="mt-1.5 text-sm text-white/85">Takes about 30 seconds. We reply within 24 hours. No obligation.</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-white/80">
              <Phone className="h-4 w-4" aria-hidden /> {phone}
            </a>
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white/80">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            )}
          </div>
        </div>
        <div className="flex-1 px-6 py-6 sm:px-8">
          {mounted && (
            <ContactForm
              services={services}
              compact
              idPrefix="drawer-"
              source={live ? `Offer: ${live.offer.name}` : "Enquiry Popup"}
              title=""
              submitLabel={live ? "Claim My Offer" : "Send Enquiry"}
            />
          )}
        </div>
      </div>
    </>
  );
}
