import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import bcrypt from "bcryptjs";
import { CATEGORY_PROCESS, SERVICE_CONTENT } from "./service-content";

const adapter = new PrismaLibSql({
  url: process.env.DATABASE_URL || "file:./dev.db",
  authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
});
const prisma = new PrismaClient({ adapter });

const CATEGORIES_AND_SERVICES = [
  {
    slug: "website-designing",
    title: "Website Designing",
    shortDesc: "Conversion-focused, visually stunning UI/UX and responsive web designs.",
    icon: "Layout",
    order: 1,
    seoTitle: "Website Designing Services | MegaWebStudio",
    seoDesc: "Custom, responsive, and high-converting website designing services by MegaWebStudio.",
    services: [
      {
        slug: "website-designing",
        title: "Website Designing",
        heroTitle: "Custom Website Designing Services That Captivate & Convert",
        heroDesc: "We craft bespoke, user-centric websites engineered to reflect your brand authority and turn visitors into loyal customers.",
        introContent: "Your website is your digital storefront. At MegaWebStudio, we combine modern UI/UX psychology, clean visual hierarchy, and fast-loading layouts to create memorable digital experiences.",
        technologies: ["Figma", "Adobe XD", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"],
      },
      {
        slug: "ecommerce-website-designing",
        title: "Ecommerce Website Designing",
        heroTitle: "High-Converting Ecommerce Website Designing Services",
        heroDesc: "Streamlined product discovery, intuitive cart flows, and mobile-first online store designs built to maximize sales.",
        introContent: "Every click matters in online retail. We design friction-free ecommerce storefronts that showcase your products effectively and boost checkout completion rates.",
        technologies: ["Figma", "Shopify UI", "WooCommerce UI", "Tailwind CSS", "UX Prototyping"],
      },
      {
        slug: "website-redesigning",
        title: "Website Redesigning",
        heroTitle: "Modern Website Redesigning Services for Growth-Ready Brands",
        heroDesc: "Transform outdated, slow websites into sleek, modern, SEO-ready digital powerhouses without losing your existing search rankings.",
        introContent: "If your current website looks dated or struggles to convert mobile traffic, our structured redesign process upgrades aesthetics, speed, and user journey seamlessly.",
        technologies: ["UI Audit", "Figma", "Core Web Vitals", "Next.js", "Tailwind CSS"],
      },
      {
        slug: "mobile-responsive-designing",
        title: "Mobile Responsive Designing",
        heroTitle: "Mobile-First Responsive Website Designing Services",
        heroDesc: "Pixel-perfect layouts that adapt effortlessly across smartphones, tablets, laptops, and ultra-wide screens.",
        introContent: "With over 70% of web traffic coming from mobile devices, we build fluid grid systems and touch-friendly interfaces that perform flawlessly on every screen size.",
        technologies: ["CSS Grid", "Flexbox", "Tailwind CSS", "Cross-Browser Testing"],
      },
    ],
  },
  {
    slug: "website-development",
    title: "Website Development",
    shortDesc: "Scalable, secure, and high-performance full-stack web applications.",
    icon: "Code2",
    order: 2,
    seoTitle: "Website Development Services | MegaWebStudio",
    seoDesc: "End-to-end PHP, WordPress, Ecommerce, and custom CRM software development services.",
    services: [
      {
        slug: "php-website-development",
        title: "PHP Website Development",
        heroTitle: "Custom PHP Website Development Services",
        heroDesc: "Robust, secure, and high-speed dynamic web applications built using modern PHP frameworks like Laravel and Core PHP.",
        introContent: "From custom business portals to complex backend APIs, our PHP developers architect clean, maintainable code tailored to your exact operational workflows.",
        technologies: ["PHP 8+", "Laravel", "MySQL", "PostgreSQL", "REST APIs"],
      },
      {
        slug: "ecommerce-website-development",
        title: "Ecommerce Website Development",
        heroTitle: "Scalable Ecommerce Website Development Solutions",
        heroDesc: "Full-featured online stores with secure payment gateways, inventory automation, and lightning-fast checkout.",
        introContent: "We build custom ecommerce platforms capable of handling thousands of SKUs, multi-currency pricing, GST invoicing, and automated shipping integrations.",
        technologies: ["Next.js", "WooCommerce", "Shopify", "Stripe / Razorpay", "Node.js"],
      },
      {
        slug: "wordpress-website-development",
        title: "WordPress Website Development",
        heroTitle: "Professional WordPress Website Development Services",
        heroDesc: "Build a powerful, scalable, and easy-to-manage website with custom WordPress themes, plugins, and speed optimization.",
        introContent: "We go beyond basic templates—delivering custom theme development, Elementor builds, WooCommerce stores, and hardened WordPress security.",
        technologies: ["WordPress", "Custom Themes", "Elementor", "WooCommerce", "PHP"],
      },
      {
        slug: "crm-software-development",
        title: "CRM Software Development",
        heroTitle: "Custom CRM Software Development Services",
        heroDesc: "Automate lead tracking, sales pipelines, customer support, and team reporting with a tailored CRM built for your business.",
        introContent: "Stop wrestling with rigid off-the-shelf tools. We develop cloud-based CRM dashboards tailored to your exact sales stages, roles, and third-party integrations.",
        technologies: ["React", "Next.js", "Node.js", "Laravel", "PostgreSQL"],
      },
    ],
  },
  {
    slug: "graphics-designing",
    title: "Graphics Designing",
    shortDesc: "Memorable brand identities, print collateral, and scroll-stopping creatives.",
    icon: "Palette",
    order: 3,
    seoTitle: "Graphics Designing Services | MegaWebStudio",
    seoDesc: "Creative logo design, PDF company brochures, and social media post design services.",
    services: [
      {
        slug: "pdf-brochure-design",
        title: "PDF Brochure Design",
        heroTitle: "Corporate PDF Brochure & Company Profile Design",
        heroDesc: "Persuasive, print-ready and digital-interactive PDF brochures that communicate your value proposition clearly.",
        introContent: "Whether for sales pitches, trade expos, or digital email decks, our editorial designers structure typography, infographics, and brand visuals for maximum impact.",
        technologies: ["Adobe InDesign", "Illustrator", "Figma", "Interactive PDF"],
      },
      {
        slug: "logo-designing",
        title: "Logo Designing",
        heroTitle: "Custom Brand Logo Designing Services",
        heroDesc: "Timeless, versatile, and distinctive brand marks that make your business instantly recognizable across every medium.",
        introContent: "A great logo anchors your entire brand identity. We deliver vector source files, color palettes, typography guidelines, and dark/light logo variations.",
        technologies: ["Adobe Illustrator", "Vector Graphics", "Brand Guidelines"],
      },
      {
        slug: "social-media-post-design",
        title: "Social Media Post Design",
        heroTitle: "High-Engagement Social Media Post Design Services",
        heroDesc: "Scroll-stopping Instagram carousels, LinkedIn banners, and ad creatives aligned with your brand identity.",
        introContent: "Consistent visual storytelling builds brand recall. Our designers craft platform-optimized graphics engineered to boost saves, shares, and click-throughs.",
        technologies: ["Adobe Photoshop", "Illustrator", "Figma", "Canva Pro"],
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDesc: "Intuitive, high-performance native and cross-platform mobile applications.",
    icon: "Smartphone",
    order: 4,
    seoTitle: "Mobile App Development Services | MegaWebStudio",
    seoDesc: "Custom Android and iOS mobile app development for startups and enterprises.",
    services: [
      {
        slug: "android-app-development",
        title: "Android App Development",
        heroTitle: "Custom Android App Development Services",
        heroDesc: "Feature-rich, secure, and Play Store-ready Android applications built for speed and seamless device compatibility.",
        introContent: "From consumer apps to enterprise field-force solutions, we develop scalable Android apps using modern architecture and intuitive Material Design.",
        technologies: ["Kotlin", "Java", "React Native", "Flutter", "Firebase"],
      },
      {
        slug: "ios-app-development",
        title: "iOS App Development",
        heroTitle: "Premium iOS App Development Services",
        heroDesc: "Sleek, high-security iPhone and iPad applications adhering strictly to Apple Human Interface Guidelines.",
        introContent: "We build smooth, responsive iOS apps with App Store deployment support, push notifications, secure payments, and cloud backend integration.",
        technologies: ["Swift", "SwiftUI", "React Native", "Flutter", "APNs"],
      },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortDesc: "Data-driven SEO, AI Search optimization, and high-ROI performance marketing.",
    icon: "TrendingUp",
    order: 5,
    seoTitle: "Digital Marketing Services | MegaWebStudio",
    seoDesc: "Result-driven SEO, AI SEO & GEO, Google Ads PPC, Social Media Marketing, and Meta Ads.",
    services: [
      {
        slug: "search-engine-optimization",
        title: "Search Engine Optimization (SEO)",
        heroTitle: "Result-Driven Search Engine Optimization (SEO) Services",
        heroDesc: "Rank higher on Google, capture high-intent organic traffic, and build long-term compounding inbound leads.",
        introContent: "Our holistic SEO framework covers technical site audits, Core Web Vitals, high-intent keyword architecture, authoritative content, and white-hat link building.",
        technologies: ["Google Search Console", "Ahrefs", "SEMrush", "Schema.org", "GA4"],
      },
      {
        slug: "ai-seo-geo-optimization",
        title: "AI SEO & GEO Optimization",
        heroTitle: "AI SEO & Generative Engine Optimization (GEO) Services",
        heroDesc: "Position your brand inside ChatGPT, Google AI Overviews, Perplexity, and Gemini answers.",
        introContent: "Search is evolving beyond blue links. We optimize your brand entities, structured schema, citation authority, and conversational content so AI engines recommend your business.",
        technologies: ["LLM Optimization", "Structured JSON-LD", "Entity SEO", "AI Citations"],
      },
      {
        slug: "google-adwords-ppc",
        title: "Google AdWords (PPC)",
        heroTitle: "ROI-Focused Google Ads (PPC) Management Services",
        heroDesc: "Capture ready-to-buy customers instantly with precision Search, Shopping, and Performance Max ad campaigns.",
        introContent: "We eliminate wasted ad spend through granular keyword bidding, negative keyword filtering, high-converting landing pages, and accurate conversion tracking.",
        technologies: ["Google Ads", "Google Tag Manager", "GA4", "Looker Studio"],
      },
      {
        slug: "social-media-marketing",
        title: "Social Media Marketing (SMO & SMM)",
        heroTitle: "Strategic Social Media Marketing (SMO & SMM) Services",
        heroDesc: "Grow an engaged community and strengthen brand authority across Instagram, LinkedIn, Facebook, and YouTube.",
        introContent: "We plan content calendars, produce engaging reels and posts, optimize profiles, and manage community growth to turn followers into brand advocates.",
        technologies: ["Instagram", "LinkedIn", "Facebook", "YouTube", "Meta Business Suite"],
      },
      {
        slug: "meta-ads-lead-generation",
        title: "Meta Ads Lead Generation",
        heroTitle: "High-Converting Meta Ads (Facebook & Instagram) Lead Generation",
        heroDesc: "Generate predictable, qualified B2B and B2C leads daily with targeted Facebook and Instagram ad funnels.",
        introContent: "From scroll-stopping video hooks and instant lead forms to pixel retargeting and CRM webhook sync, we engineer full-funnel Meta ad campaigns that scale profitably.",
        technologies: ["Meta Ads Manager", "Conversions API (CAPI)", "Meta Pixel", "A/B Testing"],
      },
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
    create: {
      email: adminEmail,
      password: hashedPassword,
      name: "MegaWebStudio Admin",
    },
  });

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      siteName: "MegaWebStudio",
      tagline: "Building Digital Experiences That Drive Business Growth.",
      headerCtaText: "Get a Quote",
      footerAbout:
        "MegaWebStudio is a full-service digital agency specializing in custom website design, full-stack web & mobile app development, branding, and ROI-driven digital marketing.",
      contactEmail: "hello@megawebstudio.com",
      contactPhone: "+91 95402-26920",
      whatsappNumber: "919540226920",
      address: "Sector 63, Noida, Uttar Pradesh, India",
      socialLinks: JSON.stringify({
        linkedin: "https://linkedin.com",
        instagram: "https://instagram.com",
        facebook: "https://facebook.com",
        twitter: "https://x.com",
      }),
      homeStats: JSON.stringify([
        { label: "Projects Completed", value: "150+" },
        { label: "Services Offered", value: "18+" },
        { label: "Industries Served", value: "12+" },
        { label: "Years of Experience", value: "6+" },
      ]),
    },
  });

  for (const cat of CATEGORIES_AND_SERVICES) {
    const createdCat = await prisma.serviceCategory.upsert({
      where: { slug: cat.slug },
      update: {
        title: cat.title,
        shortDesc: cat.shortDesc,
        icon: cat.icon,
        order: cat.order,
        seoTitle: cat.seoTitle,
        seoDesc: cat.seoDesc,
      },
      create: {
        slug: cat.slug,
        title: cat.title,
        shortDesc: cat.shortDesc,
        icon: cat.icon,
        order: cat.order,
        seoTitle: cat.seoTitle,
        seoDesc: cat.seoDesc,
      },
    });

    for (const srv of cat.services) {
      const content = SERVICE_CONTENT[srv.slug];
      if (!content) throw new Error(`Missing SEO content for service "${srv.slug}" in prisma/service-content.ts`);
      // Service pages have no editor in the admin panel, so the seed owns their content.
      const data = {
        title: srv.title,
        heroTitle: srv.heroTitle,
        heroDesc: srv.heroDesc,
        introContent: srv.introContent,
        categoryId: createdCat.id,
        seoTitle: content.seoTitle,
        seoDesc: content.seoDesc,
        ogImage: `/images/services/${srv.slug}.jpg`,
        features: JSON.stringify(content.features),
        benefits: JSON.stringify(content.benefits),
        processSteps: JSON.stringify(CATEGORY_PROCESS[cat.slug] ?? []),
        technologies: JSON.stringify(srv.technologies),
        faqs: JSON.stringify(content.faqs),
      };
      await prisma.service.upsert({ where: { slug: srv.slug }, update: data, create: { slug: srv.slug, ...data } });
    }
  }

  // ---------------------------------------------------------------------------
  // Pricing plans — seed-owned data (there is no pricing editor in the admin
  // panel yet), so the seed always resets them to this list.
  // ---------------------------------------------------------------------------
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

  // ---------------------------------------------------------------------------
  // Portfolio projects & blog posts — created only if missing, so edits made
  // from the admin panel are never overwritten by re-running the seed.
  // ---------------------------------------------------------------------------
  for (const [i, p] of PROJECTS.entries()) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: {},
      create: { ...p, technologies: JSON.stringify(p.technologies), order: i, imageUrl: `/images/projects/${p.slug}.jpg` },
    });
  }

  for (const post of BLOG_POSTS) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: { ...post, sections: JSON.stringify(post.sections), coverImage: `/images/blog/${post.slug}.jpg` },
    });
  }

  console.log("✅ MegaWebStudio database seeded successfully!");
}

