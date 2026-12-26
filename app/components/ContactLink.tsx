"use client";

import Link from "next/link";
import { rememberService, splitContactHref } from "@/lib/contact-preselect";

/**
 * A real <a href="/contact"> link that pre-selects a service on the contact form. The choice is kept in
 * sessionStorage on click, so the URL stays clean. A legacy href with ?service= is cleaned here too.
 */
export default function ContactLink({
  service = "",
  href = "/contact",
  children,
  ...rest
}: { service?: string; href?: string; children: React.ReactNode } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const split = splitContactHref(href);
  const chosen = service || split.service;
  return (
    <Link
      {...rest}
      href={split.href}
      onClick={(e) => {
        rememberService(chosen);
        rest.onClick?.(e);
      }}
    >
      {children}
    </Link>
  );
}
