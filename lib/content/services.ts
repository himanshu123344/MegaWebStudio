/**
 * Page copy for service category pages and service pages.
 *
 * This file is the source of truth for that copy. The pages read it directly, so a
 * change here goes live on the next deploy. `prisma/seed.ts` also copies the short
 * fields (title, SEO, intro) into the database, which feeds the service cards and menus.
 */


export type ContentItem = string | { title: string; desc: string };
export type ContentSection = { heading: string; body?: string; items?: ContentItem[]; ordered?: boolean };
export type Faq = { question: string; answer: string };

export type CategoryContent = {
  title: string;
  /** One line, used on cards and in the home page services grid. */
  shortDesc: string;
  seoTitle: string;
  seoDesc: string;
  h1: string;
  intro: string;
  sections: ContentSection[];
  faqs?: Faq[];
  cta: string;
  /** Heading and text of the box at the bottom of the page. Optional: a standard text is used when empty. {phone} is replaced. */
  ctaTitle?: string;
  ctaDesc?: string;
};

export type ServiceContent = {
  title: string;
  seoTitle: string;
  seoDesc: string;
  h1: string;
  intro: string;
  sections: ContentSection[];
  benefits: string[];
  faqs: Faq[];
  cta: string;
  /** Heading and text of the box at the bottom of the page. Optional: a standard text is used when empty. {phone} is replaced. */
  ctaTitle?: string;
  ctaDesc?: string;
};

export type ProcessStep = { step: string; title: string; desc: string };

// =============================================================================
// Categories
// =============================================================================

