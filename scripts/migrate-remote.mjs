// Applies pending Prisma migrations to a hosted Turso / libSQL database.
// `prisma migrate deploy` only talks to local SQLite files, so this script runs
// the same prisma/migrations/*/migration.sql files over libSQL and records them in
// Prisma's own `_prisma_migrations` table.
//
// Usage (PowerShell):
//   $env:DATABASE_URL="libsql://<db>-<org>.turso.io"; $env:DATABASE_AUTH_TOKEN="<token>"
//   npm run db:migrate:remote
import "dotenv/config";
import { createHash, randomUUID } from "node:crypto";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@libsql/client";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

const db = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
const dir = join(process.cwd(), "prisma", "migrations");

await db.execute(`CREATE TABLE IF NOT EXISTS "_prisma_migrations" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "checksum" TEXT NOT NULL,
  "finished_at" DATETIME,
  "migration_name" TEXT NOT NULL,
  "logs" TEXT,
  "rolled_back_at" DATETIME,
  "started_at" DATETIME NOT NULL DEFAULT current_timestamp,
  "applied_steps_count" INTEGER UNSIGNED NOT NULL DEFAULT 0
)`);

const applied = new Set(
  (await db.execute(`SELECT migration_name FROM "_prisma_migrations" WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL`)).rows.map(
    (r) => String(r.migration_name)
  )
);

const migrations = readdirSync(dir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(dir, d.name, "migration.sql")))
  .map((d) => d.name)
  .sort();

let count = 0;
for (const name of migrations) {
  if (applied.has(name)) continue;
  const sql = readFileSync(join(dir, name, "migration.sql"), "utf8");
  console.log(`Applying ${name} ...`);
  await db.executeMultiple(sql);
  await db.execute({
    sql: `INSERT INTO "_prisma_migrations" (id, checksum, finished_at, migration_name, started_at, applied_steps_count)
          VALUES (?, ?, current_timestamp, ?, current_timestamp, 1)`,
    args: [randomUUID(), createHash("sha256").update(sql).digest("hex"), name],
  });
  count++;
}

console.log(count ? `✅ Applied ${count} migration(s).` : "✅ Database is already up to date.");
db.close();
