import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/admin-auth";

export async function GET() {
  const admin = await getAdmin();
  return NextResponse.json(
    { authenticated: !!admin, admin },
    { headers: { "Cache-Control": "no-store" } }
  );
}
