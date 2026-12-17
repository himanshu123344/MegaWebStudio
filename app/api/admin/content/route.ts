import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { findDoc, listDocs } from "@/lib/cms/registry";
import { mergeContent } from "@/lib/cms/store";
import { hasPrice } from "@/lib/site";
import { revalidateSite } from "@/lib/revalidate";
import type { DocDetail } from "@/lib/cms/types";

const noStore = { headers: { "Cache-Control": "no-store" } };
const MAX_BYTES = 400_000;

/** Saved rows by key. Fails soft before the database update, so the list still opens. */
async function savedMap() {
  try {
    const rows = await prisma.siteContent.findMany({ select: { key: true, data: true, updatedAt: true } });
    return { ready: true, rows: new Map(rows.map((r) => [r.key, r])) };
  } catch {
    return { ready: false, rows: new Map<string, { key: string; data: string; updatedAt: Date }>() };
  }
}

const NOT_READY =
  "The database is not ready for page editing yet. The new content table has to be added once; until then the site shows its default text.";

/** Without ?key: every editable page. With ?key: one page's fields and current content. */
export async function GET(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const key = req.nextUrl.searchParams.get("key");
  const { ready, rows } = await savedMap();

  if (!key) {
    const docs = await listDocs();
    return NextResponse.json(
      {
        ready,
        docs: docs.map(({ key, title, group, path, help }) => ({
          key,
          title,
          group,
          path,
          help,
          custom: rows.has(key),
          updatedAt: rows.get(key)?.updatedAt.toISOString(),
        })),
      },
      noStore
    );
  }

  const doc = await findDoc(key);
  if (!doc) return NextResponse.json({ error: "Unknown page." }, { status: 404 });
  const row = rows.get(key);
  let saved: unknown;
  try {
    saved = row ? JSON.parse(row.data) : undefined;
  } catch {
    saved = undefined;
  }
  const detail: DocDetail = {
    key: doc.key,
    title: doc.title,
    group: doc.group,
    path: doc.path,
    help: doc.help,
    fields: doc.fields,
    defaults: doc.defaults,
    value: mergeContent(doc.defaults, saved),
    custom: Boolean(row),
    updatedAt: row?.updatedAt.toISOString(),
  };
  return NextResponse.json({ ready, doc: detail }, noStore);
}

/** First text in the content that names an amount of money. */
function findPrice(v: unknown): string | null {
  if (typeof v === "string") return hasPrice(v) ? v : null;
  if (Array.isArray(v)) {
    for (const x of v) {
      const hit = findPrice(x);
      if (hit) return hit;
    }
    return null;
  }
  if (v && typeof v === "object") return findPrice(Object.values(v));
  return null;
}

/** Trim every text, so stray spaces never reach the page. */
function tidy(v: unknown): unknown {
  if (typeof v === "string") return v.replace(/\r\n/g, "\n").trim();
  if (Array.isArray(v)) return v.map(tidy);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tidy(x)]));
  return v;
}

export async function PUT(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const b = (await req.json().catch(() => ({}))) ?? {};
  const doc = typeof b.key === "string" ? await findDoc(b.key) : null;
  if (!doc) return NextResponse.json({ error: "Unknown page." }, { status: 400 });

  // Keep only the fields this page has, with the right kind of value.
  const value = tidy(mergeContent(doc.defaults, b.value));
  const data = JSON.stringify(value);
  if (data.length > MAX_BYTES) return NextResponse.json({ error: "This page has too much text to save at once." }, { status: 400 });

  if (doc.key !== "pricing") {
    const price = findPrice(value);
    if (price)
      return NextResponse.json(
        { error: `Prices are shown only on the pricing page. Remove the amount from: "${price.slice(0, 80)}${price.length > 80 ? "…" : ""}"` },
        { status: 400 }
      );
  }

  try {
    await prisma.siteContent.upsert({ where: { key: doc.key }, update: { data }, create: { key: doc.key, data } });
  } catch {
    return NextResponse.json({ error: NOT_READY }, { status: 503 });
  }
  revalidateSite();
  return NextResponse.json({ ok: true });
}

/** Back to the original text for one page. */
export async function DELETE(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const key = req.nextUrl.searchParams.get("key") ?? "";
  try {
    await prisma.siteContent.deleteMany({ where: { key } });
  } catch {
    return NextResponse.json({ error: NOT_READY }, { status: 503 });
  }
  revalidateSite();
  return NextResponse.json({ ok: true });
}
