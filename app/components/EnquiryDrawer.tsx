"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, Gift, Handshake, IndianRupee, LifeBuoy, Phone, Smartphone, Star, X } from "lucide-react";
import type { Offer } from "@/lib/offer";
import { useLiveOffer } from "./useLiveOffer";
import WhatsAppIcon from "./WhatsAppIcon";
import EnquiryPopupForm from "./EnquiryPopupForm";

const OPEN_EVENT = "open-enquiry";

/** Opens the enquiry popup from anywhere on the page (for example the offer bar). */
export function openEnquiry() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

/** A published client review, as shown in the popup slider. */
export type PopupReview = { name: string; role: string; company: string; quote: string; rating: number };

/** Shown in the slider while no client reviews are published. Facts only: nothing here is a client claim. */
const PROMISES = [
  { icon: IndianRupee, title: "Price agreed before work starts", text: "You get the scope, a fixed price and a timeline in writing. No surprise bills halfway through." },
  { icon: Handshake, title: "You talk to the people who build it", text: "Your project is never passed on to another agency. You speak with our team from the first call to launch." },
  { icon: Smartphone, title: "Mobile-first and ready for Google", text: "Every page is built for phones first, loads quickly and has clean headings and structured data." },
  { icon: LifeBuoy, title: "Help after go-live", text: "Questions and small changes after launch are part of how we work, not an afterthought." },
];

