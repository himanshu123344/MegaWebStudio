// Saves a full copy of the database (tables, indexes and rows) to backups/<time>.sql. Read-only for the database.
// The file holds client enquiries, so backups/ is in .gitignore: never commit or share it.
//
// Usage (PowerShell), with the same two variables as db:migrate:remote:
//   npm run db:backup:remote
import "dotenv/config";
import { mkdirSync, writeFileSync } from "node:fs";
import { createClient } from "@libsql/client";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

const db = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
const id = (name) => `"${String(name).replaceAll('"', '""')}"`;

const objects = (
  await db.execute(`SELECT type, name, sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' AND name NOT LIKE 'libsql_%'`)
).rows;
const tables = objects.filter((o) => o.type === "table");

const out = ["PRAGMA foreign_keys=OFF;", "BEGIN;"];
let total = 0;
for (const t of tables) {
  out.push(`${t.sql};`);
  const cols = (await db.execute(`PRAGMA table_info(${id(t.name)})`)).rows.map((c) => id(c.name));
  // quote() makes SQLite itself write each value as a safe literal.
  const rows = (await db.execute(`SELECT ${cols.map((c, i) => `quote(${c}) AS c${i}`).join(", ")} FROM ${id(t.name)}`)).rows;
  for (const r of rows) out.push(`INSERT INTO ${id(t.name)} (${cols.join(", ")}) VALUES (${cols.map((_, i) => r[`c${i}`]).join(", ")});`);
  total += rows.length;
}
for (const o of objects) if (o.type !== "table") out.push(`${o.sql};`);
out.push("COMMIT;");

mkdirSync("backups", { recursive: true });
const file = `backups/${new Date().toISOString().replace(/[:.]/g, "-")}.sql`;
writeFileSync(file, `${out.join("\n")}\n`);
console.log(`✅ ${url.startsWith("file:") ? "LOCAL" : "LIVE"} database saved: ${tables.length} tables, ${total} rows -> ${file}`);
db.close();
