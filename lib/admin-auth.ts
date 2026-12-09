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

/** The signed-in admin (id, email, name), or null. */
export async function getAdmin() {
  const jar = await cookies();
  const id = readSessionToken(jar.get(COOKIE_NAME)?.value);
  if (!id) return null;
  return prisma.adminUser.findUnique({
    where: { id },
    select: { id: true, email: true, name: true },
  });
}

export async function isAdmin() {
  return (await getAdmin()) !== null;
}

/** For route handlers: returns a 401 response when the caller is not an admin. */
export async function requireAdmin(): Promise<NextResponse | null> {
  return (await isAdmin()) ? null : NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE_SECONDS,
};