const initials = (n: string) =>
  n
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/** Slides change with a cross-fade (no transforms), so the text stays sharp. Auto-advances unless paused or reduced motion is on. */
function Slider({ reviews, active }: { reviews: PopupReview[]; active: boolean }) {
  const count = reviews.length || PROMISES.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((d: number) => setI((n) => (n + d + count) % count), [count]);

  useEffect(() => {
    if (!active || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => go(1), 6000);
    return () => window.clearInterval(t);
  }, [active, paused, go]);

  const card = "col-start-1 row-start-1 rounded-2xl bg-white/[0.07] p-6 ring-1 ring-white/10 transition-opacity duration-500";
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="grid" aria-live="polite">
        {reviews.length
          ? reviews.map((r, n) => (
              <figure key={n} className={`${card} ${n === i ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={n !== i}>
                <div className="flex gap-0.5 text-amber-400" role="img" aria-label={`Rated ${r.rating} out of 5`}>
                  {Array.from({ length: 5 }, (_, k) => (
                    <Star key={k} className={`h-4 w-4 ${k < r.rating ? "fill-current" : "opacity-30"}`} aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-4 text-[15px] leading-relaxed text-white/90">“{r.quote}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold">
                    {initials(r.name)}
                  </span>
                  <span>
                    <span className="block font-bold">{r.name}</span>
                    <span className="block text-xs text-white/60">{[r.role, r.company].filter(Boolean).join(", ")}</span>
                  </span>
                </figcaption>
              </figure>
            ))
          : PROMISES.map(({ icon: Icon, title, text }, n) => (
              <div key={title} className={`${card} ${n === i ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={n !== i}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <p className="mt-4 font-display text-lg font-bold">{title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{text}</p>
              </div>
            ))}
      </div>
      <div className="mt-5 flex items-center justify-between">
        <div className="flex gap-1.5">
          {Array.from({ length: count }, (_, n) => (
            <button
              key={n}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Show slide ${n + 1}`}
              aria-current={n === i}
              className={`h-2 rounded-full transition-all ${n === i ? "w-6 bg-white" : "w-2 bg-white/35 hover:bg-white/60"}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-white/25 transition hover:bg-white/10">
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next slide" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-900 transition hover:bg-violet-100">
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}

/** "Enquiry Now" tab fixed to the right edge of every public page. It opens a two-panel enquiry popup. */
export default function EnquiryDrawer({
  offer,
  services,
  phone,
  whatsapp,
  reviews,
}: {
  offer: Offer;
  services: string[];
  phone: string;
  whatsapp: string | null;
  reviews: PopupReview[];
}) {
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
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>("form input:not([tabindex='-1'])")?.focus(), 320);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      window.clearTimeout(t);
    };
  }, [open]);

  const source = live ? `Offer: ${live.offer.name}` : "Enquiry Popup";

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
          aria-controls="enquiry-popup"
          className={`rounded-l-xl bg-gradient-to-b from-indigo-600 via-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-bold tracking-wide text-white antialiased shadow-lg shadow-violet-900/25 [writing-mode:vertical-rl] transition-[opacity,background-color] duration-300 hover:from-indigo-500 hover:to-fuchsia-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
            open ? "opacity-0" : "pointer-events-auto opacity-100"
          }`}
        >
          Enquiry Now
        </button>
      </div>

      {/* Backdrop + centred dialog. Clicking outside the card closes it. */}
      <div
        className={`fixed inset-0 z-[65] overflow-y-auto overscroll-contain bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={(e) => e.target === e.currentTarget && close()}
        data-native-scroll
        inert={!open}
      >
        <div className="flex min-h-full items-center justify-center p-3 sm:p-6" onClick={(e) => e.target === e.currentTarget && close()}>
          <div
            ref={panel}
            id="enquiry-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-popup-title"
            className={`relative grid w-full max-w-5xl overflow-hidden rounded-[1.75rem] bg-white shadow-2xl shadow-black/40 transition-[opacity,scale,translate] duration-300 ease-out lg:grid-cols-[1fr_1.1fr] ${
              open ? "scale-100 translate-y-0 opacity-100" : "scale-95 translate-y-4 opacity-0"
            }`}
          >
            <button
              type="button"
              onClick={(e) => close(e.detail === 0)}
              aria-label="Close enquiry form"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-violet-700 lg:right-5 lg:top-5"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>

            {/* Left: why us + slider (hidden on phones so the form comes first) */}
            <div className="relative hidden flex-col overflow-hidden bg-night p-10 text-white lg:flex">
              <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-violet-600/30 blur-3xl" aria-hidden />
              <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-3xl" aria-hidden />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">{reviews.length ? "Client reviews" : "How we work"}</p>
                <p className="mt-3 font-display text-[2rem] font-extrabold leading-[1.15]">Websites, apps and marketing that bring you enquiries</p>
                <p className="mt-4 text-[15px] leading-relaxed text-white/75">
                  6+ years and 40+ client websites. Tell us what you need and we will suggest the right plan, with a clear price.
                </p>
              </div>
              <div className="relative mt-8">
                <Slider reviews={reviews} active={open} />
              </div>
              <div className="relative mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-8 text-sm font-semibold">
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-2 hover:text-violet-200">
                  <Phone className="h-4 w-4 text-violet-300" aria-hidden /> {phone}
                </a>
                {whatsapp && (
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-emerald-200">
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp
                  </a>
                )}
              </div>
            </div>

            {/* Right: the form */}
            <div className="bg-gradient-to-b from-violet-50/70 to-white px-5 pb-7 pt-14 sm:px-10 sm:pb-10 lg:pt-12">
              {live && (
                <p className="mx-auto mb-3 flex w-fit items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3 py-1 text-xs font-bold text-white">
                  <Gift className="h-3.5 w-3.5" aria-hidden /> {live.offer.name}: {live.offer.title}
                </p>
              )}
              <h2 id="enquiry-popup-title" className="text-center font-display text-3xl font-extrabold leading-tight text-slate-900 sm:text-[2.1rem]">
                {live ? "Claim this offer" : "Start Your Project Discussion"}
              </h2>
              <p className="mb-6 mt-2 flex items-center justify-center gap-1.5 text-center text-sm text-slate-500">
                <BadgeCheck className="h-4 w-4 text-emerald-500" aria-hidden /> Free consultation. No obligation.
              </p>
              {mounted && <EnquiryPopupForm services={services} source={source} submitLabel={live ? "Claim My Offer" : "Get a Free Consultation"} />}
              <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-700 lg:hidden">
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-1.5">
                  <Phone className="h-4 w-4 text-violet-600" aria-hidden /> {phone}
                </a>
                {whatsapp && (
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5">
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
