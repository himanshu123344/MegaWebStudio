// Creates a login for the admin panel, for example an HR login that sees only the HR tab.
// The password comes from an environment variable, never from code or the command line history.
//
// Usage (PowerShell), local database:
//   $env:USER_EMAIL="hr@example.com"; $env:USER_NAME="Jyoti"; $env:USER_ROLE="HR"; $env:USER_PASSWORD="<a long password>"
//   npm run user:create
// For Turso, also set DATABASE_URL="libsql://..." and DATABASE_AUTH_TOKEN="<token>" first.
//
// It refuses to touch an existing email, so it can never change or lock out an existing login.
import "dotenv/config";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";
import { createClient } from "@libsql/client";

const ROLES = ["ADMIN", "HR"];
const email = (process.env.USER_EMAIL || "").trim().toLowerCase();
const name = (process.env.USER_NAME || "").trim();
const role = (process.env.USER_ROLE || "HR").trim().toUpperCase();
const password = process.env.USER_PASSWORD || "";
const url = process.env.DATABASE_URL;

const fail = (msg) => {
  console.error(msg);
  process.exit(1);
};
if (!url) fail("DATABASE_URL is not set.");
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail("Set USER_EMAIL to a valid email address.");
if (!name) fail("Set USER_NAME.");
if (!ROLES.includes(role)) fail(`USER_ROLE must be one of: ${ROLES.join(", ")}.`);
if (password.length < 12) fail("USER_PASSWORD must be at least 12 characters.");

const db = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
const target = url.startsWith("file:") ? "LOCAL database (" + url + ")" : "LIVE Turso database (" + url.replace(/^libsql:\/\//, "") + ")";
console.log("Target: " + target);
const cols = (await db.execute(`PRAGMA table_info("AdminUser")`)).rows.map((r) => String(r.name));
if (!cols.includes("role")) fail('The "role" column is missing. Run the 9h_admin_roles migration first.');
const existing = await db.execute({ sql: `SELECT 1 FROM "AdminUser" WHERE email = ?`, args: [email] });
if (existing.rows.length) fail(`A login for ${email} already exists. Nothing was changed.`);

const hash = await bcrypt.hash(password, 12);
const id = "u" + randomUUID().replace(/-/g, "").slice(0, 24);
await db.execute({
  sql: `INSERT INTO "AdminUser" (id, email, password, name, role, "createdAt") VALUES (?, ?, ?, ?, ?, ?)`,
  args: [id, email, hash, name, role, new Date().toISOString()],
});
console.log(`Created ${role} login for ${email} in the ${target}.`);
