import type { NextRequest } from "next/server";
import { prisma } from "./prisma";

export function clientIp(req: NextRequest) {
  return (
    req.headers.get("x-nf-client-connection-ip") || // Netlify's verified client IP
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "local"
  );
}

// ---------------------------------------------------------------------------
// In-memory fallback, used only if the database is unreachable.
// ---------------------------------------------------------------------------
type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

function memoryLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    if (buckets.size > 10_000) {
      for (const [k, v] of buckets) if (v.resetAt <= now) buckets.delete(k);
    }
    return true;
  }
  b.count += 1;
  return b.count <= limit;
}

/**
 * Fixed-window rate limiter stored in the database, so every serverless instance shares the same count.
 * Returns true when the request is allowed.
 */
export async function rateLimit(key: string, limit: number, windowMs: number): Promise<boolean> {
  const now = Math.floor(Date.now() / 1000);
  const expired = now - Math.ceil(windowMs / 1000);
  try {
    const rows = await prisma.$queryRaw<{ count: number | bigint }[]>`
      INSERT INTO "RateLimit" ("key", "count", "windowStart") VALUES (${key}, 1, ${now})
      ON CONFLICT ("key") DO UPDATE SET
        "count" = CASE WHEN "RateLimit"."windowStart" <= ${expired} THEN 1 ELSE "RateLimit"."count" + 1 END,
        "windowStart" = CASE WHEN "RateLimit"."windowStart" <= ${expired} THEN ${now} ELSE "RateLimit"."windowStart" END
      RETURNING "count"`;
    // Occasionally clear out counters older than a day.
    if (Math.random() < 0.02) {
      await prisma.$executeRaw`DELETE FROM "RateLimit" WHERE "windowStart" < ${now - 86_400}`;
    }
    return Number(rows[0]?.count ?? 1) <= limit;
  } catch (err) {
    console.error("[rate-limit] database unavailable, using in-memory limit:", err instanceof Error ? err.message : err);
    return memoryLimit(key, limit, windowMs);
  }
}

export async function resetRateLimit(key: string) {
  buckets.delete(key);
  await prisma.rateLimit.deleteMany({ where: { key } }).catch(() => {});
}