// =============================================================================
// Seed data
// =============================================================================

type SeedPlan = { tier: string; inr: string; usd: string; desc: string; features: string[]; popular?: boolean };

const PRICING_PLANS: { category: string; plans: SeedPlan[] }[] = [
  {
    category: "Website Designing",
    plans: [
      { tier: "Basic", inr: "₹14,999", usd: "$199", desc: "Clean, fast-loading responsive website for startups & professionals.", features: ["Up to 5 Pages", "Mobile Responsive UI", "Contact Form & WhatsApp", "Basic On-Page SEO", "7 Days Delivery"] },
      { tier: "Professional", inr: "₹29,999", usd: "$399", popular: true, desc: "Conversion-focused business website with Admin CMS & animations.", features: ["Up to 12 Custom Pages", "Premium UI/UX & Motion", "Admin Panel CMS", "Technical & Speed SEO", "14 Days Delivery"] },
      { tier: "Enterprise", inr: "₹59,999+", usd: "$799+", desc: "Bespoke multi-page web platform with custom integrations.", features: ["Unlimited Pages", "Custom Design System", "AI SEO & Schema Setup", "API / CRM Integrations", "3 Months Priority Support"] },
    ],
  },
  {
    category: "Website Development",
    plans: [
      { tier: "Basic", inr: "₹24,999", usd: "$329", desc: "Dynamic WordPress or PHP business website with easy management.", features: ["Custom Theme / CMS", "Admin Dashboard", "Security & SSL Setup", "Speed Optimization", "10 Days Delivery"] },
      { tier: "Professional", inr: "₹49,999", usd: "$649", popular: true, desc: "Full-stack Next.js, Laravel, or WooCommerce web application.", features: ["Custom Backend & DB", "Payment Gateway Integration", "Role-Based Admin Panel", "API Integrations", "21 Days Delivery"] },
      { tier: "Enterprise", inr: "₹99,999+", usd: "$1,299+", desc: "Custom CRM software, SaaS product, or high-traffic portal.", features: ["Scalable Cloud Architecture", "Custom CRM / ERP Workflows", "Automated Backups & Security", "Dedicated Dev Engineer", "6 Months Maintenance"] },
    ],
  },
  {
    category: "Ecommerce Development",
    plans: [
      { tier: "Basic", inr: "₹29,999", usd: "$399", desc: "Launch-ready online store with up to 50 products.", features: ["WooCommerce / Shopify", "Razorpay / Stripe Setup", "Mobile Checkout Flow", "Order & Inventory Panel", "10 Days Delivery"] },
      { tier: "Professional", inr: "₹54,999", usd: "$699", popular: true, desc: "Feature-rich D2C ecommerce store with shipping & GST automation.", features: ["Up to 500 Products", "Shiprocket / Delhivery Sync", "GST Invoice Generator", "Abandoned Cart Recovery", "20 Days Delivery"] },
      { tier: "Enterprise", inr: "₹1,19,999+", usd: "$1,499+", desc: "Custom multi-vendor marketplace or high-volume store.", features: ["Unlimited SKUs", "Multi-Currency & Multi-Vendor", "Custom Next.js Storefront", "ERP / Warehouse Sync", "Dedicated Support"] },
    ],
  },
  {
    category: "Mobile App Development",
    plans: [
      { tier: "Basic", inr: "₹49,999", usd: "$649", desc: "MVP Android or iOS app for startups validating their idea.", features: ["Android OR iOS Build", "Clean Material / iOS UI", "Firebase Auth & Push", "Play Store / App Store Help", "3 Weeks Delivery"] },
      { tier: "Professional", inr: "₹89,999", usd: "$1,149", popular: true, desc: "Cross-platform Android + iOS app with custom backend API.", features: ["Android + iOS Both", "Admin Web Dashboard", "Payment Gateway & Maps", "Real-Time Notifications", "5 Weeks Delivery"] },
      { tier: "Enterprise", inr: "₹1,79,999+", usd: "$2,299+", desc: "Full-scale on-demand, fintech, or enterprise mobile ecosystem.", features: ["Native / Flutter Architecture", "High-Concurrency Backend", "Third-Party SDKs & Analytics", "App Store Optimization", "6 Months SLA Support"] },
    ],
  },
  {
    category: "Digital Marketing",
    plans: [
      { tier: "Basic", inr: "₹14,999/mo", usd: "$199/mo", desc: "Essential local SEO and social media presence package.", features: ["10 Target Keywords SEO", "Google Business Profile", "8 Social Media Posts/mo", "Monthly Ranking Report", "No Lock-in Contract"] },
      { tier: "Professional", inr: "₹29,999/mo", usd: "$399/mo", popular: true, desc: "Complete SEO + AI SEO/GEO + Performance Ads management.", features: ["25 Keywords + AI SEO/GEO", "Google Ads OR Meta Ads Setup", "15 Social Creatives & Reels", "Conversion Tracking (GA4)", "Bi-Weekly Strategy Calls"] },
      { tier: "Enterprise", inr: "₹59,999+/mo", usd: "$799+/mo", desc: "Aggressive full-funnel lead generation & brand scaling.", features: ["50+ Keywords + Authority PR", "Google + Meta Ads Scaling", "Dedicated Ad Landing Pages", "CRM Lead Sync & CAPI", "Dedicated Growth Manager"] },
    ],
  },
];

