import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { prisma } from "./prisma";

export const COOKIE_NAME = "mws_admin";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

/** ADMIN_SECRET signs the session cookie. It must be a long random string. */
function secret() {
  const s = process.env.ADMIN_SECRET || "";
  return s.length >= 32 ? s : "";
}

export function authConfigError() {
  return secret() ? null : "ADMIN_SECRET is missing or shorter than 32 characters. Set it in .env and restart the server.";
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function createSessionToken(adminId: string) {
  const payload = Buffer.from(
    JSON.stringify({ sub: adminId, exp: Date.now() + MAX_AGE_SECONDS * 1000 })
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function readSessionToken(token: string | undefined): string | null {
  if (!token || !secret()) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig || !safeEqual(sig, sign(payload))) return null;
  try {
    const { sub, exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof sub === "string" && typeof exp === "number" && exp > Date.now() ? sub : null;
  } catch {
    return null;
  }
}

/** ADMIN can do everything. HR can use only the HR tab and the HR APIs. */
export const ROLES = ["ADMIN", "HR"] as const;
export type Role = (typeof ROLES)[number];
const isRole = (v: unknown): v is Role => typeof v === "string" && (ROLES as readonly string[]).includes(v);

/**
 * The signed-in user (id, email, name, role), or null. The role is read from the database on every call,
 * so a change in the database applies at once. An unknown role counts as signed out (fail closed).
 */
export async function getAdmin(): Promise<{ id: string; email: string; name: string; role: Role } | null> {
  const jar = await cookies();
  const id = readSessionToken(jar.get(COOKIE_NAME)?.value);
  if (!id) return null;
  const user = await prisma.adminUser.findUnique({
    where: { id },
    select: { id: true, email: true, name: true, role: true },
  });
  return user && isRole(user.role) ? { ...user, role: user.role } : null;
}

/** True only for a full admin (role ADMIN). An HR login is not an admin. */
export async function isAdmin() {
  return (await getAdmin())?.role === "ADMIN";
}

/** For route handlers: 401 when nobody is signed in, 403 when the signed-in role is not one of `roles`. */
export async function requireRole(roles: readonly Role[]): Promise<NextResponse | null> {
  const user = await getAdmin();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!roles.includes(user.role)) return NextResponse.json({ error: "You do not have access to this." }, { status: 403 });
  return null;
}

/** For every non-HR admin route: only a full admin may call it. An HR login gets 403. */
export function requireAdmin(): Promise<NextResponse | null> {
  return requireRole(["ADMIN"]);
}

/** For HR routes: a full admin or an HR login. */
export function requireHr(): Promise<NextResponse | null> {
  return requireRole(["ADMIN", "HR"]);
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE_SECONDS,
};
