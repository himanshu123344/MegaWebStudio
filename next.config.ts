import type { NextConfig } from "next";

// Fail fast on hosted builds with settings that would silently break the live site.
if (process.env.NETLIFY === "true" || process.env.VERCEL === "1") {
  const problems: string[] = [];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  if (!/^https:\/\//.test(siteUrl)) problems.push("NEXT_PUBLIC_SITE_URL must be your live https:// domain.");
  if (!process.env.DATABASE_URL?.startsWith("libsql://")) problems.push("DATABASE_URL must be a hosted libsql:// (Turso) URL — local SQLite files are wiped on each deploy.");
  if (!process.env.DATABASE_AUTH_TOKEN) problems.push("DATABASE_AUTH_TOKEN is missing.");
  if ((process.env.ADMIN_SECRET ?? "").length < 32) problems.push("ADMIN_SECRET must be at least 32 characters.");
  if (problems.length) throw new Error(`Deployment configuration error:\n- ${problems.join("\n- ")}`);
}

// Content Security Policy. Inline scripts stay allowed because Next.js and the GTM snippet use them; nonces would
// force every page to render on each request (no static caching). Third parties: Google Tag Manager / Analytics,
// Meta Pixel (only after consent), Cloudflare Turnstile and OneSignal push (only after the visitor subscribes).
/** Slugs of the removed concept project pages, redirected to /portfolio. */
const CONCEPT_PROJECT_SLUGS = [
  "fintech-expense-dashboard",
  "luxecart-fashion-store",
  "medcore-diagnostics-portal",
  "swiftride-mobility-app",
  "veloce-ev-brand-identity",
  "scalepulse-b2b-growth-engine",
  "brightsmile-dental-clinic-website",
  "greenaxis-real-estate-microsite",
  "spice-trail-restaurant-ordering",
  "scholarpath-coaching-institute",
  "ledgerwise-ca-firm-website",
  "fitforge-gym-app",
];

const isDev = process.env.NODE_ENV !== "production";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net https://challenges.cloudflare.com https://cdn.onesignal.com https://api.onesignal.com https://onesignal.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com https://www.facebook.com https://connect.facebook.net https://challenges.cloudflare.com https://api.onesignal.com https://onesignal.com",
  "frame-src https://challenges.cloudflare.com https://www.googletagmanager.com https://www.facebook.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: false,
  partialPrefetching: false,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // libSQL ships native bindings for local files; keep it out of the server bundle.
  serverExternalPackages: ["@libsql/client", "libsql", "@prisma/adapter-libsql"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // This service page duplicated its own category page. Merged into the category page.
      { source: "/services/website-designing/website-designing", destination: "/services/website-designing", statusCode: 301 },
      // Concept project pages were removed from the site (2026-12-26). Their old URLs go to the portfolio.
      ...CONCEPT_PROJECT_SLUGS.map((slug) => ({ source: `/portfolio/${slug}`, destination: "/portfolio", statusCode: 301 as const })),
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/admin", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/proposal/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/letter/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