const PROJECTS = [
  {
    slug: "spendflow-fintech-web-platform",
    title: "SpendFlow Fintech Web Platform",
    category: "Website Design",
    clientName: "SpendFlow",
    summary: "Modern SaaS dashboard & high-converting landing system engineered for enterprise financial clarity.",
    description:
      "SpendFlow needed a marketing site that could explain a complex spend-management product in seconds. We designed a dark-mode design system, interactive analytics previews and a lead-capture flow tied into their CRM.\n\nThe new site loads in under a second on mobile and doubled demo requests in the first quarter after launch.",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "HubSpot"],
    featured: true,
  },
  {
    slug: "luxecart-fashion-store",
    title: "LuxeCart Fashion & Lifestyle Store",
    category: "Ecommerce",
    clientName: "LuxeCart",
    summary: "Lightning-fast headless ecommerce storefront with one-click checkout and automated inventory sync.",
    description:
      "LuxeCart moved from a slow theme-based store to a headless storefront. We built instant search, a one-page checkout with Razorpay and automated GST invoicing.\n\nInventory syncs with their warehouse every five minutes, so stock levels shown on the site are always accurate.",
    technologies: ["Next.js", "Shopify Storefront API", "Razorpay", "Algolia"],
    featured: true,
  },
  {
    slug: "medcore-diagnostics-portal",
    title: "MedCore Diagnostics Web Portal",
    category: "WordPress",
    clientName: "MedCore Diagnostics",
    summary: "Custom WordPress healthcare portal with online lab booking, patient reports, and local SEO architecture.",
    description:
      "MedCore runs 14 collection centres. We built a custom WordPress theme with online test booking, secure report downloads and a location page for every centre.\n\nLocal SEO work put each centre in the Google map pack for its area within four months.",
    technologies: ["WordPress", "ACF Pro", "PHP", "Schema.org"],
    featured: true,
  },
  {
    slug: "swiftride-mobility-app",
    title: "SwiftRide Mobility Super App",
    category: "Mobile Apps",
    clientName: "SwiftRide",
    summary: "Cross-platform iOS & Android rider application featuring live GPS telemetry and instant UPI wallet.",
    description:
      "SwiftRide needed one codebase for riders on Android and iOS. We built the app in React Native with live GPS tracking, a UPI wallet and push notifications, plus an admin dashboard for the operations team.",
    technologies: ["React Native", "Node.js", "Firebase", "Google Maps"],
    featured: true,
  },
  {
    slug: "veloce-ev-brand-identity",
    title: "Veloce EV Brand Identity System",
    category: "Branding",
    clientName: "Veloce EV",
    summary: "Complete visual identity, interactive PDF investor brochure, and launch social media creative kit.",
    description:
      "For Veloce's launch we created the logo system, colour palette and typography, an interactive investor brochure and a 30-post social media kit for the first month of campaigns.",
    technologies: ["Illustrator", "InDesign", "Figma"],
    featured: true,
  },
  {
    slug: "scalepulse-b2b-growth-engine",
    title: "ScalePulse B2B Growth Engine",
    category: "Website Design",
    clientName: "ScalePulse",
    summary: "Conversion-engineered B2B web platform paired with technical SEO & GEO search visibility.",
    description:
      "ScalePulse wanted more inbound leads without raising ad spend. We rebuilt the website around clear service pages and structured data, then ran a technical SEO and AI-search (GEO) programme.\n\nOrganic leads now make up the majority of their pipeline.",
    technologies: ["Next.js", "Schema.org", "GA4", "Search Console"],
    featured: true,
  },
];