export const CATEGORY_CONTENT: Record<string, CategoryContent> = {
  "website-designing": {
    title: "Website Designing",
    shortDesc: "Clean, mobile-first designs for business sites, online stores and redesigns.",
    seoTitle: "Professional Website Designing Company in India | Website Designer in India",
    seoDesc:
      "Get a fast, modern and SEO-friendly website from an expert website designer in India. Clear website design India price, quick delivery and a free consultation.",
    h1: "Website Designing That Turns Visitors into Customers",
    intro:
      "Your website is the first thing a potential customer sees before they call, visit or buy. If it loads slowly, looks outdated or is hard to use, they leave within seconds and move to a competitor. Our website designing service is built to prevent that. We create clean, fast and search-friendly websites that look professional, explain your business clearly and turn visitors into enquiries and sales.\n\nAs an experienced website designer in India, we work with startups, local shops, clinics, studios and growing companies across India. Every website is designed around your brand, your audience and your business goals, never a generic copy-paste template.",
    sections: [
      {
        heading: "Why Professional Website Designing Matters",
        body: "A website is more than a digital brochure. It works for you 24 hours a day, builds trust and supports every marketing channel you use, from Google search to social media and paid ads. A well-designed website helps you:",
        items: [
          "Build credibility with a polished, consistent brand look",
          "Rank better on Google with clean code and fast loading speed",
          "Generate leads through clear calls to action and simple enquiry forms",
          "Reduce bounce rate with easy navigation and readable content",
          "Save time by answering common customer questions upfront",
        ],
      },
      {
        heading: "What Our Website Designing Service Includes",
        body: "Every project is planned as a complete solution, not just a pretty layout. Depending on your package, you get:",
        items: [
          "Custom homepage and inner page design that matches your brand colours, logo and tone",
          "Mobile-friendly layout that works smoothly on phones, tablets and desktops",
          "On-page SEO basics: page titles, meta descriptions, heading structure, image optimisation and clean URLs",
          "Contact forms, click-to-call buttons and WhatsApp chat integration",
          "Google Maps, social media links and Google Analytics setup",
          "Speed optimisation, SSL certificate setup and basic security",
          "Easy admin panel so you can update text and images yourself",
          "Training and post-launch support",
        ],
      },
      {
        heading: "Our Website Designing Process",
        body: "A clear process keeps your project on time and on budget. Here is how we work:",
        ordered: true,
        items: [
          "**Discovery call.** We learn about your business, customers, competitors and goals, and agree on the pages and features you need.",
          "**Planning and sitemap.** We map out your page structure and user journey so visitors find what they want in two or three clicks.",
          "**Design.** We prepare a custom design for your homepage first. You review it, share feedback and we refine it until you are happy.",
          "**Development.** Approved designs are built into a fast, secure website, with content, images and SEO basics added.",
          "**Testing and launch.** We test every page on different devices and browsers, fix issues and then take your website live.",
          "**Support.** After launch, we stay available for updates, fixes and future growth.",
        ],
      },
      {
        heading: "WordPress Website Design for Easy Management",
        body: "WordPress powers a huge share of the websites on the internet, and for good reason. It is flexible, SEO-friendly and simple to manage without coding knowledge. As a trusted WordPress website design company in India, we build custom WordPress websites that you can edit yourself, from blog posts and service pages to images and contact details. Your site stays easy to scale as your business grows, with plugins for forms, SEO, security and speed.",
      },
      {
        heading: "Website Designing for Every Industry",
        body: "We understand that a clinic, a design studio and a retail store all need different things from their website. Our team has the experience to design for your specific audience.\n\n### Interior design websites\n\nFor interior designers, visuals sell. We create elegant portfolio-style interior design websites with large image galleries, project case studies, before-and-after sections and simple enquiry forms, so your work speaks for itself and prospects can book a consultation easily.\n\n### Healthcare websites\n\nAs a healthcare website design agency, we focus on trust, clarity and accessibility. Doctors, clinics and wellness brands get websites with appointment booking, service pages, doctor profiles, patient information and fast-loading layouts that work well on mobile.\n\nWe also design websites for real estate, education, restaurants, consultants, manufacturers and local service businesses.",
      },
      {
        heading: "Website Design India Price: What to Expect",
        body: "Website design India price depends on the number of pages, features, design complexity and content needs. As a rough guide:\n\n| Type of website | Best for |\n| --- | --- |\n| Basic business website (5 to 8 pages) | Small businesses, freelancers |\n| Standard custom website (10 to 15 pages) | Growing businesses, clinics, studios |\n| Advanced custom website | Larger companies, special features |\n\nFinal pricing depends on your exact requirements. We share a clear, itemised quote after a free consultation, with no hidden charges.\n\nSee our [pricing page](/pricing) for current plan prices.",
      },
      {
        heading: "Why Choose Us as Your Website Designer in India",
        items: [
          "Custom designs made for your brand, not recycled templates",
          "SEO-ready structure from day one",
          "Transparent pricing and clear timelines",
          "Friendly, responsive communication in Hindi and English",
          "Ongoing support after your website goes live",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the cost of website designing in India?",
        answer:
          "The price depends on the number of pages, custom design and features. All our plans and prices are on the [pricing page](/pricing), or request a free quote for your exact needs.",
      },
      { question: "How many revisions are included?", answer: "Two rounds of design revisions are included." },
      {
        question: "Do I need to provide the content?",
        answer:
          "Share your services, photos and business details. The page structure helps you see what is needed. We can also write the content for an additional fee.",
      },
      {
        question: "Can you redesign my existing website without losing my Google rankings?",
        answer:
          "A careful redesign keeps the risk low. We keep important URLs, set proper redirects and preserve useful content. See our [website redesigning service](/services/website-designing/website-redesigning).",
      },
      {
        question: "Do you design websites for businesses across India?",
        answer: "Yes. We work with clients across India, mostly over calls and WhatsApp.",
      },
    ],
    cta: "Get Free Consultation",
    ctaTitle: "Get Your Free Website Consultation",
    ctaDesc:
      "Ready to build a website that looks great and brings you customers? Contact us today for a free consultation and a custom quote. Tell us about your business and we will suggest the right design, features and budget for you.",
  },
  "website-development": {
    title: "Website Development",
    shortDesc: "WordPress, PHP, eCommerce and custom CRM software built to scale.",
    seoTitle: "Website Development Services in India | Meta Web Studio",
    seoDesc:
      "Website development services in India: WordPress, PHP, eCommerce and CRM development for growing businesses. Get a free quote.",
    h1: "Website Development Services for Growing Businesses",
    intro:
      "Our website development services turn a design into a working website: pages that load, forms that send, and features your team and customers can use.",
    sections: [
      {
        heading: "What's included",
        body: "[WordPress website development](/services/website-development/wordpress-website-development) for sites you can edit yourself. [PHP website development](/services/website-development/php-website-development) for custom logic. [eCommerce website development](/services/website-development/ecommerce-website-development) for online stores. [CRM software development](/services/website-development/crm-software-development) for managing leads, customers and teams.",
        items: [
          "Business websites and landing pages",
          "Content management so you can edit pages",
          "Contact and enquiry forms",
          "Basic on-page SEO setup",
        ],
      },
      {
        heading: "Choosing the right technology",
        body: "WordPress suits sites you want to edit often. PHP suits custom features. An online store needs cart and payment handling. The choice follows your requirements, not the other way round. We also plan websites by industry, such as [clinic website design](/industries/clinic-website-design) and [real estate website design](/industries/real-estate-website-design).",
      },
      {
        heading: "How we build",
        body: "We start with your goals and a clear scope. Then we design, develop and test in stages, so you see progress and can give feedback early. Pages are built for speed, clean code and basic SEO from the start. Not sure between WordPress and a custom framework? Read our guide on [WordPress vs Next.js for business](/blog/wordpress-vs-nextjs-for-business). Want a design-first approach? See our [website designing](/services/website-designing) service.",
      },
      {
        heading: "Our standards",
        body: "Clean, documented code. Speed and security checks before launch. SEO-friendly structure. Full ownership of code and data handed over to you.",
      },
    ],
    faqs: [
      {
        question: "How much does a business website cost?",
        answer: `The number of pages, the design and the features decide the final price. Our guide to [website development cost in India](/blog/website-development-cost-india) explains how, and all plans are on the [pricing page](/pricing).`,
      },
      { question: "Can you work on an existing website?", answer: "Yes. The current code and platform are reviewed first." },
      {
        question: "Which technology should I choose for my website?",
        answer:
          "It depends on your needs. WordPress suits most business sites and is easy to edit. Custom frameworks suit complex web apps. We recommend what fits after understanding your goals. This [WordPress vs Next.js guide](/blog/wordpress-vs-nextjs-for-business) explains the difference.",
      },
      {
        question: "Do you build online stores?",
        answer:
          "Yes. See our [eCommerce website development](/services/website-development/ecommerce-website-development) service for payment gateway, shipping and inventory setups.",
      },
      {
        question: "Will the website be SEO-ready?",
        answer:
          "We build with clean code, fast loading, proper headings and meta tags. For ongoing growth, add our [SEO service](/services/digital-marketing/search-engine-optimization).",
      },
    ],
    cta: "Get a Free Quote",
  },
  "graphics-designing": {
    title: "Graphics Designing",
    shortDesc: "Logos, brochures and social media creatives that match your brand.",
    seoTitle: "Graphic Design Services for Business | Meta Web Studio",
    seoDesc:
      "Graphic design services: logos, PDF brochures and social media posts that keep your brand consistent. Get a quote.",
    h1: "Graphic Design Services for a Consistent Brand",
    intro:
      "Your logo, brochure and posts should look like they belong to the same business. Our graphic design services keep them consistent, so you are easier to recognise on the web and in print.",
    sections: [
      {
        heading: "What's included",
        body: "[Logo designing](/services/graphics-designing/logo-designing) for a clear brand identity, [PDF brochure design](/services/graphics-designing/pdf-brochure-design) for company profiles and offers, and [social media post design](/services/graphics-designing/social-media-post-design) for regular content.",
        items: [
          "Logo design",
          "PDF brochures and company profiles",
          "Social media post designs",
          "Matching colours and fonts",
        ],
      },
      {
        heading: "One look across every touchpoint",
        body: "Colours, fonts and image style are agreed first, then applied to each item so your website and marketing match. With a logo and brand kit you also get a simple guide that anyone on your team can follow.",
      },
      {
        heading: "Put your brand to work",
        body: "Pair your new brand with a [website](/services/website-designing) and promote it through [social media marketing](/services/digital-marketing/social-media-marketing). Planning the website too? Our [website design checklist](/blog/high-converting-website-design-checklist) shows what each page needs. See our [Veloce EV brand identity concept project](/portfolio/veloce-ev-brand-identity).",
      },
    ],
    faqs: [
      {
        question: "What should I share?",
        answer: "Your business name, audience, preferences and any existing brand files.",
      },
      {
        question: "Which files will I receive?",
        answer:
          "Formats for web and print are agreed before work starts. For a logo, you receive PNG, SVG and PDF files after final payment, with colour and black-and-white versions and a transparent background.",
      },
      {
        question: "Can you follow my brand guide?",
        answer: "Yes. Share the guide and we will use its colours, fonts and rules.",
      },
      {
        question: "How many logo concepts do I get?",
        answer:
          "You get 3 original logo concepts, then revisions on the concept you choose. See our [logo designing](/services/graphics-designing/logo-designing) service for the full process.",
      },
      { question: "Can you design a full brand kit?", answer: "Yes, including colours, fonts and usage guidelines." },
    ],
    cta: "Get a Free Quote",
  },
  "mobile-app-development": {
    title: "Mobile App Development",
    shortDesc: "Android and iOS apps from idea to Play Store and App Store.",
    seoTitle: "Mobile App Development Company in India | Meta Web Studio",
    seoDesc:
      "Mobile app development company for Android and iOS. Talk directly to the people who build your app, from first idea to store release. Get a quote.",
    h1: "Mobile App Development Company for Android and iOS",
    intro:
      "An app makes sense when customers or staff need to return often and do a task quickly. As a mobile app development company, we design and build apps from the first idea to the store release, with a clear scope and progress you can see.",
    sections: [
      {
        heading: "What's included",
        body: "[Android app development](/services/mobile-app-development/android-app-development) and [iOS app development](/services/mobile-app-development/ios-app-development), separately or planned together.",
        items: [
          "Feature planning",
          "App screen design",
          "Backend, admin panel and API integration",
          "Development and testing",
          "Store listing and submission support",
          "Support after launch",
        ],
      },
      {
        heading: "Do you need an app or a website?",
        body: "If people visit occasionally, a [responsive website](/services/website-designing/mobile-responsive-designing) may be enough, and our guide to [website development cost in India](/blog/website-development-cost-india) shows what that costs. Frequent use, notifications or device features favour an app.",
      },
      {
        heading: "Our approach",
        body: "We begin with the problem the app must solve, build a clickable prototype for your approval, then develop in short phases so you can follow the progress. See our [SwiftRide mobility app concept project](/portfolio/swiftride-mobility-app).",
      },
      {
        heading: "App ideas for small businesses",
        body: "We serve businesses in Noida, Delhi NCR and all India. The project runs online through calls, WhatsApp and test builds on your own phone. Some app ideas to consider:",
        items: [
          { title: "Clinics and salons", desc: "Appointment booking, reminders and visit history." },
          { title: "Coaching institutes", desc: "Class schedules, study material, tests and fee reminders." },
          { title: "Shops and restaurants", desc: "Ordering, online payments and offers for repeat customers." },
          { title: "Factories and field staff", desc: "Attendance, job updates and stock entries from a phone." },
        ],
      },
      {
        heading: "Beyond the app",
        body: "For a companion website or admin panel, see [website development](/services/website-development). To reach your first users, add [digital marketing](/services/digital-marketing).",
      },
    ],
    faqs: [
      {
        question: "How much does a mobile app cost?",
        answer:
          "The price depends on the screens, features and integrations your app needs. It covers UI design, development and store publishing, and you get a fixed quote after a discovery call. See the [pricing page](/pricing) for our plans.",
      },
      { question: "Do you build for both Android and iOS?", answer: "Yes, together or one at a time." },
      {
        question: "Can one codebase serve both platforms?",
        answer: "Cross-platform tools can, depending on the features.",
      },
      { question: "Can I start small?", answer: "Yes. Launch the core features first and add more later." },
      {
        question: "Do you help publish the app?",
        answer: "Yes, including store listing setup and submission. Google and Apple make the final decision on approval.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "digital-marketing": {
    title: "Digital Marketing",
    shortDesc: "SEO, AI search optimisation, Google Ads, Meta Ads and social media.",
    seoTitle: "Digital Marketing Services in India | Meta Web Studio",
    seoDesc:
      "Digital marketing services in India: SEO, AI SEO, Google Ads, Meta Ads and social media marketing tied to your goals. Get a free quote.",
    h1: "Digital Marketing Services in India Focused on Enquiries",
    intro:
      "Marketing works when the right people find you and know what to do next. Our digital marketing services in India cover search, ads and social media. The right mix depends on your business, budget and how soon you need leads.",
    sections: [
      {
        heading: "What's included",
        items: [
          "[SEO](/services/digital-marketing/search-engine-optimization) to rank on Google for customer-intent searches",
          "[AI SEO and GEO](/services/digital-marketing/ai-seo-geo-optimization) to help you appear in AI-generated answers",
          "[Google Ads](/services/digital-marketing/google-adwords-ppc) for immediate, high-intent traffic",
          "[Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation) on Facebook and Instagram",
          "[Social media marketing](/services/digital-marketing/social-media-marketing) to build trust and keep your audience engaged",
        ],
      },
      {
        heading: "Which channel first?",
        body: "Ads can bring visits quickly but stop when spend stops. SEO takes longer and builds over time. Many businesses begin with a small ad budget while improving their website.",
      },
      {
        heading: "Marketing that starts with a good website",
        body: "Marketing works best when the website behind it converts. If yours needs work, our [website designing](/services/website-designing) and [development](/services/website-development) work can fix it first, so ad spend and SEO effort are not wasted.\n\nSee how this comes together in our [ScalePulse B2B growth concept project](/portfolio/scalepulse-b2b-growth-engine), and read our [AI SEO and GEO guide](/blog/ai-seo-geo-optimization-guide) to see where search is heading.",
      },
      {
        heading: "How we report",
        body: "Every month you get a plain-language report showing leads, cost per lead and what we will improve next. No confusing charts of numbers that do not matter.",
      },
    ],
    faqs: [
      {
        question: "Which digital marketing service should I start with?",
        answer:
          "If you need leads quickly, start with [Google Ads](/services/digital-marketing/google-adwords-ppc) or [Meta Ads](/services/digital-marketing/meta-ads-lead-generation). For long-term, lower-cost traffic, start with [SEO](/services/digital-marketing/search-engine-optimization). Many businesses combine both.",
      },
      { question: "How much should I spend on ads?", answer: "Start with an amount you can test, then adjust using lead quality." },
      { question: "Are ad charges included in fees?", answer: "Ad spend is paid to the platform and is separate from service fees. See our monthly fees on the [pricing page](/pricing)." },
      { question: "Can you guarantee leads?", answer: "No. Results are tracked and campaigns improved." },
      {
        question: "How long does SEO take to show results?",
        answer: "SEO usually takes a few months to build momentum, depending on competition and site health. Paid ads can produce enquiries faster.",
      },
    ],
    cta: "Get a Free Quote",
  },
};

/** Default delivery process per category, shown on service pages that do not describe their own. */
export const CATEGORY_PROCESS: Record<string, ProcessStep[]> = {
  "website-designing": [
    { step: "01", title: "Brief & Research", desc: "We learn your business, customers and competitors, and the action you want visitors to take." },
    { step: "02", title: "Sitemap & Wireframes", desc: "A clear page structure and content plan for you to approve." },
    { step: "03", title: "Visual Design", desc: "Mobile and desktop designs, refined with two rounds of your feedback." },
    { step: "04", title: "Build & Launch", desc: "Development, testing on real devices and launch with speed and SEO checks." },
  ],
  "website-development": [
    { step: "01", title: "Requirements", desc: "Features, integrations and data documented before any code is written." },
    { step: "02", title: "Development", desc: "Regular builds on a staging link so you can review real progress." },
    { step: "03", title: "Testing & Security", desc: "Functional, speed and security testing across browsers and devices." },
    { step: "04", title: "Launch & Handover", desc: "Go-live, training and a written handover. You own the code, domain and data." },
  ],
  "graphics-designing": [
    { step: "01", title: "Brief", desc: "A short questionnaire about your business, audience and where the design will be used." },
    { step: "02", title: "Concepts", desc: "Original design directions based on research, not stock templates." },
    { step: "03", title: "Refinement", desc: "Your chosen concept polished through clear revision rounds." },
    { step: "04", title: "Final Files", desc: "Print and digital-ready files in every format you need." },
  ],
  "mobile-app-development": [
    { step: "01", title: "Problem & Scope", desc: "We agree with you on the problem the app solves and the features for version one." },
    { step: "02", title: "Clickable Prototype", desc: "You approve the screens and flow before development begins." },
    { step: "03", title: "Build in Phases", desc: "Short development phases, with progress you can test every week." },
    { step: "04", title: "Store Launch", desc: "Play Store and App Store publishing, then bug fixes and updates." },
  ],
  "digital-marketing": [
    { step: "01", title: "Review & Measure", desc: "We look at your website, competitors and analytics, and set up enquiry tracking before anything else." },
    { step: "02", title: "Plan", desc: "Keywords, audiences, budget and content calendar tied to your goals." },
    { step: "03", title: "Launch & Optimise", desc: "Campaigns and content go live and improve every week based on results." },
    { step: "04", title: "Monthly Report", desc: "Leads, cost per lead and next steps in plain language." },
  ],
};

// =============================================================================
// Services
// =============================================================================

export const SERVICE_CONTENT: Record<string, ServiceContent> = {
  // ---------------------------------------------------------------- Website Designing
  // (The old "website-designing" service page duplicated its category page. It now redirects there.)
  "ecommerce-website-designing": {
    title: "eCommerce Website Designing",
    seoTitle: "Ecommerce Website Designing Company in India | WordPress and WooCommerce Experts",
    seoDesc:
      "Launch a fast, secure and conversion-focused online store with our ecommerce website designing service. WordPress ecommerce experts serving all of India.",
    h1: "Ecommerce Website Designing That Helps You Sell Online",
    intro:
      "Selling online is no longer optional. Customers search, compare and buy on their phones, and they expect a store that loads fast, looks trustworthy and makes checkout effortless. Our ecommerce website designing service helps you launch an online store that does exactly that, so you can reach customers across India and grow sales around the clock.\n\nWe are a WordPress website design company in India with hands-on experience building online stores for fashion, jewellery, handicrafts, home decor, food, health products and more. From a small catalogue of ten products to a store with thousands, we design and develop the right solution for your budget.",
    sections: [
      {
        heading: "Why Your Online Store Needs Professional Design",
        body: "A store that looks good but frustrates buyers will not make sales. Professional ecommerce design focuses on the details that decide whether a visitor becomes a customer:",
        items: [
          "Clear product pages with sharp images, descriptions, prices and reviews",
          "Simple navigation, search and filters so shoppers find products quickly",
          "A short, mobile-friendly checkout with fewer steps and fewer abandoned carts",
          "Trust signals such as secure payment badges, return policy and contact details",
          "Fast loading pages, because every extra second costs you orders",
        ],
      },
      {
        heading: "Our Ecommerce Website Designing Services",
        body: "We build complete online stores, not just storefronts. Your ecommerce website can include:",
        items: [
          "**Custom store design** that reflects your brand and stands apart from competitors",
          "**WooCommerce and WordPress development** for flexible, easy-to-manage stores",
          "**Product catalogue setup** with categories, variations, attributes and bulk upload",
          "**Payment gateway integration** for UPI, cards, net banking, wallets and cash on delivery",
          "**Shipping and tax setup** including GST-ready invoices and courier integration",
          "**Inventory and order management** so you can track stock and orders in one place",
          "**Discount coupons, offers and abandoned cart reminders** to lift repeat sales",
          "**Customer accounts, wishlists and order tracking**",
          "**SEO-friendly product pages** with proper titles, descriptions and schema markup",
        ],
      },
      {
        heading: "Why Choose WordPress and WooCommerce",
        body: "WooCommerce is one of the most popular ecommerce platforms in the world, and it works especially well for Indian businesses. You own your store, avoid heavy monthly platform fees and can add features as you grow. Because it runs on WordPress, you also get strong SEO tools and a simple blog for content marketing. If you need a different platform for a specific requirement, we will advise you honestly on the best fit.",
      },
      {
        heading: "Built for Mobile Shoppers",
        body: "Most online shopping in India happens on mobile phones, so every store we build is designed mobile-first. Buttons are easy to tap, images load quickly, menus are simple and checkout works smoothly on small screens. Our mobile-friendly approach improves both customer experience and your Google rankings.",
      },
      {
        heading: "Our Ecommerce Design Process",
        ordered: true,
        items: [
          "**Requirement analysis.** We understand your products, customers, payment and shipping needs and competitors.",
          "**Store structure.** We plan categories, filters, product pages and the checkout journey.",
          "**Design.** We create a custom look for your homepage, category and product pages, and share it for your feedback.",
          "**Development and integration.** We build the store and connect payments, shipping, taxes and tracking.",
          "**Product upload and testing.** We add your products and test the full buying journey on multiple devices.",
          "**Launch and support.** We take your store live, train your team and remain available for updates.",
        ],
      },
      {
        heading: "Ecommerce Website Design India Price",
        body: "The website design India price for an online store depends on the number of products, features and design customisation. A typical range is shown below.\n\n| Type of store | Best for |\n| --- | --- |\n| Starter online store (up to 50 products) | New brands, small sellers |\n| Business ecommerce website | Growing brands, wider catalogues |\n| Advanced custom store | Large catalogues, custom features |\n\nWe provide a detailed quote after understanding your needs, so you pay only for what your store requires.\n\nSee our [pricing page](/pricing) for current plan prices.",
      },
      {
        heading: "Why Choose Us as Your Ecommerce Website Designer",
        items: [
          "Experienced website designer serving clients across India",
          "Conversion-focused design, not just attractive layouts",
          "Secure, fast and SEO-ready stores",
          "Transparent pricing with no hidden costs",
          "Training and support after launch",
        ],
      },
    ],
    benefits: [
      "A clear path from product page to checkout",
      "Categories and filters that make products easy to find",
      "A premium look that supports better pricing",
      "Clear product information that answers common customer questions",
    ],
    faqs: [
      {
        question: "Is design different from development?",
        answer: "Design decides how the store looks and flows. Development makes the cart, payments and admin work.",
      },
      {
        question: "Can you improve an existing store design?",
        answer: "Yes. A review shows where shoppers may be getting stuck, and those pages are redesigned first.",
      },
      {
        question: "Which platform do you use for online stores?",
        answer:
          "We choose based on your needs, commonly WooCommerce on WordPress or Shopify, and a custom build when your business model needs it.",
      },
      {
        question: "Can you integrate Indian payment gateways and UPI?",
        answer: "Yes. We set up gateways such as Razorpay and PayU with UPI, cards, net banking, wallets and cash on delivery.",
      },
      {
        question: "Do you also market the store?",
        answer:
          "Yes, through [SEO](/services/digital-marketing/search-engine-optimization) and [Meta Ads](/services/digital-marketing/meta-ads-lead-generation).",
      },
    ],
    cta: "Get Free Consultation",
    ctaTitle: "Start Selling Online Today",
    ctaDesc:
      "Ready to launch your online store? Contact us for a free consultation. Share your product range and goals, and we will suggest the right platform, features and budget to get you selling quickly.",
  },
  "website-redesigning": {
    title: "Website Redesigning",
    seoTitle: "Website Redesign Services in India | Revamp Your Old Website",
    seoDesc:
      "Is your website outdated, slow or not getting enquiries? Our website redesign service gives it a modern, fast and SEO-friendly makeover. Serving all of India.",
    h1: "Website Redesigning That Gives Your Business a Fresh Start",
    intro:
      "Your website should grow with your business. If it was built years ago, it may now look outdated, load slowly, break on mobile phones or fail to bring in new customers. A website redesign fixes these problems. We rebuild the look, structure and performance of your existing website while keeping what already works, so you get better results without starting from zero.\n\nAs an experienced website designer in India, we have helped businesses of different sizes refresh their online presence with modern design, cleaner code and clearer messaging.",
    sections: [
      {
        heading: "Signs Your Website Needs a Redesign",
        body: "Not sure if it is time? Here are the most common warning signs:",
        items: [
          "**The design looks old.** Visitors judge your business in a few seconds. An outdated look makes them doubt your quality.",
          "**It is not mobile-friendly.** Text is tiny, buttons are hard to tap or the layout breaks on phones.",
          "**It loads slowly.** Slow pages push visitors away and hurt your Google rankings.",
          "**Traffic or enquiries have dropped.** Your site may no longer match what customers and search engines expect.",
          "**It is hard to update.** If simple edits need a developer every time, your platform is holding you back.",
          "**Your business has changed.** New services, a new brand or a new target audience need a website that reflects them.",
          "**Security warnings appear.** Missing SSL or outdated software puts your visitors and your reputation at risk.",
        ],
      },
      {
        heading: "What a Website Redesign Includes",
        body: "A redesign is more than a new colour scheme. We look at your whole website and improve what matters:",
        items: [
          "**Website audit.** We review design, speed, content, SEO and user behaviour to find what is working and what is not.",
          "**Modern visual design.** A fresh look aligned with your brand, with better layouts, typography and images.",
          "**Improved navigation and structure.** Simpler menus and page flow so visitors find answers quickly.",
          "**Mobile-responsive layout.** A design that works well on every screen size.",
          "**Speed optimisation.** Compressed images, cleaner code and better hosting setup for faster loading.",
          "**Content refresh.** Clearer, more persuasive text and stronger calls to action.",
          "**SEO protection.** We keep your valuable URLs, set up proper 301 redirects and preserve your search rankings.",
          "**Platform upgrade.** If needed, we move your site to WordPress so you can manage it easily.",
        ],
      },
      {
        heading: "Protecting Your SEO During a Redesign",
        body: "Many businesses worry that a redesign will make them lose their Google rankings. A careless redesign can do exactly that, which is why we handle SEO carefully. Before any change, we record your current pages, rankings and traffic. We keep your best-performing content, map old URLs to new ones with redirects, retain your titles and meta tags where they work well and check for errors after launch. The result is a website that looks better and is ready to rank higher, not one that starts over with Google.",
      },
      {
        heading: "Our Website Redesign Process",
        ordered: true,
        items: [
          "**Audit and goals.** We study your current website and agree on what the new one must achieve.",
          "**Strategy and sitemap.** We plan a cleaner structure and decide which content stays, changes or goes.",
          "**New design.** We prepare a modern design and refine it with your feedback.",
          "**Development and migration.** We build the new website and carefully move your content, images and data.",
          "**Testing.** We test speed, forms, links and mobile display on multiple devices and browsers.",
          "**Launch and monitoring.** We launch with redirects in place and monitor performance after going live.",
        ],
      },
      {
        heading: "Redesign for Different Industries",
        body: "We redesign websites for many types of businesses. For **interior design websites**, we refresh portfolios with larger visuals, stronger project stories and easier enquiry options. For clinics and hospitals, our **healthcare website design agency** approach improves trust, appointment booking and patient information. We also revamp websites for real estate, education, ecommerce, professional services and local businesses.",
      },
      {
        heading: "Website Redesign Price in India",
        body: "The cost of redesigning a website depends on its size, current platform, amount of content and the features you want. As a rough guide for website design India price:\n\n| Type of redesign | Best for |\n| --- | --- |\n| Basic refresh (up to 8 pages) | Small business websites |\n| Full redesign (10 to 20 pages) | Growing businesses |\n| Complete rebuild with new features | Larger or ecommerce websites |\n\nWe share a clear quote after reviewing your current website, so you know exactly what is included.\n\nSee our [pricing page](/pricing) for current plan prices.",
      },
      {
        heading: "Why Choose Us for Website Redesigning",
        items: [
          "Honest audit that tells you what really needs to change",
          "Careful SEO handling to protect your rankings",
          "Modern, fast and mobile-friendly results",
          "Clear pricing and timelines",
          "Support after launch",
        ],
      },
    ],
    benefits: [
      "A website that finally reflects your current business",
      "A redirect plan to protect your existing rankings",
      "Faster pages that keep visitors from leaving",
      "Easier content updates after relaunch",
    ],
    faqs: [
      {
        question: "How do I know I need a redesign?",
        answer: "Common signs are a poor mobile view, slow pages, outdated information and few enquiries.",
      },
      {
        question: "Will a redesign hurt my Google rankings?",
        answer:
          "The risk is low when it is done carefully. We map every old URL to its new page, keep important content and set up 301 redirects before launch.",
      },
      { question: "Can only some pages be redesigned?", answer: "Yes. The scope can cover key pages first." },
      {
        question: "Can you keep my existing content?",
        answer: "Yes. We can reuse, improve or rewrite your content, whatever serves your visitors and SEO best.",
      },
      {
        question: "How much does a website redesign cost?",
        answer: "Every redesign is different, so you get a custom quote after a free website review. See the [pricing](/pricing).",
      },
    ],
    cta: "Get Free Consultation",
    ctaTitle: "Ready to Refresh Your Website?",
    ctaDesc:
      "If your website is not performing the way it should, let us help. Send us your website link for a free review, and we will suggest the improvements that will make the biggest difference to your enquiries and sales.",
  },
  "mobile-responsive-designing": {
    title: "Mobile Responsive Designing",
    seoTitle: "Mobile Responsive Website Design in India | Website Designer in India",
    seoDesc:
      "Get a mobile responsive website that looks and works perfectly on every phone, tablet and desktop. Fast, SEO-friendly design from a trusted website designer in India.",
    h1: "Mobile Responsive Website Designing for Every Screen",
    intro:
      "Today, most people visit websites on their mobile phones. They check your services on the go, compare prices while shopping and look up your address before visiting. If your website is hard to read or use on a small screen, they will leave and choose a competitor whose site works better. Our mobile responsive designing service makes sure your website looks sharp and works smoothly on every device, from small smartphones to large desktop monitors.\n\nAs a website designer serving clients across India, we build every website with mobile users in mind from the very first sketch.",
    sections: [
      {
        heading: "What Is a Mobile Responsive Website?",
        body: "A responsive website automatically adjusts its layout, images, text and menus to fit the screen it is viewed on. Instead of building separate sites for phones and computers, one responsive website adapts itself. Text stays readable without zooming, buttons are easy to tap, images resize properly and the page never needs sideways scrolling. Visitors get a comfortable experience whatever device they use.",
      },
      {
        heading: "Why Mobile Responsive Design Matters",
        items: [
          "**Better user experience.** Visitors stay longer and explore more when a site is easy to use on their phone.",
          "**Higher Google rankings.** Google uses the mobile version of your website for indexing and ranking, so a poor mobile experience can hurt your visibility.",
          "**More enquiries and sales.** Easy tap-to-call buttons, short forms and quick checkout reduce drop-offs.",
          "**Lower bounce rate.** People do not leave because the page is hard to read or slow to load.",
          "**Easier maintenance.** One website to update instead of separate desktop and mobile versions.",
          "**A stronger brand image.** A site that works everywhere shows you are modern and professional.",
        ],
      },
      {
        heading: "Our Mobile Responsive Designing Services",
        items: [
          "**Mobile-first design.** We design for the smallest screen first, then scale up to tablets and desktops, so the essentials always come first.",
          "**Flexible layouts and images.** Grids, fonts and images that resize smoothly across all screen sizes.",
          "**Touch-friendly navigation.** Clear menus, properly sized buttons and simple forms that are easy to use with a thumb.",
          "**Speed optimisation for mobile networks.** Compressed images, lightweight code and caching so pages load fast even on slower connections.",
          "**Cross-device and cross-browser testing.** We test on popular phones, tablets and browsers, including Chrome, Safari and Firefox.",
          "**Responsive redesign of existing websites.** We convert old, desktop-only sites into modern responsive ones.",
          "**Mobile-friendly WordPress themes and custom layouts.** Easy for you to manage and update.",
        ],
      },
      {
        heading: "Mobile Responsive WordPress Website Design",
        body: "As a WordPress website design company in India, we build responsive WordPress websites that are fast, secure and simple to manage. Whether you need a business site, a blog or an online store, we create layouts that adapt beautifully to every screen. You can edit your content yourself, and your pages stay consistent and professional on every device.",
      },
      {
        heading: "Responsive Design for Different Industries",
        body: "Every industry has its own mobile needs. **Interior design websites** need large, beautiful galleries that load quickly and look stunning on phones, because clients often browse portfolios on their mobiles. As a **healthcare website design agency**, we create mobile-friendly clinic and hospital websites with one-tap calling, easy appointment booking and clear service information for patients who need help quickly. For retail and ecommerce, we build smooth mobile shopping and checkout experiences. We also serve real estate, education, restaurants and local services.",
      },
      {
        heading: "Our Mobile Responsive Design Process",
        ordered: true,
        items: [
          "**Understanding your audience.** We study who visits your website and on which devices.",
          "**Mobile-first planning.** We plan content and layout for small screens first.",
          "**Design and prototype.** We create designs for mobile, tablet and desktop and share them for your approval.",
          "**Development.** We build clean, flexible code that adapts to every screen.",
          "**Device testing.** We test on real devices and browsers and fix issues before launch.",
          "**Launch and support.** We take your site live and remain available for updates.",
        ],
      },
      {
        heading: "Mobile Responsive Website Design India Price",
        body: "Website design India price for a responsive website depends on the number of pages and features. Responsive design is included in all our new website packages. For existing websites that need to be made mobile-friendly, the approximate cost is below.\n\n| Service | Best for |\n| --- | --- |\n| Mobile-friendly upgrade (up to 8 pages) | Small business websites |\n| Full responsive redesign (10 to 20 pages) | Growing businesses |\n| Responsive ecommerce website | Online stores |\n\nExact pricing depends on your current website and requirements. We share a clear quote after a free review.\n\nSee our [pricing page](/pricing) for current plan prices.",
      },
      {
        heading: "Why Choose Us for Mobile Responsive Designing",
        items: [
          "Mobile-first approach on every project",
          "Tested on real devices and browsers",
          "SEO-ready, fast-loading websites",
          "Transparent pricing and timelines",
          "Friendly support in Hindi and English",
        ],
      },
    ],
    benefits: [
      "A mobile version ready for Google's mobile-first indexing",
      "A site that is easier to use on a phone",
      "Call and WhatsApp buttons that are easy to tap",
      "One website that works everywhere",
    ],
    faqs: [
      { question: "Is a separate mobile site needed?", answer: "No. One responsive website serves all screen sizes." },
      {
        question: "Can my current site be made responsive?",
        answer:
          "Often yes. We review your current code first. Older sites may be easier to rebuild, and we recommend that only if it is more cost-effective.",
      },
      {
        question: "Does mobile design affect SEO?",
        answer: "Google primarily uses the mobile version of a page for indexing, so it matters.",
      },
      {
        question: "Which devices do you test on?",
        answer: "Real Android phones and iPhones in common sizes, plus tablets and the main desktop browsers.",
      },
    ],
    cta: "Get Free Consultation",
    ctaTitle: "Make Your Website Work on Every Screen",
    ctaDesc:
      "Is your website difficult to use on mobile? Contact us today for a free review. We will check how your site performs on phones and tablets and suggest the best way to make it fast, responsive and ready to bring you more customers.",
  },

  // ---------------------------------------------------------------- Website Development
  "wordpress-website-development": {
    title: "WordPress Website Development",
    seoTitle: "WordPress Development Company in India | Meta Web Studio",
    seoDesc:
      "WordPress development company in India for editable, mobile-friendly business websites, WooCommerce stores and custom plugins. Get a free quote.",
    h1: "WordPress Development Company in India for Easy-to-Manage Sites",
    intro:
      "Meta Web Studio is a WordPress development company in India. We build websites where you can update text, images and posts yourself, without code, and you talk directly to the people building your site.",
    sections: [
      {
        heading: "What's included",
        items: ["Custom design", "Elementor setup", "Plugin setup for forms, SEO and speed", "Handover guidance for editing"],
      },
      {
        heading: "What we build with WordPress",
        body: "Company websites, service sites, blogs, landing pages, membership and booking features, and WooCommerce stores. We also handle migrations, speed tuning and security hardening. Need a store? See [eCommerce website development](/services/website-development/ecommerce-website-development) and our guide to [eCommerce website cost in India](/blog/ecommerce-website-development-cost-india). We also use it for [clinic website design](/industries/clinic-website-design) and [real estate website design](/industries/real-estate-website-design). Unsure whether WordPress is right? Read [WordPress vs Next.js for business](/blog/wordpress-vs-nextjs-for-business).",
        items: [
          "Custom WordPress websites with Elementor or custom themes",
          "Custom plugin development for features you cannot get off the shelf",
          "WooCommerce stores",
          "Speed optimisation and security hardening",
          "API integrations with CRMs, payment gateways and booking tools",
          "Migration from other platforms or hosts",
        ],
      },
      {
        heading: "Why WordPress",
        body: "WordPress powers a large share of business websites because it is flexible and easy to manage. You control your content, there is no per-month platform fee, and thousands of integrations are available.",
      },
      {
        heading: "Keeping WordPress fast and tidy",
        body: "Too many plugins and heavy themes slow a site down. We install only what the site needs, optimise images and caching, and plan updates carefully. Every page is structured for SEO, so the site stays fast as it grows. This is one of our [website development services](/services/website-development).",
      },
      {
        heading: "Working with a WordPress web development company online",
        body: "We serve businesses in Noida, Delhi NCR and all India. Calls, design reviews and updates happen by phone, WhatsApp and video call, so your city does not matter. Scope, price and timeline are agreed in writing before we start, and you get full ownership of the website at handover.",
      },
    ],
    benefits: [
      "Update your website without calling a developer",
      "A huge plugin ecosystem when you need new features",
      "Strong SEO foundations",
      "Lower long-term running cost",
    ],
    faqs: [
      {
        question: "What does a WordPress website cost?",
        answer: `Your quote depends on the number of pages, the design and the features, such as an online store with WooCommerce. See our [website design prices](/pricing) or the guide to [WordPress website development cost in India](/blog/website-development-cost-india).`,
      },
      {
        question: "Can I edit the website myself?",
        answer: "Yes. That is one of the main reasons to choose WordPress, and we provide a short training video.",
      },
      {
        question: "Can you move my old site to WordPress?",
        answer: "Yes, with a plan for content and redirects, so your URLs and content are preserved.",
      },
      {
        question: "Is WordPress good for SEO?",
        answer:
          "Yes, when built properly with clean code, fast hosting and good structure. Learn more about our [SEO services](/services/digital-marketing/search-engine-optimization).",
      },
      { question: "Can you convert my Figma design to WordPress?", answer: "Yes. We match your design closely and make it fully responsive." },
    ],
    cta: "Get a Free Quote",
  },
  "php-website-development": {
    title: "PHP Website Development",
    seoTitle: "PHP Website Development Company | Meta Web Studio",
    seoDesc:
      "PHP website development company for custom features, admin panels and integrations, plus fixes for existing PHP sites. Request a quote.",
    h1: "PHP Website Development Company for Custom Requirements",
    intro:
      "Some businesses need more than a ready-made theme: a booking flow, a member area or a connection with another system. As a PHP website development company, we build these features around the way you work.",
    sections: [
      {
        heading: "What's included",
        items: [
          "Custom modules and admin panels",
          "Database design",
          "API and third-party integrations",
          "Bug fixing and upgrades for existing sites",
        ],
      },
      {
        heading: "Typical PHP projects",
        items: [
          "Customer or vendor portals",
          "Booking and appointment systems",
          "Membership and login-based websites",
          "Custom admin dashboards",
          "Directory and listing websites",
        ],
      },
      {
        heading: "Looking after older PHP code",
        body: "Outdated PHP versions can cause errors and security gaps. A review shows what needs upgrading, and changes are tested before they go live.",
      },
      {
        heading: "Technology and security",
        body: "We work with PHP, Laravel, MySQL and REST APIs. Server-side input validation, protection against SQL injection and cross-site scripting, and secure password handling are part of the build.",
      },
      {
        heading: "PHP or something simpler?",
        body: "If you mainly need pages you can edit yourself, [WordPress website development](/services/website-development/wordpress-website-development) is usually faster and cheaper. If you need to manage leads and teams, look at [CRM software development](/services/website-development/crm-software-development). Our guide to [website development cost in India](/blog/website-development-cost-india) explains what changes the price. See all our [website development services](/services/website-development).",
      },
    ],
    benefits: [
      "A web application built around your workflow",
      "PHP hosting is widely available",
      "Code you own and can extend later",
      "A structure that can take new features as you grow",
    ],
    faqs: [
      {
        question: "Can you fix my existing PHP website?",
        answer:
          "Yes, after checking the code and hosting. We fix urgent issues first, then can offer monthly maintenance and upgrades.",
      },
      {
        question: "Is PHP still a good choice?",
        answer: "It remains widely used and well supported by hosting providers.",
      },
      { question: "Can it connect to third-party tools?", answer: "Yes, where the tool offers an API." },
      {
        question: "Will I get the source code?",
        answer: "Yes. Once the project is paid in full, you own the complete source code and database.",
      },
      {
        question: "How much does a custom PHP web app cost?",
        answer:
          "The price depends on the modules and integrations you need. You get a fixed quote once the scope is clear. See the [pricing page](/pricing) for our plans.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "ecommerce-website-development": {
    title: "eCommerce Website Development",
    seoTitle: "eCommerce Website Development Company in India",
    seoDesc:
      "eCommerce website development company in India for online stores with catalogue, cart, UPI payments and order management. Get a free quote.",
    h1: "eCommerce Website Development Company in India for Online Stores",
    intro:
      "Meta Web Studio is an eCommerce website development company in India. We build online stores that take orders reliably, and you talk directly to the people building yours.",
    sections: [
      {
        heading: "What's included",
        body: "**Custom eCommerce development** for features that off-the-shelf themes cannot do. **WooCommerce stores** on [WordPress](/services/website-development/wordpress-website-development) that you can manage yourself. **Payment and UPI setup** with Indian payment gateways. **Shipping and inventory integrations**, order management and customer accounts. **Admin and reporting tools**, including a custom [CRM](/services/website-development/crm-software-development) when you need to track leads and repeat customers.",
        items: [
          "Product catalogue and categories, with variants, filters and search",
          "Cart, checkout and payment gateways: Razorpay, PayU, Stripe, PayPal, UPI and cash on delivery",
          "Shipping and courier integration",
          "Order, stock and inventory management",
          "Coupons, discounts and abandoned cart emails",
          "GST invoices and tax settings",
        ],
      },
      {
        heading: "Plan the store before building it",
        body: "Product count, variants, delivery areas, payment options and returns all affect the build. Listing them early keeps the quote and timeline realistic.",
      },
      {
        heading: "From store design to sales growth",
        body: "A store sells when it is easy to use and easy to find. Our [eCommerce website designing](/services/website-designing/ecommerce-website-designing) work plans product pages and checkout for conversions. After launch, our [SEO service](/services/digital-marketing/search-engine-optimization) helps shoppers find you on Google and our [Meta Ads service](/services/digital-marketing/meta-ads-lead-generation) brings traffic from Facebook and Instagram. See an example in our [LuxeCart fashion store concept project](/portfolio/luxecart-fashion-store).",
      },
      {
        heading: "How we build your online store",
        ordered: true,
        items: [
          { title: "Plan", desc: "Goals, products, payment and shipping needs." },
          { title: "Design", desc: "Product, category, cart and checkout layouts." },
          { title: "Build", desc: "Development and integrations in stages, with demos." },
          { title: "Launch and support", desc: "Testing, go-live and post-launch help." },
        ],
      },
      {
        heading: "Which platform should I choose?",
        body: "WooCommerce suits businesses that want full control and no platform fee. Shopify suits teams that want a simple managed setup. Custom builds suit unique business models. We recommend one after understanding your catalogue and budget.",
      },
    ],
    benefits: [
      "Start selling online with a reliable store",
      "A simple checkout with the payment options your customers use",
      "Less manual work for orders, shipping and invoices",
      "A store that can grow with your catalogue",
    ],
    faqs: [
      {
        question: "How much does eCommerce website development cost in India?",
        answer:
          "The number of products, custom features and integrations change the price, and you get a fixed quote before work starts. Read our full guide to [eCommerce website development cost in India](/blog/ecommerce-website-development-cost-india) or see the [pricing](/pricing).",
      },
      {
        question: "Which payment methods can be added?",
        answer:
          "UPI, cards, net banking and cash on delivery. Online payments are usually handled through a payment gateway, subject to its approval.",
      },
      {
        question: "Which platform do you build online stores on?",
        answer:
          "Commonly WooCommerce on WordPress or Shopify, and a custom build for unique business models. We choose based on your catalogue, budget and how you want to manage the store.",
      },
      {
        question: "How long does it take to build an online store?",
        answer:
          "Usually 6 to 12 weeks, depending on catalogue size, custom features and how quickly content is ready. We confirm the timeline in writing.",
      },
      {
        question: "Are you an eCommerce development company near me?",
        answer: "We work with clients across India, over calls, WhatsApp and video meetings.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "crm-software-development": {
    title: "CRM Software Development",
    seoTitle: "Custom CRM Development Company | Meta Web Studio",
    seoDesc:
      "Custom CRM development company for managing leads, follow-ups and customers in one place. Tell us your workflow and get a quote.",
    h1: "Custom CRM Development Company for Your Sales Workflow",
    intro:
      "Leads scattered across spreadsheets and chats are easy to miss. As a custom CRM development company, we build software that keeps enquiries, follow-ups and customer records together, and follows the way your team works.",
    sections: [
      {
        heading: "What's included",
        body: "The modules depend on your process. A custom CRM can include:",
        items: [
          "Lead capture from website forms, WhatsApp and ads",
          "Lead stages, assignment and status tracking",
          "Follow-up reminders",
          "Customer profiles with notes and document upload",
          "User roles and permissions for admins, managers and staff",
          "Call logs and activity history",
          "Payout, commission or invoice tracking",
          "Dashboards, reports and data export",
        ],
      },
      {
        heading: "Custom or ready-made?",
        body: "A ready-made CRM is often cheaper to start with. Custom software makes sense when your process does not fit one, or per-user fees keep growing.",
      },
      {
        heading: "Who it is for",
        body: "Finance and loan agents, real estate teams (see [real estate website design](/industries/real-estate-website-design)), education consultants, agencies and any business with a repeatable sales process.",
      },
      {
        heading: "How we build",
        body: "Requirement workshop, prototype for your approval, phased development, then training and support. You can start with core features and add modules later. Our guide to [website development cost in India](/blog/website-development-cost-india) explains how custom work is priced.",
      },
      {
        heading: "Connect your CRM to your marketing",
        body: "A CRM works best when leads flow in automatically. We can connect it to your website forms, [Meta Ads lead campaigns](/services/digital-marketing/meta-ads-lead-generation) and [Google Ads](/services/digital-marketing/google-adwords-ppc). CRM projects are part of our [website development services](/services/website-development), alongside custom [PHP development](/services/website-development/php-website-development).",
      },
    ],
    benefits: [
      "Leads in one place instead of spreadsheets and chats",
      "Reminders so follow-ups are not forgotten",
      "A clear view of your sales pipeline",
      "A system that matches your process, not the other way round",
    ],
    faqs: [
      {
        question: "Can website enquiries go into the CRM?",
        answer: "Yes. Forms can create leads automatically.",
      },
      {
        question: "Can the CRM be built in stages?",
        answer: "Yes. Start with leads and follow-ups, then add features.",
      },
      {
        question: "Why build a custom CRM instead of using an off-the-shelf tool?",
        answer:
          "A custom CRM fits your workflow, has no per-user subscription fees and can connect with the systems you already use, where they offer an API.",
      },
      {
        question: "Is my CRM data secure?",
        answer:
          "We use role-based access, encrypted connections and regular backups to protect it, and you own all the data.",
      },
      {
        question: "How much does a custom CRM cost?",
        answer:
          "The price depends on the modules, users and integrations you need. You get a fixed quote once the scope is clear. See the [pricing page](/pricing) for our plans.",
      },
    ],
    cta: "Get a Free Quote",
  },

  // ---------------------------------------------------------------- Graphics Designing
  "logo-designing": {
    title: "Logo Designing",
    seoTitle: "Logo Design Services for Small Business | Meta Web Studio",
    seoDesc:
      "Logo design services for new and growing businesses, with versions for web, print and social media. Request a quote.",
    h1: "Logo Design Services for Small Businesses",
    intro:
      "A logo appears on your website, invoices, signboard and profile pictures, so it has to stay clear at every size. With our logo design services, you get original concepts based on your business and audience, not stock templates.",
    sections: [
      {
        heading: "What's included",
        items: [
          "3 original logo concepts based on your business",
          "Feedback and refinement on the concept you choose",
          "Colour and black-and-white versions",
          "Final files in PNG, SVG and PDF, with a transparent background",
          "A one-page brand guide with colours and fonts",
        ],
      },
      {
        heading: "Simple logos travel further",
        body: "Fine detail disappears on a small screen. A clean shape and readable lettering work better across uses.",
      },
      {
        heading: "Our logo design process",
        items: [
          "Short questionnaire",
          "Research on your industry and competitors",
          "Sketches",
          "Digital concepts",
          "Feedback and final delivery",
        ],
        ordered: true,
      },
      { heading: "Timeline", body: "5 to 7 working days." },
      {
        heading: "Use your new logo everywhere",
        body: "Once your logo is ready, carry it into a matching [company brochure](/services/graphics-designing/pdf-brochure-design), [social media posts](/services/graphics-designing/social-media-post-design) and a new [website](/services/website-designing). Our [website design checklist](/blog/high-converting-website-design-checklist) shows how branding fits into a page. See our [Veloce EV brand identity concept project](/portfolio/veloce-ev-brand-identity), and more sample designs in our [portfolio](/portfolio).",
      },
    ],
    benefits: [
      "A clear mark that is easier to recognise",
      "A professional look from the first impression",
      "Consistent visuals across website, print and social",
      "Full ownership of the final logo",
    ],
    faqs: [
      {
        question: "Can you refresh my current logo?",
        answer: "Yes, keeping the parts customers recognise.",
      },
      {
        question: "How many changes are included?",
        answer: "You get 3 concepts first. Revision rounds on the concept you choose are agreed in the quote.",
      },
      {
        question: "Do I get editable files?",
        answer:
          "You receive an SVG, which is an editable vector file, along with PNG and PDF. If you need another format, mention it before the quote so it can be included.",
      },
      {
        question: "Do I own the copyright to my logo?",
        answer: "Yes. After final payment, the logo and its final files are fully yours.",
      },
      {
        question: "How much does a logo cost?",
        answer:
          "A logo with brand kit includes 3 concepts and all final files. See the [pricing page](/pricing) for the current price.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "pdf-brochure-design": {
    title: "PDF Brochure Design",
    seoTitle: "PDF Brochure Design Services | Meta Web Studio",
    seoDesc:
      "Brochure design services for company profiles, service lists and product catalogues that are easy to share or print. Get a quote.",
    h1: "PDF Brochure Design Services for Sharing and Printing",
    intro:
      "A brochure lets a customer understand your offer at their own pace and forward it to others. Our brochure design services give you a clean, easy-to-read PDF that you can email, share on WhatsApp or print for meetings.",
    sections: [
      {
        heading: "What's included",
        items: [
          "Page structure and layout",
          "Service and product sections",
          "Readable type and clear images",
          "Files sized for WhatsApp, email or print",
        ],
      },
      {
        heading: "What we design",
        items: [
          "Company profiles and capability decks",
          "Product and service brochures",
          "Catalogues and price lists",
          "Event and program brochures",
          "Real estate and project brochures, to go with [real estate website design](/industries/real-estate-website-design)",
        ],
      },
      {
        heading: "Built to be read on a phone",
        body: "Many PDFs are opened on mobile. Short sections and larger type keep them readable.",
      },
      {
        heading: "Formats",
        body: "Digital PDF optimised for small file size, and print-ready PDF with bleed and crop marks.",
      },
      {
        heading: "What we need from you",
        body: "Your text, logo, product images and any brand colours. If you do not have copy ready, we can help write it.",
      },
      {
        heading: "Keep your brand consistent",
        body: "Brochures look best when they match the rest of your brand, including your website. Our [website design checklist](/blog/high-converting-website-design-checklist) helps you keep the same message in both. Start with a [logo and brand kit](/services/graphics-designing/logo-designing), reuse the same style in [social media posts](/services/graphics-designing/social-media-post-design), and see all our [graphic design services](/services/graphics-designing).",
      },
    ],
    benefits: [
      "A professional document for meetings, tenders and pitches",
      "Easy to share on WhatsApp and email",
      "Consistent brand presentation across all material",
      "Clear information customers can read at their own pace",
    ],
    faqs: [
      {
        question: "Who provides the text?",
        answer:
          "You share the facts and the layout organises them. If your copy is not ready, we can help write it from a short call and your existing material.",
      },
      {
        question: "Can it be printed?",
        answer:
          "Yes, if print size and bleed are planned from the start. You get a print-ready PDF with bleed and crop marks, plus a lighter PDF for email and WhatsApp.",
      },
      {
        question: "Can I update it later?",
        answer: "Changes can be requested when your services or prices change.",
      },
      {
        question: "How many pages can a brochure have?",
        answer: "Anything from a single-page flyer to a 40+ page catalogue. Pricing depends on page count.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "social-media-post-design": {
    title: "Social Media Post Design",
    seoTitle: "Social Media Post Design Services | Meta Web Studio",
    seoDesc:
      "Social media post design services for Instagram, Facebook and LinkedIn, made to match your brand. Ask for a quote.",
    h1: "Social Media Post Design Services That Match Your Brand",
    intro:
      "Regular, recognisable posts help people remember what you do. Our social media post design services give you on-brand graphics that are clear at a glance, even when someone is scrolling fast.",
    sections: [
      {
        heading: "What's included",
        items: [
          "Post templates in your brand style",
          "Offer, service and festival creatives",
          "Carousels for tips, services and case studies",
          "Instagram Stories and Reels covers",
          "LinkedIn banners and post graphics",
          "Facebook and YouTube cover images",
          "Sizes for each platform",
        ],
      },
      {
        heading: "One idea per post",
        body: "A clear headline, one image and one action are easier to take in than a crowded graphic.",
      },
      {
        heading: "Monthly packages",
        body: "Choose a set number of designs each month, delivered on a content calendar so you always know what is coming next.",
      },
      {
        heading: "Designs that support your marketing",
        body: "Want the posts planned and published too? See [social media marketing](/services/digital-marketing/social-media-marketing). Running ads? We design creatives for [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation). Posting links to your website? Check it against our [website design checklist](/blog/high-converting-website-design-checklist). No logo yet? Start with [logo designing](/services/graphics-designing/logo-designing). See all our [graphic design services](/services/graphics-designing).",
      },
    ],
    benefits: [
      "Posts people can recognise as yours",
      "A consistent brand presence without an in-house designer",
      "Creatives you can also use in paid ads",
      "Designs planned on a monthly calendar",
    ],
    faqs: [
      {
        question: "Do you also publish the posts?",
        answer:
          "Publishing and management come under our [social media marketing](/services/digital-marketing/social-media-marketing) service.",
      },
      { question: "Can I get reusable templates?", answer: "Yes, this can be included." },
      {
        question: "Are captions included?",
        answer:
          "Captions and hashtags are part of our [social media marketing](/services/digital-marketing/social-media-marketing) service. If you only need designs but want captions too, say so while requesting the quote.",
      },
      {
        question: "Which sizes do you design for?",
        answer:
          "Feed posts, carousels, stories and covers in the right size for Instagram, Facebook, LinkedIn and YouTube.",
      },
      {
        question: "Can the designs match my brand?",
        answer: "Yes. We use your logo, colours and fonts so every post looks consistent.",
      },
    ],
    cta: "Get a Free Quote",
  },

  // ---------------------------------------------------------------- Mobile App Development
  "android-app-development": {
    title: "Android App Development",
    seoTitle: "Android App Development Company | Meta Web Studio",
    seoDesc:
      "Android app development company for businesses, from screen planning to testing and Google Play submission. Get a quote.",
    h1: "Android App Development Company for Your Business",
    intro:
      "Android runs on a wide range of phones, so an app has to behave well on different screens and hardware. As an Android app development company, we plan, design and build apps with that in mind.",
    sections: [
      {
        heading: "What's included",
        items: [
          "User flow and screen design",
          "Development with Kotlin or cross-platform tools",
          "Backend, database, admin panel and API connection",
          "Push notifications and payment integration",
          "Testing on real devices and varied screen sizes",
          "Google Play listing and submission support",
        ],
      },
      {
        heading: "Types of apps",
        body: "Business and service apps, booking and delivery apps, eCommerce apps, learning apps, and internal tools for staff or field teams.",
      },
      {
        heading: "Preparing for Google Play",
        body: "You need a developer account, a privacy policy, screenshots and a description. Google reviews the app before it goes live.",
      },
      { heading: "After launch", body: "Bug fixes, OS updates and new features are available under a support plan." },
      {
        heading: "Android, iPhone or both",
        body: "You can launch on Android first, then add [iOS app development](/services/mobile-app-development/ios-app-development). Not sure you need an app yet? Compare it with a website in our guide to [website development cost in India](/blog/website-development-cost-india). See all our [mobile app development services](/services/mobile-app-development), our [SwiftRide mobility app concept project](/portfolio/swiftride-mobility-app), and how [digital marketing](/services/digital-marketing) can help you reach your first users.",
      },
    ],
    benefits: [
      "Reach customers on India's most used phone platform",
      "Stay in touch through push notifications",
      "A structure ready for new features",
      "Analytics to understand how people use the app",
    ],
    faqs: [
      { question: "Who owns the Play account?", answer: "It is best created in your business's own name." },
      { question: "Can it work with my website data?", answer: "Yes, through an API." },
      {
        question: "How much does an Android app cost?",
        answer:
          "The cost depends on features and integrations, and covers UI design, development and store publishing. See the [pricing page](/pricing) for our plans.",
      },
      {
        question: "Will you publish the app on the Play Store?",
        answer:
          "Yes. We prepare the listing, assets and builds and handle the submission. Google makes the final decision on approval.",
      },
      {
        question: "Can the same app also run on iPhone?",
        answer:
          "A cross-platform build can serve Android and iPhone from one codebase, depending on the features. We advise which option fits your budget and goals.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "ios-app-development": {
    title: "iOS App Development",
    seoTitle: "iOS App Development Company | Meta Web Studio",
    seoDesc:
      "iOS app development company for iPhone apps with clear screens, proper testing and App Store submission support. Request a quote.",
    h1: "iOS App Development Company for iPhone Apps",
    intro:
      "iPhone users expect apps that feel natural on their device, with simple navigation and clear permissions. As an iOS app development company, we build apps around Apple's design guidelines.",
    sections: [
      {
        heading: "What's included",
        items: [
          "Screens that follow iOS patterns",
          "Development with Swift or cross-platform tools",
          "Secure login, payments and push notifications",
          "Backend and API connection",
          "Device testing and TestFlight builds before launch",
          "App Store submission support",
        ],
      },
      {
        heading: "Preparing for App Store review",
        body: "Apple checks functionality, privacy details and store information. Planning for these early helps avoid delays.",
      },
      {
        heading: "One app for both platforms?",
        body: "If your budget is tight, a cross-platform app can serve Android and iPhone from one codebase. We will advise on the best option for your goal. iPad layouts can be added to the scope if you need them.\n\nSee [Android app development](/services/mobile-app-development/android-app-development) and all our [mobile app development services](/services/mobile-app-development). Need an admin panel or website for the app? See [website development](/services/website-development) and our guide to [website development cost in India](/blog/website-development-cost-india).",
      },
    ],
    benefits: [
      "Reach customers who use an iPhone",
      "Screens that feel familiar to iOS users",
      "Store review planned for from the start",
      "Updates available as iOS changes",
    ],
    faqs: [
      {
        question: "Do I need an Apple developer account?",
        answer:
          "Yes, and it has an annual fee paid to Apple. The app is published under your own account, and we help you set it up.",
      },
      { question: "Can you make an Android version too?", answer: "Yes, it can be planned together." },
      { question: "How are updates released?", answer: "Each update goes through Apple's review." },
      {
        question: "How long does App Store approval take?",
        answer:
          "Often a few days, but the timing is up to Apple. We prepare the listing carefully to reduce the chance of rejection.",
      },
      {
        question: "How much does an iOS app cost?",
        answer:
          "The cost depends on features and integrations, and covers design, development and App Store publishing. See the [pricing page](/pricing) for our plans.",
      },
    ],
    cta: "Get a Free Quote",
  },

  // ---------------------------------------------------------------- Digital Marketing
  "search-engine-optimization": {
    title: "Search Engine Optimization (SEO)",
    seoTitle: "SEO Services in India for Small Business | Meta Web Studio",
    seoDesc:
      "SEO services in India for small businesses: technical fixes, on-page SEO, content and local search. No ranking promises, clear work. Get a quote.",
    h1: "SEO Services in India to Help Customers Find You",
    intro:
      "When people search for what you sell, your business should have a fair chance to appear. Our SEO services in India make your website easier for Google to read and easier for customers to choose.",
    sections: [
      {
        heading: "What's included",
        body: "**Website and technical audit:** site speed, crawlability, indexing, mobile usability, schema markup and fixing errors that block rankings.\n\n**Keyword research and on-page SEO:** page mapping, titles, headings, meta descriptions, internal links and content improvements for each page.\n\n**Content SEO:** service pages, blog posts and FAQs written around what your customers search.\n\n**Local SEO:** Google Business Profile, local citations and consistent name, address and phone details, which matter a lot for \"near me\" and city-name searches.\n\n**Link building:** links from other websites that help search engines trust your site.\n\n**Reporting:** a clear monthly report on rankings, traffic and enquiries.",
      },
      {
        heading: "What the first months look like",
        body: "Problems that block indexing are fixed first. Key pages are improved next, followed by content. Search Console data then guides what to change.\n\nSEO is a long-term channel. It usually takes months, depending on competition and your site's current state. Read our [AI SEO and GEO guide](/blog/ai-seo-geo-optimization-guide) to see how search is changing.",
      },
      {
        heading: "Our SEO process",
        ordered: true,
        items: [
          { title: "Audit", desc: "We check your site for technical and content issues." },
          { title: "Keyword plan", desc: "We pick terms that match buying intent, not just high volume." },
          { title: "Fix and optimize", desc: "We implement changes page by page." },
          { title: "Publish and link", desc: "We add content and strengthen [internal linking](/blog/high-converting-website-design-checklist)." },
          { title: "Track and improve", desc: "We review results monthly and adjust." },
        ],
      },
      {
        heading: "SEO plus the rest of your marketing",
        body: "SEO works best with a fast, well-built site. Our [website development](/services/website-development) work can fix technical problems, and a planned [website redesign](/services/website-designing/website-redesigning) can protect the rankings you already have. Our [AI SEO and GEO service](/services/digital-marketing/ai-seo-geo-optimization) helps you appear in AI-generated answers too. Clinics and property businesses need pages planned for local search, which we cover in [clinic website design](/industries/clinic-website-design) and [real estate website design](/industries/real-estate-website-design). For quicker leads while SEO builds, add [Google Ads](/services/digital-marketing/google-adwords-ppc). See all our [digital marketing services](/services/digital-marketing).",
      },
    ],
    benefits: [
      "Steady leads without paying for every click",
      "Higher visibility for high-intent searches",
      "Results that build up over time",
      "Clear reports showing rankings, traffic and enquiries",
    ],
    faqs: [
      {
        question: "How much do SEO services cost?",
        answer:
          "SEO is priced monthly, depending on your industry, competition and the number of pages to work on. After a free audit we share a clear scope and price. Compare the plans on our [pricing page](/pricing).",
      },
      {
        question: "How long does SEO take?",
        answer: "It usually takes months, depending on competition and your site's current state.",
      },
      {
        question: "Can you guarantee first position?",
        answer: "No one can honestly guarantee it. We focus on the work that moves rankings and share monthly progress.",
      },
      {
        question: "Do you handle eCommerce SEO?",
        answer: "Yes. Category pages, product pages and technical issues can all be worked on.",
      },
      {
        question: "Do you offer local SEO?",
        answer: "Yes. We set up and optimize your Google Business Profile and local signals so nearby customers find you.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "ai-seo-geo-optimization": {
    title: "AI SEO & GEO Optimization",
    seoTitle: "AI SEO Services and GEO Optimization | Meta Web Studio",
    seoDesc:
      "AI SEO services and GEO optimization to make your content clear for search engines and AI answer tools. Ask for a review.",
    h1: "AI SEO Services and Generative Engine Optimization",
    intro:
      "People now ask AI tools for recommendations as well as searching. Our AI SEO services make your content clear, factual and well structured, so these systems have something reliable to read.",
    sections: [
      {
        heading: "What's included",
        items: [
          "Key pages structured around real customer questions, with clear answers",
          "Schema markup that matches the page: business, services and FAQs",
          "Consistent business details, profiles and mentions across the web",
          "Strong \"about\" and expertise pages, plus content on your main topics",
          "Checks for how AI tools describe your brand, and fixes for gaps",
        ],
      },
      {
        heading: "Built on solid SEO",
        body: "GEO does not replace [SEO](/services/digital-marketing/search-engine-optimization). A page that cannot be crawled or trusted is unlikely to be picked up by either, so we usually start there.",
      },
      {
        heading: "Who this is for",
        body: "Service businesses, clinics, agencies, eCommerce brands and B2B companies that want AI tools to understand what they offer. Read our [AI SEO and GEO guide](/blog/ai-seo-geo-optimization-guide) for a deeper look.\n\nSchema and site speed often need developer work, which our [website development](/services/website-development) service handles. See all our [digital marketing services](/services/digital-marketing).",
      },
    ],
    benefits: [
      "Content that AI answer tools can read and refer to",
      "Work that supports your regular SEO too",
      "Consistent business details across the web",
      "A clearer picture of how AI tools describe your brand",
    ],
    faqs: [
      {
        question: "Can you guarantee mentions in AI answers?",
        answer:
          "No. No one controls what these tools say. We improve the signals that make your business easier to understand and cite.",
      },
      {
        question: "What is GEO?",
        answer: "Generative engine optimisation: improving content so AI answer tools can understand and refer to it.",
      },
      {
        question: "Is it only for large brands?",
        answer: "No. Small businesses with specific expertise can benefit too.",
      },
      {
        question: "Is GEO different from SEO?",
        answer:
          "They overlap. Good SEO supports GEO, but GEO adds structured, answer-first content and stronger brand signals.",
      },
      {
        question: "How do you measure AI search visibility?",
        answer:
          "We ask the main AI tools the questions your customers ask, note whether and how your brand appears, and report changes monthly.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "google-adwords-ppc": {
    title: "Google Ads (PPC)",
    seoTitle: "Google Ads Management Services | Meta Web Studio",
    seoDesc:
      "Google Ads management services with keyword targeting, ad writing and conversion tracking to control your spend. Get a quote.",
    h1: "Google Ads Management Services (PPC)",
    intro:
      "Search ads put your offer in front of people who are already looking for it, and you pay when they click. Our Google Ads management services are planned around cost per enquiry, not just clicks.",
    sections: [
      {
        heading: "What's included",
        items: [
          "Account, campaign and keyword setup",
          "Ad copy",
          "Negative keywords, bid and budget optimisation",
          "Display and remarketing campaigns",
          "Shopping campaigns for online stores",
          "Call and form conversion tracking",
          "Landing page recommendations",
          "Monthly reporting",
        ],
      },
      {
        heading: "Spend less on the wrong clicks",
        body: "Reviewing search terms and blocking irrelevant ones keeps the budget on people more likely to enquire.",
      },
      {
        heading: "Our Google Ads process",
        items: [
          "Goal and budget setting",
          "Account setup with tracking",
          "Launch",
          "Weekly optimisation",
          "Monthly reporting",
        ],
        ordered: true,
      },
      {
        heading: "Ads and SEO together",
        body: "Ads can bring traffic now, while [SEO](/services/digital-marketing/search-engine-optimization) builds traffic for later. Many businesses run both. A clear landing page matters too: see our [website design checklist](/blog/high-converting-website-design-checklist) and [real estate website design](/industries/real-estate-website-design) for project campaigns. If your audience is on social, see [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation). See all our [digital marketing services](/services/digital-marketing).",
      },
      {
        heading: "Pricing note",
        body: "Our management fee is separate from your ad spend, which goes directly to Google.",
      },
    ],
    benefits: [
      "Reach people who are already searching",
      "Budget focused on relevant keywords",
      "The ad account stays in your name",
      "Clear reports on spend and enquiries",
    ],
    faqs: [
      {
        question: "What budget do I need?",
        answer:
          "It depends on your industry's click costs and goals. We recommend a test budget first, then more on what works. Our management fee is separate, and your ad spend is paid directly to Google. See the [pricing page](/pricing) for our plans.",
      },
      {
        question: "Do I need a landing page?",
        answer:
          "A focused page usually works better than a general homepage. We can build one through our [website designing service](/services/website-designing).",
      },
      {
        question: "Who owns the ad account?",
        answer:
          "It should be in your business's name. We work inside your account, so all data and history stay with you.",
      },
      {
        question: "How soon will I get leads?",
        answer:
          "Ads can bring enquiries soon after launch, but it depends on your offer and competition. The first few weeks are used to learn and adjust.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "social-media-marketing": {
    title: "Social Media Marketing",
    seoTitle: "Social Media Marketing Services | Meta Web Studio",
    seoDesc:
      "Social media marketing services with a content plan, post design and publishing for Instagram, Facebook and LinkedIn. Get a quote.",
    h1: "Social Media Marketing Services for Small Businesses",
    intro:
      "A steady presence shows customers that your business is active and what it can do for them. Our social media marketing services cover planning, design and publishing that fit your brand and your audience.",
    sections: [
      {
        heading: "What's included",
        items: [
          "Content plan and monthly calendar",
          "Post, carousel and story design",
          "Captions and hashtag research",
          "Scheduling and publishing",
          "Community replies and comment management",
          "Monthly performance review",
        ],
      },
      {
        heading: "Pick platforms your customers use",
        body: "Two platforms managed well usually beat five neglected ones. We work with Instagram, Facebook, LinkedIn and YouTube.",
      },
      {
        heading: "Organic and paid together",
        body: "Organic posts build trust over time, while [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation) can bring enquiries sooner. Our [social media post design](/services/graphics-designing/social-media-post-design) work keeps every creative on-brand. If posts send people to your website, make it ready with our [website design checklist](/blog/high-converting-website-design-checklist) or [clinic website design](/industries/clinic-website-design). See all our [digital marketing services](/services/digital-marketing).",
      },
    ],
    benefits: [
      "A consistent, professional social presence",
      "Content planned ahead instead of last minute",
      "Posts that lead people towards an enquiry",
      "A monthly look at what is working",
    ],
    faqs: [
      {
        question: "Will followers bring sales?",
        answer: "Followers alone do not. Posts should lead people towards an enquiry.",
      },
      { question: "Do I need to approve posts?", answer: "An approval step can be set before publishing." },
      {
        question: "Which social platforms should my business be on?",
        answer:
          "It depends on your audience. B2B brands often focus on LinkedIn, while consumer brands focus on Instagram and Facebook. We recommend platforms after a review.",
      },
      {
        question: "Is paid advertising included?",
        answer:
          "Organic management is separate from paid ads. See our [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation) service for paid campaigns.",
      },
      {
        question: "How much does social media management cost?",
        answer: "It is a monthly plan with a content calendar, post and story design, community replies and a monthly report. See the [pricing page](/pricing) for the current price.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "meta-ads-lead-generation": {
    title: "Meta Ads Lead Generation",
    seoTitle: "Meta Ads Lead Generation Services | Meta Web Studio",
    seoDesc:
      "Meta Ads lead generation on Facebook and Instagram with audience targeting, creatives and lead forms. Get a quote.",
    h1: "Meta Ads Lead Generation on Facebook and Instagram",
    intro:
      "People see Meta ads while they scroll, so the creative and the offer have to earn attention. Our Meta Ads lead generation campaigns collect enquiries through lead forms, WhatsApp or your website.",
    sections: [
      {
        heading: "What's included",
        items: [
          "Audience research and setup",
          "Ad creatives and copy",
          "Lead form or landing page setup",
          "Pixel and conversion tracking",
          "Testing of creatives and offers",
          "Retargeting and weekly optimisation",
          "Lead follow-up advice and monthly reporting",
        ],
      },
      {
        heading: "Lead quality over lead count",
        body: "Adding a qualifying question and following up quickly helps separate serious enquiries from casual taps. A [custom CRM](/services/website-development/crm-software-development) can keep those follow-ups in one place.",
      },
      {
        heading: "Best for",
        body: "Clinics, spas, real estate, education, coaching, local services, eCommerce brands and any business with a clear offer. A campaign needs a good page behind it, so check yours with our [website design checklist](/blog/high-converting-website-design-checklist), or see [clinic website design](/industries/clinic-website-design) and [real estate website design](/industries/real-estate-website-design).",
      },
      {
        heading: "Works well with",
        body: "Need fresh creatives? Our [social media post design](/services/graphics-designing/social-media-post-design) service makes ad images and posts. For organic reach, see [social media marketing](/services/digital-marketing/social-media-marketing). Want search traffic as well? See [Google Ads](/services/digital-marketing/google-adwords-ppc), our [ScalePulse B2B growth concept project](/portfolio/scalepulse-b2b-growth-engine) and all our [digital marketing services](/services/digital-marketing).",
      },
    ],
    benefits: [
      "Enquiries through forms, WhatsApp or your website",
      "Ads reviewed and adjusted every week",
      "Leads connected to your CRM or sheet",
      "Clear reporting on spend, leads and cost per lead",
    ],
    faqs: [
      {
        question: "Where do leads go?",
        answer: "They can be downloaded or sent to your CRM, Google Sheets, email or WhatsApp.",
      },
      { question: "Can results be guaranteed?", answer: "No. Campaigns are tested and adjusted." },
      {
        question: "Do I pay Meta directly?",
        answer:
          "Yes, ad spend goes to Meta. Our management fee is separate; see the [pricing page](/pricing) for our plans.",
      },
      {
        question: "How do you track leads?",
        answer: "Through Meta lead forms, WhatsApp clicks and website conversion tracking.",
      },
      {
        question: "How do you improve lead quality?",
        answer: "We add qualifying questions to forms, refine audiences and adjust campaigns using the tracking data.",
      },
    ],
    cta: "Get a Free Quote",
  },
};

/** The section list for a service page uses its own process when it has one. */
export function hasOwnProcess(content: ServiceContent) {
  return content.sections.some((s) => /process|how (we|i) build/i.test(s.heading));
}
