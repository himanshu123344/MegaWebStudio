"use client";

import { useEffect } from "react";

/**
 * Eased mouse-wheel scrolling for the public site (a small, dependency-free take on what Lenis does).
 * Only runs for a fine pointer (mouse/trackpad) and never when the visitor prefers reduced motion.
 * Keyboard, scrollbar, anchor and touch scrolling are left to the browser; inner scroll areas keep native wheel scrolling.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let target = window.scrollY;
    let current = target;
    let frame = 0;
    let animating = false;

    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

    // True when an element between the pointer and <body> can itself scroll in this direction.
    const innerScrollable = (start: EventTarget | null, dy: number) => {
      let el = start instanceof Element ? start : null;
      while (el && el !== document.body && el !== document.documentElement) {
        if (el instanceof HTMLElement && el.dataset.nativeScroll !== undefined) return true;
        const style = getComputedStyle(el);
        if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight) {
          if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const step = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo({ top: current, behavior: "instant" });
      if (current !== target) {
        frame = requestAnimationFrame(step);
      } else {
        animating = false;
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      if (innerScrollable(e.target, dy)) return;
      e.preventDefault();
      if (!animating) current = target = window.scrollY;
      target = Math.max(0, Math.min(maxScroll(), target + dy));
      if (!animating) {
        animating = true;
        frame = requestAnimationFrame(step);
      }
    };

    // Any scroll we did not cause (keys, scrollbar, anchor jump) resets the eased position.
    const onScroll = () => {
      if (!animating) current = target = window.scrollY;
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      animating = false;
      current = target = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", stop);
    window.addEventListener("mousedown", stop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("mousedown", stop);
    };
  }, []);

  return null;
}
