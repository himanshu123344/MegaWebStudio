import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { authConfigError, COOKIE_NAME, createSessionToken, sessionCookieOptions } from "@/lib/admin-auth";
import { clientIp, rateLimit, resetRateLimit } from "@/lib/rate-limit";
import { str } from "@/lib/json";

// Used to keep response time similar when the email does not exist.
let dummyHash: string | null = null;
const getDummyHash = () => (dummyHash ??= bcrypt.hashSync("no-such-admin-user", 12));

export async function POST(req: NextRequest) {
  const configError = authConfigError();
  if (configError) return NextResponse.json({ error: configError }, { status: 500 });

  const key = `login:${clientIp(req)}`;
  if (!(await rateLimit(key, 5, 60_000))) {
    return NextResponse.json({ error: "Too many attempts. Try again in a minute." }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const email = str(body?.email, 200).toLowerCase();
  const password = typeof body?.password === "string" ? body.password : "";
  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  const admin = await prisma.adminUser.findUnique({ where: { email } });
  const ok = await bcrypt.compare(password, admin?.password ?? getDummyHash());
  if (!admin || !ok) {
    return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });
  }

  await resetRateLimit(key);
  const res = NextResponse.json({ ok: true, admin: { email: admin.email, name: admin.name } });
  res.cookies.set(COOKIE_NAME, createSessionToken(admin.id), sessionCookieOptions);
  return res;
}
