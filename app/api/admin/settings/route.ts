import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { getSiteSettings, hasPrice, SOCIAL_KEYS, type SocialLinks, type Stat } from "@/lib/site";
import { str } from "@/lib/json";
import { validateOffer } from "@/lib/offer";
import { revalidateSite } from "@/lib/revalidate";


export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  return NextResponse.json({ settings: await getSiteSettings() }, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const b = (await req.json().catch(() => ({}))) ?? {};

  const required = {
    siteName: str(b.siteName, 80),
    tagline: str(b.tagline, 200),
    headerCtaText: str(b.headerCtaText, 40),
    footerAbout: str(b.footerAbout, 600),
    contactEmail: str(b.contactEmail, 200),
    contactPhone: str(b.contactPhone, 40),
    whatsappNumber: str(b.whatsappNumber, 20).replace(/\D/g, ""),
  };
  const missing = Object.entries(required).find(([k, v]) => !v && k !== "whatsappNumber");
  if (missing) return NextResponse.json({ error: `"${missing[0]}" is required.` }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(required.contactEmail))
    return NextResponse.json({ error: "Contact email is not valid." }, { status: 400 });

  const socialLinks: SocialLinks = {};
  for (const k of SOCIAL_KEYS) {
    const url = str(b.socialLinks?.[k], 300);
    if (url && !/^https?:\/\//i.test(url))
      return NextResponse.json({ error: `${k} link must start with https://` }, { status: 400 });
    if (url) socialLinks[k] = url;
  }

  const homeStats: Stat[] = (Array.isArray(b.homeStats) ? b.homeStats : [])
    .map((s: unknown) => {
      const o = (s ?? {}) as Record<string, unknown>;
      return { label: str(o.label, 60), value: str(o.value, 20) };
    })
    .filter((s: Stat) => s.label && s.value)
    .slice(0, 8);

  if (homeStats.some((s) => hasPrice(`${s.label} ${s.value}`)))
    return NextResponse.json({ error: "Homepage statistics cannot show a price. Prices appear only on the pricing page." }, { status: 400 });

  const { offer, error: offerError } = validateOffer(b.offer);
  if (offerError) return NextResponse.json({ error: offerError }, { status: 400 });

  const data = {
    ...required,
    socialLinks: JSON.stringify(socialLinks),
    homeStats: JSON.stringify(homeStats),
    // An admin tab opened before offers existed sends none: keep the saved one.
    ...(b.offer ? { offer: JSON.stringify(offer) } : {}),
  };
  await prisma.siteSettings.upsert({ where: { id: "default" }, update: data, create: { id: "default", address: "", ...data } });
  revalidateSite();
  return NextResponse.json({ ok: true });
}
