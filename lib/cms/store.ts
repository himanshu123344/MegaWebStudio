import { cache } from "react";
import { prisma } from "@/lib/prisma";

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** The same shape with empty values: "" for text, [] for lists, false for switches. */
export function blank<T>(v: T): T {
  if (Array.isArray(v)) return [] as T;
  if (isObject(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)])) as T;
  if (typeof v === "boolean") return false as T;
  if (typeof v === "number") return 0 as T;
  return "" as T;
}

/**
 * Lays saved content over the default, field by field. Only fields the default knows are kept, and a saved
 * value of the wrong kind is ignored, so a page never breaks on old or damaged data.
 */
export function mergeContent<T>(def: T, saved: unknown): T {
  if (saved === undefined || saved === null) return def;
  if (Array.isArray(def)) {
    if (!Array.isArray(saved)) return def;
    // Each saved item takes the shape of the default items with empty values, so a field missing from the
    // saved item is blank (never copied from a default item).
    const shape = def[0];
    return saved.map((item) => (shape === undefined ? item : mergeContent(blank(shape), item))) as T;
  }
  if (isObject(def)) {
    if (!isObject(saved)) return def;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(def)) out[k] = mergeContent(v, saved[k]);
    return out as T;
  }
  if (def === undefined) return saved as T;
  return (typeof saved === typeof def ? saved : def) as T;
}

/** Every saved content row, read once per request. A missing table (before the database update) means no edits. */
const savedRows = cache(async (): Promise<Map<string, { data: unknown; updatedAt: Date }>> => {
  try {
    const rows = await prisma.siteContent.findMany();
    return new Map(
      rows.map((r) => {
        let data: unknown = undefined;
        try {
          data = JSON.parse(r.data);
        } catch {
          // Ignore a damaged row: the page uses its default text.
        }
        return [r.key, { data, updatedAt: r.updatedAt }];
      })
    );
  } catch {
    return new Map();
  }
});

/** The content for one key: saved edits over the default copy. */
export async function getContent<T>(key: string, defaults: T): Promise<T> {
  const row = (await savedRows()).get(key);
  return row ? mergeContent(defaults, row.data) : defaults;
}

export async function getSavedRow(key: string) {
  return (await savedRows()).get(key);
}
