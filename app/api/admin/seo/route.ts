import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { getSeoPages } from "@/lib/seo-pages";
import { str } from "@/lib/json";
import { revalidateSite } from "@/lib/revalidate";

const noStore = { headers: { "Cache-Control": "no-store" } };

/** All public pages plus the custom SEO text saved for any of them. */
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const [pages, overrides] = await Promise.all([
    getSeoPages(),
    prisma.pageSeo.findMany({ select: { pageKey: true, seoTitle: true, seoDesc: true, updatedAt: true } }),
  ]);
  return NextResponse.json(
    {
      pages,
      overrides: overrides.map((o) => ({ ...o, updatedAt: o.updatedAt.toISOString() })),
    },
    noStore
  );
}

async function knownPath(path: string) {
  return (await getSeoPages()).some((p) => p.path === path);
}

/** Save a custom title and description for one page. */
export async function PUT(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const b = (await req.json().catch(() => ({}))) ?? {};
  const path = str(b.path, 300);
  const seoTitle = str(b.seoTitle, 120).replace(/\s+/g, " ");
  const seoDesc = str(b.seoDesc, 320).replace(/\s+/g, " ");

  if (!(await knownPath(path))) return NextResponse.json({ error: "Unknown page." }, { status: 400 });
  if (!seoTitle) return NextResponse.json({ error: "Enter a title." }, { status: 400 });
  if (!seoDesc) return NextResponse.json({ error: "Enter a description." }, { status: 400 });

  await prisma.pageSeo.upsert({
    where: { pageKey: path },
    update: { seoTitle, seoDesc },
    create: { pageKey: path, seoTitle, seoDesc },
  });
  revalidateSite();
  return NextResponse.json({ ok: true });
}

/** Remove the custom text so the page goes back to its default title and description. */
export async function DELETE(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const path = str(req.nextUrl.searchParams.get("path"), 300);
  if (!path) return NextResponse.json({ error: "Unknown page." }, { status: 400 });
  await prisma.pageSeo.deleteMany({ where: { pageKey: path } });
  revalidateSite();
  return NextResponse.json({ ok: true });
}
