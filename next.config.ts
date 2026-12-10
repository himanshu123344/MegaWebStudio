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

const securityHeaders = [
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
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/admin", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/proposal/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