const BLOG_POSTS = [
  {
    slug: "ai-seo-geo-optimization-guide",
    seoTitle: "How to Rank in ChatGPT, Gemini & AI Overviews (GEO)",
    title: "How to Rank Your Business in ChatGPT, Gemini & Google AI Overviews",
    category: "Digital Marketing",
    excerpt:
      "Learn how Generative Engine Optimization (GEO), entity schema, and authoritative citations help AI search engines recommend your brand.",
    readTime: "4 min read",
    sections: [
      {
        heading: "Search has changed",
        body: "More and more buyers now ask ChatGPT, Gemini or Google's AI Overviews for recommendations instead of scrolling through ten blue links. These AI answers usually name only a handful of brands.\n\nGenerative Engine Optimization (GEO) is the work of making sure your business is one of them.",
      },
      {
        heading: "Make your brand easy to understand",
        body: "AI systems rely on clear, consistent facts. Use the same business name, address, services and descriptions everywhere: your website, Google Business Profile, LinkedIn and directories.\n\nAdd Organization, Service and FAQ schema to your website so machines can read those facts directly.",
      },
      {
        heading: "Earn citations, not just links",
        body: "AI answers lean on sources they trust. Being mentioned in industry publications, comparison articles and review sites matters as much as classic backlinks.\n\nPublish genuinely useful guides, and answer the exact questions your customers ask, in plain language.",
      },
    ],
  },
  {
    slug: "high-converting-website-design-checklist",
    seoTitle: "10 UI/UX Principles That Double B2B Conversions",
    title: "10 UI/UX Principles That Double B2B Website Conversion Rates",
    category: "Website Designing",
    excerpt:
      "From clear visual hierarchy to sub-second page loads—see what separates high-converting agency websites from brochure sites.",
    readTime: "5 min read",
    sections: [
      {
        heading: "Say what you do in five seconds",
        body: "Visitors decide very quickly whether they are in the right place. Your hero section should state who you help, what you do and what the visitor should do next, with one clear call to action.",
      },
      {
        heading: "Speed is part of the design",
        body: "Every extra second of load time costs conversions. Compress images, avoid heavy sliders, and aim for a Largest Contentful Paint under 2.5 seconds on mobile.",
      },
      {
        heading: "Remove friction from forms",
        body: "Ask only for what you need to reply. Name, email, phone and a short message are usually enough. Show a clear confirmation after submission so people know their message arrived.",
      },
      {
        heading: "Show proof",
        body: "Case studies, client logos, numbers and testimonials reduce risk for the buyer. Place them close to your calls to action, not hidden at the bottom of the page.",
      },
    ],
  },
  {
    slug: "wordpress-vs-nextjs-for-business",
    seoTitle: "WordPress vs Next.js: Which Is Better for Business?",
    title: "Custom WordPress vs Next.js: Which Stack Fits Your Business in 2026?",
    category: "Website Development",
    excerpt:
      "A practical comparison of speed, SEO, scalability, and maintenance costs to help you pick the right architecture.",
    readTime: "4 min read",
    sections: [
      {
        heading: "When WordPress is the right call",
        body: "WordPress is a great fit for content-heavy sites where non-technical teams publish often. Its plugin ecosystem keeps costs low for blogs, brochure sites and simple stores.",
      },
      {
        heading: "When Next.js wins",
        body: "Next.js shines when performance, custom functionality and long-term scalability matter: SaaS marketing sites, portals, dashboards and headless ecommerce. Pages load faster and there are fewer plugins to patch.",
      },
      {
        heading: "Our recommendation",
        body: "Choose based on who will maintain the site and how much custom logic you need. For many businesses a Next.js site with a simple admin panel offers the best balance of speed, SEO and control.",
      },
    ],
  },
];

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
