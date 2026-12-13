/**
 * Seeds the database.
 *
 *   npm run db:seed              creates missing rows; refreshes services and pricing.
 *   npm run db:seed:overwrite    also overwrites site name/tagline/footer/email, portfolio projects
 *                                and blog posts with the content in prisma/content.ts
 *                                (this replaces any edits made to those in the admin panel).
 */
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import bcrypt from "bcryptjs";
import { CATEGORY_CONTENT, CATEGORY_PROCESS, SERVICE_CONTENT } from "../lib/content/services";
import { BLOG_POSTS, CONCEPT_PROJECTS, PRICING_PLANS, PROJECTS, RETIRED_PROJECT_SLUGS, SITE_SETTINGS } from "./content";
import { DEFAULT_AUTHOR } from "../lib/owner";

const OVERWRITE = process.argv.includes("--overwrite");

const adapter = new PrismaLibSql({
  url: process.env.DATABASE_URL || "file:./dev.db",
  authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
});
const prisma = new PrismaClient({ adapter });

/** Category structure; the page copy lives in lib/content/services.ts. */
/** Services that were removed. "website-designing" duplicated its category page and now redirects to it. */
const RETIRED_SERVICE_SLUGS = ["website-designing"];

const CATEGORIES: { slug: string; icon: string; order: number; services: { slug: string; technologies: string[] }[] }[] = [
  {
    slug: "website-designing",
    icon: "Layout",
    order: 1,
    services: [
      { slug: "ecommerce-website-designing", technologies: ["Figma", "Shopify", "WooCommerce", "UX Prototyping"] },
      { slug: "website-redesigning", technologies: ["UX Audit", "Figma", "Core Web Vitals", "Search Console"] },
      { slug: "mobile-responsive-designing", technologies: ["CSS Grid", "Flexbox", "Tailwind CSS", "Real-Device Testing"] },
    ],
  },
  {
    slug: "website-development",
    icon: "Code2",
    order: 2,
    services: [
      { slug: "wordpress-website-development", technologies: ["WordPress", "Elementor", "Custom Themes", "WooCommerce", "PHP"] },
      { slug: "php-website-development", technologies: ["PHP 8", "Laravel", "MySQL", "REST APIs"] },
      { slug: "ecommerce-website-development", technologies: ["WooCommerce", "Shopify", "Razorpay", "PayU", "Stripe"] },
      { slug: "crm-software-development", technologies: ["Laravel", "React", "Next.js", "MySQL", "PostgreSQL"] },
    ],
  },
  {
    slug: "graphics-designing",
    icon: "Palette",
    order: 3,
    services: [
      { slug: "logo-designing", technologies: ["Adobe Illustrator", "Vector Graphics", "Brand Guidelines"] },
      { slug: "pdf-brochure-design", technologies: ["Adobe InDesign", "Illustrator", "Figma"] },
      { slug: "social-media-post-design", technologies: ["Adobe Photoshop", "Illustrator", "Figma", "Canva"] },
    ],
  },
  {
    slug: "mobile-app-development",
    icon: "Smartphone",
    order: 4,
    services: [
      { slug: "android-app-development", technologies: ["Kotlin", "Flutter", "React Native", "Firebase"] },
      { slug: "ios-app-development", technologies: ["Swift", "SwiftUI", "Flutter", "React Native", "TestFlight"] },
    ],
  },
  {
    slug: "digital-marketing",
    icon: "TrendingUp",
    order: 5,
    services: [
      { slug: "search-engine-optimization", technologies: ["Google Search Console", "GA4", "Schema.org", "Google Business Profile"] },
      { slug: "ai-seo-geo-optimization", technologies: ["Structured Data", "Entity SEO", "ChatGPT", "Perplexity", "Gemini"] },
      { slug: "google-adwords-ppc", technologies: ["Google Ads", "Google Tag Manager", "GA4"] },
      { slug: "social-media-marketing", technologies: ["Instagram", "Facebook", "LinkedIn", "YouTube", "Meta Business Suite"] },
      { slug: "meta-ads-lead-generation", technologies: ["Meta Ads Manager", "Meta Pixel", "Conversions API", "Lead Forms"] },
    ],
  },
];

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword || adminPassword.length < 8) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (min 8 characters) in .env before seeding.");
  }
  // Re-running the seed resets the admin password to ADMIN_PASSWORD,
  // which doubles as a password-recovery path.
  const hashedPassword = await bcrypt.hash(adminPassword, 12);
  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { password: hashedPassword },
    create: { email: adminEmail, password: hashedPassword, name: "Meta Web Studio Admin" },
  });

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: OVERWRITE ? SITE_SETTINGS : {},
    create: {
      id: "default",
      ...SITE_SETTINGS,
      headerCtaText: "Get a Free Quote",
      contactPhone: "+91 95402-26920",
      whatsappNumber: "919540226920",
      address: "", // not used: the site shows no address
      socialLinks: JSON.stringify({}),
      homeStats: JSON.stringify([
        { label: "Industries Served", value: "8" },
        { label: "Reply Time", value: "24h" },
        { label: "Direct Contact, No Middleman", value: "1:1" },
        { label: "Websites From", value: "₹8,000" },
      ]),
    },
  });

  // Services and categories have no editor in the admin panel, so the seed owns them.
  // Retired services (now redirected elsewhere) are removed first.
  await prisma.service.deleteMany({ where: { slug: { in: RETIRED_SERVICE_SLUGS } } });
  for (const cat of CATEGORIES) {
    const c = CATEGORY_CONTENT[cat.slug];
    if (!c) throw new Error(`Missing content for category "${cat.slug}" in lib/content/services.ts`);
    const catData = { title: c.title, shortDesc: c.shortDesc, icon: cat.icon, order: cat.order, seoTitle: c.seoTitle, seoDesc: c.seoDesc };
    const createdCat = await prisma.serviceCategory.upsert({
      where: { slug: cat.slug },
      update: catData,
      create: { slug: cat.slug, ...catData },
    });

    for (const srv of cat.services) {
      const s = SERVICE_CONTENT[srv.slug];
      if (!s) throw new Error(`Missing content for service "${srv.slug}" in lib/content/services.ts`);
      const data = {
        title: s.title,
        heroTitle: s.h1,
        heroDesc: s.intro,
        introContent: s.sections.find((x) => x.body)?.body ?? "",
        categoryId: createdCat.id,
        seoTitle: s.seoTitle,
        seoDesc: s.seoDesc,
        ogImage: `/images/services/${srv.slug}.jpg`,
        features: JSON.stringify([]),
        benefits: JSON.stringify(s.benefits),
        processSteps: JSON.stringify(CATEGORY_PROCESS[cat.slug] ?? []),
        technologies: JSON.stringify(srv.technologies),
        faqs: JSON.stringify(s.faqs),
      };
      await prisma.service.upsert({ where: { slug: srv.slug }, update: data, create: { slug: srv.slug, ...data } });
    }
  }

  // The site reads plans from lib/content/pricing.ts; this table is only a copy, so the seed always resets it.
  await prisma.pricingPlan.deleteMany();
  await prisma.pricingPlan.createMany({
    data: PRICING_PLANS.flatMap((group, gi) =>
      group.plans.map((p, pi) => ({
        category: group.category,
        tier: p.tier,
        priceINR: p.inr,
        priceUSD: p.usd,
        description: p.desc,
        features: JSON.stringify(p.features),
        isPopular: Boolean(p.popular),
        order: gi * 10 + pi,
      }))
    ),
  });

  // Portfolio and blog are edited in the admin panel: only created when missing,
  // unless --overwrite is passed.
  await prisma.project.deleteMany({ where: { slug: { in: RETIRED_PROJECT_SLUGS } } });
  const allProjects = [...PROJECTS.map((p) => ({ ...p, concept: true })), ...CONCEPT_PROJECTS.map((p) => ({ ...p, featured: false, concept: true }))];
  for (const [i, p] of allProjects.entries()) {
    const data = { ...p, technologies: JSON.stringify(p.technologies), order: i, imageUrl: `/images/projects/${p.slug}.jpg` };
    await prisma.project.upsert({ where: { slug: p.slug }, update: OVERWRITE ? data : {}, create: data });
  }

  for (const post of BLOG_POSTS) {
    const data = {
      ...post,
      sections: JSON.stringify(post.sections),
      coverImage: `/images/blog/${post.slug}.jpg`,
      author: DEFAULT_AUTHOR.name,
      authorRole: DEFAULT_AUTHOR.role,
    };
    await prisma.blogPost.upsert({ where: { slug: post.slug }, update: OVERWRITE ? data : {}, create: data });
  }

  console.log(`✅ Meta Web Studio database seeded${OVERWRITE ? " (content overwritten)" : ""}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
