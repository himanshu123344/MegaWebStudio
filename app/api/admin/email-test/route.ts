import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { testEmailSetup } from "@/lib/mailer";

const noStore = { headers: { "Cache-Control": "no-store" } };

/**
 * Admin only. Checks the email setup on the live server: which env variables are set (names only, never values),
 * common setting mistakes, the SMTP login, and with { send: true } a test email to NOTIFY_EMAIL.
 */
export async function POST(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await req.json().catch(() => ({}));
  const result = await testEmailSetup(Boolean(body?.send));
  return NextResponse.json(result, noStore);
}
