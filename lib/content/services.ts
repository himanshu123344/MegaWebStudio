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
        body: "We understand that a clinic, a design studio and a retail store all need different things from their website. Our team has the experience to design for your specific audience.\n\n### Interior design websites\n\nFor interior designers, visuals sell. We create elegant portfolio-style interior design websites with large image galleries, project case studies, before-and-after sections and simple enquiry forms, so your work speaks for itself and prospects can book a consultation easily.\n\n### Healthcare websites\n\nAs a healthcare website design agency, we focus on trust, clarity and accessibility. Doctors, clinics and wellness brands get websites with appointment booking, service pages, doctor profiles, patient information and fast-loading layouts that work well on mobile. See our [aesthetic clinic website design](/industries/clinic-website-design) page for what a clinic website includes.\n\nWe also design websites for [real estate](/industries/real-estate-website-design), education, restaurants, consultants, manufacturers and local service businesses.",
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
    seoTitle: "Custom WordPress Website Development | Meta Web Studio",
    seoDesc:
      "Custom WordPress website development with tailored design, fast performance and SEO-ready structure. Meta Web Studio builds sites that win clients. Get a quote.",
    h1: "Custom WordPress Website Development Built Around Your Business",
    intro:
      "A template site looks like everyone else's site, and visitors can tell. Custom WordPress website development gives you a design, structure and feature set made for your brand and your customers. Meta Web Studio builds WordPress websites that load quickly, look professional on every device and are ready to rank in search engines. You can update your own content easily, and we handle the technical side.",
    sections: [
      {
        heading: "What Is Custom WordPress Website Development?",
        body: "WordPress is the world's most widely used content management system. Custom development means we do not simply install a theme and change the logo. We plan your pages, design the layout to match your brand, and build the theme and functionality to fit your goals. Where plugins fall short, we write custom code. The result is a site that feels unique, performs well and stays easy to manage.",
      },
      {
        heading: "Why WordPress Is a Great Choice for Business Websites",
        items: [
          "**Easy content management.** Edit pages, add blog posts and update images without coding.",
          "**Flexible.** WordPress handles brochure sites, blogs, online stores, booking sites, portfolios and membership platforms.",
          "**SEO-friendly.** Clean structure and a wide range of SEO tools help your pages rank.",
          "**Large ecosystem.** Thousands of well-supported plugins and integrations are available.",
          "**Cost-effective.** Compared with building everything from scratch, WordPress often reduces development time and cost.",
          "**Scalable.** The same platform can grow from a five-page site to a large content or ecommerce site.",
        ],
      },
      {
        heading: "Our WordPress Website Development Services",
        items: [
          "**Custom theme development** based on your brand and design files.",
          "**Figma-to-WordPress conversion,** pixel-accurate and responsive.",
          "**Elementor and WPBakery builds** when you want a visual editor you can use yourself.",
          "**WooCommerce stores** for selling products online.",
          "**Custom plugin development** for features such as quote forms, booking tools, calculators and portals.",
          "**API integrations** with CRMs, payment gateways, email tools and third-party platforms.",
          "**Landing pages** designed for lead generation and ad campaigns.",
          "**Website redesign and migration** from an old site, another platform or a slow host.",
          "**Speed optimisation and security hardening** for existing WordPress sites.",
          "**Ongoing maintenance,** including updates, backups and monitoring.",
        ],
      },
      {
        heading: "Design That Supports Your Goals",
        body: "A good website is not just attractive. It guides visitors to take action. We start with questions such as: Who is your ideal customer? What do they need to know before contacting you? What action should each page encourage? Then we design layouts that answer those questions with clear headlines, strong calls to action, simple navigation and mobile-first layouts. Every site is responsive, so it looks and works properly on phones, tablets and desktops.",
      },
      {
        heading: "Built for Speed, SEO and Security",
        body: "### Speed\n\nSlow websites lose visitors and rankings. We use lightweight code, optimised images, caching and quality hosting recommendations to keep load times low.\n\n### SEO\n\nEach site includes a logical page structure, clean URLs, proper heading hierarchy, meta tags, image alt text, schema markup and an XML sitemap. We also set up analytics and search console so you can track results.\n\n### Security\n\nWe use secure login practices, limit unnecessary plugins, keep software updated and configure backups, so a single vulnerability does not take your site down.",
      },
      {
        heading: "Support and Growth After Launch",
        body: "Launching your site is the beginning, not the end. WordPress needs regular updates to stay secure, and a growing business needs new pages, offers and features. We offer maintenance plans that cover core, theme and plugin updates, daily or weekly backups, uptime and security monitoring, and small content changes. When you are ready to grow, we can add a blog, a booking system, an online store or new landing pages for your ads, and connect your site to the SEO and marketing work that brings visitors in.",
      },
      {
        heading: "Our WordPress Development Process",
        ordered: true,
        items: [
          "**Discovery.** We discuss your business, audience, competitors and goals.",
          "**Sitemap and wireframes.** We plan pages and layouts before visual design begins.",
          "**Design.** You see your homepage and key pages designed in your brand style.",
          "**Development.** We build the theme, pages and features, and connect required tools.",
          "**Content and SEO setup.** We add your content, optimise page elements and prepare tracking.",
          "**Testing.** We test across browsers and devices, check forms, speed and links.",
          "**Launch and training.** We go live and show you how to manage your site.",
          "**Support.** We offer maintenance plans if you want ongoing help.",
        ],
      },
      {
        heading: "Why Choose Meta Web Studio for WordPress Development?",
        items: [
          "**Developer-led.** The people who plan your site are the same people who build it.",
          "**Experience with real business sites,** from service businesses to online stores and client portals.",
          "**No page-builder bloat.** We keep code clean and sites fast.",
          "**Clear pricing.** You receive a written scope and quote before work begins.",
          "**Complete digital support.** We also handle SEO, ads and design if you need them.",
        ],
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
        question: "How much does custom WordPress website development cost?",
        answer:
          "The price depends on the number of pages, design complexity and features such as ecommerce or booking. We provide a fixed quote after understanding your requirements.",
      },
      {
        question: "How long does it take to build a WordPress website?",
        answer:
          "A typical business website takes a few weeks from approval of the design to launch. Larger sites with custom features take longer.",
      },
      {
        question: "Can I update the website myself?",
        answer:
          "Yes. We build the site so that you can edit text, images and blog posts without technical knowledge, and we provide a short training session.",
      },
      {
        question: "Do you provide maintenance after launch?",
        answer:
          "Yes. We offer maintenance plans covering updates, backups, security checks and small content changes.",
      },
    ],
    cta: "Get a Free Quote",
    ctaTitle: "Let's Build Your WordPress Website",
    ctaDesc:
      "Share your goals and any sites you like. We will propose a plan, timeline and quote tailored to your business. Contact Meta Web Studio to start your custom WordPress project.",
  },
  "php-website-development": {
    title: "PHP Website Development",
    seoTitle: "PHP Website Development Services | Meta Web Studio",
    seoDesc:
      "Custom PHP website development services for business sites, portals and web apps. Secure, fast and scalable builds by Meta Web Studio. Get a free quote.",
    h1: "PHP Website Development Services for Fast, Secure and Scalable Websites",
    intro:
      "Some websites need more than a theme and a few plugins. A booking system with custom rules, a customer portal, a membership platform or a web application with its own database all call for properly written code. Meta Web Studio offers PHP website development services for businesses that need a site built exactly to their requirements, with the performance and security that serious projects demand.",
    sections: [
      {
        heading: "Why PHP Is Still a Smart Choice",
        body: "PHP powers a large share of the web, including WordPress and many of the biggest content platforms. It remains popular for good reasons:",
        items: [
          "**Mature and well supported.** Decades of use mean reliable libraries, documentation and a large developer community.",
          "**Hosting is easy and affordable.** Almost every hosting provider supports PHP, so you are not tied to expensive infrastructure.",
          "**Fast development.** Frameworks such as Laravel let us build features quickly without cutting corners.",
          "**Works with major databases.** MySQL, MariaDB and PostgreSQL integrate smoothly.",
          "**Easy to maintain.** You will never struggle to find developers who can work on your project later.",
        ],
      },
      {
        heading: "What Our PHP Website Development Services Cover",
        body: "We build a wide range of PHP-based projects:",
        items: [
          "**Custom business websites** with admin panels so you can update content yourself.",
          "**Web portals** for clients, students, patients or partners, with login and role-based access.",
          "**Booking and appointment systems** with calendars, availability rules and email confirmations.",
          "**Membership and subscription sites** with gated content and payment integration.",
          "**Directory and listing websites** with search, filters, submissions and moderation.",
          "**Admin dashboards** for managing orders, leads, inventory or reports.",
          "**API development and integration** so your site can talk to payment gateways, CRMs, SMS and email services.",
          "**Custom WordPress plugins** written in PHP when you need functionality that existing plugins do not provide.",
          "**Maintenance and upgrades** for existing PHP sites, including PHP version upgrades, bug fixes and speed improvements.",
        ],
      },
      {
        heading: "Custom PHP vs a Ready-Made CMS",
        body: "Not every project needs custom code. A WordPress site is often the faster and cheaper option for content-based websites. We help you choose honestly:\n\n### Choose custom PHP when\n\n- You need unique business logic, such as pricing rules, approvals or complex user roles.\n- You want a web application, not just a website.\n- You need tight integration with internal systems.\n- Performance and security requirements are strict.\n\n### Choose a CMS like WordPress when\n\n- Your site is mainly pages, blogs and standard forms.\n- You want to launch quickly on a smaller budget.\n- Your team will manage content daily without developer help.\n\nWe also build hybrid solutions, using WordPress for content and custom PHP for the parts that need special logic.",
      },
      {
        heading: "How We Build Secure PHP Websites",
        body: "Security cannot be an afterthought. Our PHP development follows practices that protect your data and your customers:",
        items: [
          "**Input validation and sanitisation** to prevent SQL injection and cross-site scripting.",
          "**Prepared statements** for all database queries.",
          "**Secure authentication** with hashed passwords and optional two-factor login.",
          "**Role-based permissions** so users only see what they should.",
          "**HTTPS and secure headers** on every deployment.",
          "**Regular backups** and a clear recovery plan.",
          "**Updated dependencies,** so known vulnerabilities do not linger in your code.",
        ],
      },
      {
        heading: "Speed, Hosting and Scalability",
        body: "A website built with PHP should stay fast when traffic grows. We optimise database queries, use caching, compress assets and avoid heavy code that slows pages down. We also advise on hosting, from reliable shared plans for smaller sites to VPS or cloud servers for portals and applications that need more resources. Your project is structured so that new modules, user roles and integrations can be added later without rewriting everything. That means your website can grow with your business instead of becoming a problem you have to rebuild in two years.",
      },
      {
        heading: "Our PHP Development Process",
        ordered: true,
        items: [
          "**Requirements and planning.** We document features, user roles and any third-party integrations.",
          "**Database and architecture design.** We plan how data is structured so the site stays fast as it grows.",
          "**UI design.** You review layouts for key screens before development starts.",
          "**Development.** We build in clear milestones and share progress regularly.",
          "**Testing.** We test functionality, forms, payments, security and device compatibility.",
          "**Deployment.** We set up hosting, SSL, email and backups, then launch.",
          "**Support.** We remain available for updates, fixes and future features.",
        ],
      },
      {
        heading: "Why Hire Meta Web Studio for PHP Development?",
        items: [
          "**Clean, documented code** that another developer can understand if you ever need one.",
          "**Performance-focused builds** with optimised queries and caching.",
          "**Fixed scope and clear communication,** with no vague hourly billing.",
          "**Full ownership.** You receive the source code and admin access.",
          "**One team for everything.** Design, development, SEO and marketing under one roof.",
        ],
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
        question: "How much do PHP website development services cost?",
        answer:
          "Cost depends on features, user roles and integrations. A simple custom business site costs much less than a portal with payments and dashboards. We provide a fixed quote after reviewing your requirements.",
      },
      {
        question: "Do you use frameworks like Laravel?",
        answer:
          "Yes, when the project benefits from it. For smaller sites, plain PHP or WordPress may be more suitable. We choose based on your needs.",
      },
      {
        question: "Can you fix or upgrade my existing PHP website?",
        answer:
          "Yes. We handle bug fixes, PHP version upgrades, security hardening, speed optimisation and new features on existing sites.",
      },
      {
        question: "Can I hire a PHP developer on a project basis?",
        answer:
          "Yes. We work on fixed-scope projects and can also support ongoing development as your needs grow.",
      },
    ],
    cta: "Get a Free Quote",
    ctaTitle: "Need a Custom PHP Website or Web App?",
    ctaDesc:
      "Tell us what you want to build and who will use it. We will suggest the right approach and share a clear quote. Contact Meta Web Studio to discuss your PHP project.",
  },
  "ecommerce-website-development": {
    title: "eCommerce Website Development",
    seoTitle: "B2B eCommerce Website Development | Meta Web Studio",
    seoDesc:
      "B2B ecommerce website development with bulk pricing, quote requests, customer accounts and ERP-ready integrations. Talk to Meta Web Studio for a free plan.",
    h1: "B2B eCommerce Website Development That Turns Repeat Buyers Into Online Customers",
    intro:
      "Business buyers do not shop like consumers. They reorder the same items, ask for quotes, need different prices for different accounts, and expect invoices that match their purchase orders. A standard online store built for individual shoppers rarely handles this well. Meta Web Studio provides B2B ecommerce website development for manufacturers, wholesalers, distributors and service suppliers who want to sell online without losing the flexibility of a sales-led relationship.",
    sections: [
      {
        heading: "What Makes B2B eCommerce Different?",
        body: "A B2C store sells one product to one person at one price. A B2B store often has to handle:\n\n- **Account-based pricing.** Different customers or customer groups see different prices.\n- **Bulk and tiered discounts.** The price drops as order quantity rises.\n- **Minimum order quantities and pack sizes.**\n- **Quote requests** for custom or high-value orders.\n- **Approval workflows,** where a buyer builds a cart and a manager approves it.\n- **Payment on account,** net-30 terms or purchase-order payments alongside cards.\n- **Repeat ordering,** so customers can reorder past purchases in a few clicks.\n\nIf your current website cannot do these things, your sales team ends up taking orders by email and phone, which is slow and error-prone. A well-built B2B store moves that work online.",
      },
      {
        heading: "Our eCommerce Website Development Services",
        body: "We design and build online stores for both B2B and B2C businesses. Our services include:",
        items: [
          "**Custom ecommerce website development** on WordPress with WooCommerce, or fully custom builds when your requirements go beyond a plugin.",
          "**Product catalogue setup** with categories, attributes, variations, images and bulk import from spreadsheets.",
          "**Customer portals** where buyers view order history, download invoices and manage saved addresses.",
          "**Wholesale and tiered pricing** rules by customer group, quantity or product.",
          "**Payment gateway integration** including Stripe, PayPal and local gateways, plus invoice and purchase-order options.",
          "**Shipping and tax setup** for multiple regions, carriers and tax rules.",
          "**Integrations** with your ERP, accounting software, inventory system or CRM through APIs.",
          "**Migration** from an older store or platform without losing products, customers or search rankings.",
        ],
      },
      {
        heading: "Features That Help Your Store Sell",
        body: "A good ecommerce website is more than a catalogue. We focus on the features that move buyers from browsing to ordering:",
        items: [
          "**Fast search and filters** so buyers find the right part number or product in seconds.",
          "**Clear product pages** with specifications, downloadable data sheets and stock availability.",
          "**Quick order forms** where buyers paste a list of SKUs and quantities.",
          "**Saved lists and reorder buttons** for frequent purchases.",
          "**Request-a-quote buttons** for products that need custom pricing.",
          "**Mobile-friendly checkout** with minimal steps and clear shipping costs.",
          "**Trust signals** such as secure payment badges, return policies and contact details.",
        ],
      },
      {
        heading: "Built for Search and Speed",
        body: "An online store that nobody finds does not generate orders. Every ecommerce site we build includes SEO foundations: clean URL structure, optimised category and product page templates, schema markup for products, XML sitemaps and proper heading structure. We also work on page speed through image compression, caching and lightweight code, because slow stores lose buyers before the page even loads.",
      },
      {
        heading: "Industries We Build B2B Stores For",
        body: "We have the right structure for businesses that sell to other businesses, including manufacturers, industrial suppliers, wholesalers, distributors, packaging and printing companies, medical and lab supply sellers, office and hospitality suppliers, and professional service providers. Each of these industries has its own product data, minimum order rules and buying behaviour. For example, a wholesaler may need pack-size pricing and credit terms, while a parts supplier may need search by part number and compatibility. We design the catalogue, filters and checkout around those details so buyers can order without calling your team.",
      },
      {
        heading: "Our eCommerce Development Process",
        ordered: true,
        items: [
          "**Requirements workshop.** We learn about your products, customers, pricing rules and current order process.",
          "**Platform recommendation.** We tell you honestly whether WooCommerce, a custom PHP build or another approach fits best, based on catalogue size and complexity.",
          "**Design.** We create a clean, brand-consistent design focused on easy navigation and conversion.",
          "**Development and integration.** We build the store, connect payments, shipping, tax and any business systems.",
          "**Content and data import.** We load your products, categories and customer accounts.",
          "**Testing.** We test the full buying journey on desktop and mobile, including payments and emails.",
          "**Launch and support.** We go live, monitor early orders and fix any issues quickly.",
        ],
      },
      {
        heading: "Why Choose Meta Web Studio for eCommerce?",
        items: [
          "**We understand both design and development,** so your store looks good and works properly.",
          "**Honest platform advice.** We recommend the simplest solution that meets your needs, not the most expensive one.",
          "**Transparent pricing.** You receive a written scope and quote before work begins.",
          "**Ready to grow.** The store is structured so you can add products, markets and features later.",
          "**Marketing-ready.** Because we also offer SEO and paid ads, we can help you bring buyers to the store once it is live.",
        ],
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
        question: "What is the best platform for a B2B ecommerce website?",
        answer:
          "It depends on your catalogue and pricing rules. WooCommerce works well for many small and mid-sized B2B stores, especially with wholesale extensions. Larger catalogues or complex pricing may need a custom build. We recommend the right option after reviewing your needs.",
      },
      {
        question: "Can you add wholesale pricing and quote requests?",
        answer:
          "Yes. We set up customer-group pricing, bulk discounts, minimum quantities and request-a-quote workflows.",
      },
      {
        question: "Can the website connect to our ERP or accounting software?",
        answer:
          "In most cases, yes. We integrate through APIs or scheduled data sync so that products, stock and orders stay consistent.",
      },
      {
        question: "How long does ecommerce website development take?",
        answer:
          "A standard store can launch in a few weeks. Stores with custom pricing, integrations or thousands of products take longer. We give a timeline in your quote.",
      },
    ],
    cta: "Get a Free Quote",
    ctaTitle: "Start Selling Online With a Store Built for Your Buyers",
    ctaDesc:
      "Share your product range and how customers buy from you today. We will outline a practical ecommerce plan and give you a clear quote. Contact Meta Web Studio for a free ecommerce consultation.",
  },
  "crm-software-development": {
    title: "CRM Software Development",
    seoTitle: "CRM Software Development Company | Meta Web Studio",
    seoDesc:
      "Meta Web Studio is a CRM software development company building custom CRMs for sales, support and operations. Book a free consultation and get a clear quote.",
    h1: "CRM Software Development Company for Teams That Have Outgrown Spreadsheets",
    intro:
      "Most growing businesses reach a point where leads sit in spreadsheets, follow-ups live in chat apps, and nobody can say which deals are about to close. Off-the-shelf tools help for a while, but they force your process to fit their screens. Meta Web Studio is a CRM software development company that works the other way round. We study how your team actually sells, serves and reports, then build a CRM that matches it. You get one system for leads, customers, tasks and reports, and you own the code and the data.",
    sections: [
      {
        heading: "What Is Custom CRM Software Development?",
        body: "Custom CRM software development means designing and building a customer relationship management system around your own workflow instead of renting a generic one. The pipeline stages, fields, permissions, automations and reports are all decided by you. If your sales process has seven steps, the CRM has seven steps. If your support team needs a field that no template offers, we add it.\n\nA custom CRM can be a simple lead tracker for a five-person team or a full platform with role-based dashboards, document storage, payment tracking and integrations. We scope it to what you need today and structure it so it can grow.",
      },
      {
        heading: "Why Choose a Custom CRM Over Ready-Made Software?",
        body: "Ready-made CRMs are a good starting point, but they come with trade-offs that show up as your team grows:",
        items: [
          "**Per-user pricing adds up.** A tool that costs little for five users becomes a serious monthly bill at fifty. A custom CRM has no per-seat fees.",
          "**You adapt to the tool.** Generic software pushes you toward its way of working. Custom software follows yours.",
          "**Features you never use.** You pay for modules and menus your team ignores, while the one feature you need is missing or locked in a higher plan.",
          "**Data stays with the vendor.** With a custom build, your customer data sits in your own database and your own infrastructure.",
          "**Integration limits.** We connect your CRM directly to your website, billing, email, WhatsApp or accounting tools, without waiting for a vendor to add an integration.",
        ],
      },
      {
        heading: "CRM Features We Build",
        body: "Every project is different, but these are the building blocks we use most often:",
        items: [
          "**Lead and contact management:** capture leads from forms, ads, email and manual entry, then assign them to the right person automatically.",
          "**Sales pipeline:** drag-and-drop stages, deal values, expected close dates and win/loss reasons.",
          "**Task and follow-up reminders:** so no enquiry goes cold because someone forgot to call back.",
          "**Email and call tracking:** keep conversation history attached to each customer record.",
          "**Document and quote handling:** store contracts, generate quotations and track approval status.",
          "**Role-based access:** managers see everything, agents see only their own leads.",
          "**Reports and dashboards:** conversion rates, team performance, revenue forecasts and source-wise lead quality.",
          "**Automation:** auto-assign leads, send reminders, move deals between stages and trigger notifications.",
          "**Mobile-friendly interface:** your team can update records from the field without a separate app.",
        ],
      },
      {
        heading: "Industry-Specific CRM Development",
        body: "Different industries track different things, so we build CRMs with those details in mind:\n\n- **Real estate:** property listings, buyer preferences, site visit scheduling and agent commissions.\n- **Loan and finance agents:** applicant documents, bank-wise status tracking and payout records.\n- **Healthcare and wellness:** appointments, patient follow-ups and consent records.\n- **Salons and spas:** bookings, client history, packages and repeat-visit reminders.\n- **Agencies and service businesses:** lead-to-proposal workflows, project handover and client reporting.\n\nIf your industry is not listed, that is fine. We start from your process, not from a template.",
      },
      {
        heading: "Our CRM Software Development Process",
        ordered: true,
        items: [
          "**Discovery call.** We ask how leads arrive, who handles them, where deals get stuck and what reports you wish you had.",
          "**Scope and quote.** You receive a written feature list, timeline and fixed price, so there are no surprises.",
          "**Design.** We prepare screen layouts for the main views and share them for feedback before any code is written.",
          "**Development.** We build in stages and share working demos, so you can test real screens early.",
          "**Testing and data migration.** We import your existing contacts and deals, then test each role and workflow.",
          "**Launch and training.** We deploy the system, train your team and stay available for questions.",
          "**Support and updates.** As your process changes, we add features and fix issues.",
        ],
      },
      {
        heading: "Technology We Use",
        body: "We build modern web-based CRMs using proven tools such as React and Next.js for the interface, Node.js or PHP for the back end, and MySQL or MongoDB for data. Where it helps, we connect REST APIs for payment gateways, email services, WhatsApp messaging and your existing software. Security is part of the build: encrypted passwords, role-based permissions, regular backups and secure hosting.",
      },
      {
        heading: "Why Work With Meta Web Studio?",
        items: [
          "**Built around your workflow,** not a template with your logo on it.",
          "**Fixed scope and clear pricing,** agreed in writing before we start.",
          "**You own the source code and data,** with no lock-in.",
          "**Direct communication.** You talk to the people building your system, not a sales layer.",
          "**Experience beyond CRMs.** Because we also build websites, apps and marketing funnels, your CRM connects cleanly to everything else you run.",
        ],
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
        question: "How much does custom CRM software development cost?",
        answer:
          "The cost depends on the number of modules, user roles and integrations. A focused lead-and-pipeline CRM costs far less than a multi-department platform. After a short discovery call we give you a fixed quote.",
      },
      {
        question: "How long does it take to build a CRM?",
        answer:
          "A basic CRM can be ready in a few weeks. Larger systems with several roles, automations and integrations take longer. We agree on a timeline before starting.",
      },
      {
        question: "Can you move our data from spreadsheets or another CRM?",
        answer:
          "Yes. We import contacts, deals and notes from Excel, CSV files or your current tool and clean up duplicates during migration.",
      },
      {
        question: "Will we own the software?",
        answer:
          "Yes. You receive the source code and full access to your database.",
      },
    ],
    cta: "Get a Free Quote",
    ctaTitle: "Ready to Build a CRM That Fits Your Business?",
    ctaDesc:
      "Tell us how your team works today and where it hurts. We will suggest a practical CRM plan and a fixed quote. Contact Meta Web Studio for a free CRM consultation.",
  },

  // ---------------------------------------------------------------- Graphics Designing
  "logo-designing": {
    title: "Logo Designing",
    seoTitle: "Logo Design Service for Businesses | Meta Web Studio",
    seoDesc:
      "Professional logo design service with original concepts, unlimited clarity on usage and all final files. Get a logo that fits your brand with Meta Web Studio.",
    h1: "Logo Design Service That Gives Your Business a Mark People Remember",
    intro:
      "Your logo appears on your website, invoices, social media, signboards and packaging. It is often the first thing a potential customer notices and the one thing they will see again and again. A weak logo makes a business look temporary. A strong one signals trust and makes you easier to recognise. Meta Web Studio offers a logo design service for startups, local businesses and growing brands that want an original mark, designed with their audience and industry in mind.",
    sections: [
      {
        heading: "What Makes a Good Logo?",
        body: "A good logo is not about decoration. It does a job. These are the qualities we design for:",
        items: [
          "**Simple.** It is clear at a glance and easy to describe.",
          "**Memorable.** It has one distinct idea that sticks.",
          "**Versatile.** It works in colour, black and white, large and small.",
          "**Appropriate.** It suits your industry and the people you want to reach.",
          "**Timeless.** It avoids short-lived trends so that it lasts for years.",
        ],
      },
      {
        heading: "Our Logo Design Service",
        body: "We offer a complete branding-focused logo process rather than a quick template:",
        items: [
          "**Custom logo design.** Original concepts created from scratch, never copied from stock designs.",
          "**Wordmark, lettermark, icon and combination logos.** We recommend the style that best fits your name and audience.",
          "**Colour palette selection.** Colours chosen for meaning, contrast and consistency.",
          "**Typography selection.** Fonts that match your brand's personality and remain readable.",
          "**Logo variations.** Horizontal, stacked and icon-only versions for different uses.",
          "**Complete file delivery.** You receive print-ready and web-ready files in the formats you need.",
          "**Basic brand guidelines.** A short guide explaining correct use of colours, spacing and fonts.",
        ],
      },
      {
        heading: "Types of Logos We Design",
        body: "**Wordmark logos** use your business name in a distinctive typeface. They suit brands with short or unique names.\n\n**Lettermark logos** use initials, which work well for longer names.\n\n**Icon or symbol logos** use a graphic mark. They are memorable when paired with consistent use.\n\n**Combination logos** pair a symbol with text. They are the most flexible choice for new businesses.\n\n**Emblem logos** place text inside a badge or crest, popular for cafes, schools and heritage brands.\n\nWe explain the pros and cons of each so that you choose with confidence.",
      },
      {
        heading: "Our Logo Design Process",
        ordered: true,
        items: [
          "**Briefing.** You tell us about your business, customers, competitors and preferences. A short questionnaire helps us capture everything.",
          "**Research.** We study your industry and competitors so your logo stands apart rather than blending in.",
          "**Concept development.** We sketch and explore ideas, then refine the strongest ones digitally.",
          "**Presentation.** You see the concepts applied to realistic examples such as a website header, business card or social media profile.",
          "**Feedback and revisions.** You tell us what works and what does not. We refine the chosen concept until it feels right.",
          "**Final delivery.** We prepare all final files and a usage guide.",
        ],
      },
      {
        heading: "Files You Receive",
        body: "When your logo is approved, you receive a complete package so you can use it anywhere:",
        items: [
          "Vector files (AI, SVG, EPS, PDF) for unlimited scaling",
          "PNG files with transparent backgrounds",
          "JPG files for general use",
          "Colour, black and white, and reversed versions",
          "Social media profile and cover images",
          "A short brand guide with colour codes and font names",
        ],
      },
      {
        heading: "Common Logo Mistakes We Help You Avoid",
        body: "Many business owners come to us after a logo that did not work. The usual problems are easy to prevent: too much detail that disappears at small sizes, fonts that are hard to read, colours that clash or print badly, clip art or stock icons that other companies also use, and trend-driven styles that look dated within a year. We avoid these by testing each concept at favicon size, on dark and light backgrounds and in single colour before it reaches you. If you have a logo that has some of these issues, we can tell you honestly whether it needs a small fix or a fresh start.",
      },
      {
        heading: "Logo Design for Different Businesses",
        body: "We design logos for:\n\n- **Startups** that need a professional identity from day one\n- **Local service businesses** such as salons, clinics, contractors and consultants\n- **Online stores** that need a logo that works on product pages and packaging\n- **Agencies and freelancers** who want to look established\n- **Rebranding projects** where the existing logo feels outdated or inconsistent\n\nIf you already have a logo that needs refreshing rather than replacing, we can modernise it while keeping what your customers already recognise.",
      },
      {
        heading: "Why Choose Meta Web Studio for Logo Design?",
        items: [
          "**Original work.** Every logo is designed specifically for you.",
          "**Strategy first.** We ask questions about your business before we open any design software.",
          "**Designed for real use.** We test logos on websites, social media, documents and signage.",
          "**Clear communication.** You always know what stage the project is at and what comes next.",
          "**Connected services.** We can build your website, social media graphics and marketing materials to match your new logo.",
        ],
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
        question: "How much does a logo design service cost?",
        answer:
          "The price depends on the scope, such as the number of concepts, revisions and brand materials included. We share a clear quote after learning about your project.",
      },
      {
        question: "How long does logo design take?",
        answer:
          "Most logo projects take around one to two weeks, depending on how quickly we receive feedback.",
      },
      {
        question: "Will I own the logo?",
        answer:
          "Yes. Once the project is complete and paid for, you own the final logo and receive all source files.",
      },
      {
        question: "Can you redesign my existing logo?",
        answer:
          "Yes. We can refresh your current logo, improve it for digital use or create a completely new identity.",
      },
    ],
    cta: "Get a Free Quote",
    ctaTitle: "Get a Logo You Are Proud to Use",
    ctaDesc:
      "Tell us about your business and the impression you want to make. We will recommend a direction and give you a clear quote. Contact Meta Web Studio to start your logo design project.",
  },
  "pdf-brochure-design": {
    title: "PDF Brochure Design",
    seoTitle: "Brochure Design Services | PDF Brochures | Meta Web Studio",
    seoDesc:
      "Professional brochure design services for company profiles, product catalogues and trifold brochures. Print-ready and PDF-ready files from Meta Web Studio.",
    h1: "Brochure Design Services That Explain Your Business Clearly and Look Professional",
    intro:
      "Many sales conversations end with the words \"Can you send me something about your company?\" A well-designed brochure answers that request in a polished and persuasive way. It can win trust before you speak, support your sales team and give prospects something to share internally. Meta Web Studio provides brochure design services for businesses that want a clear, professional document, delivered as a print-ready file and as an easy-to-share PDF.",
    sections: [
      {
        heading: "Why a Professional Brochure Still Matters",
        body: "Websites are essential, but a brochure does things a website cannot:",
        items: [
          "**It is easy to send.** A PDF can be attached to emails, shared on WhatsApp or downloaded from your website.",
          "**It is easy to present.** Sales teams can walk prospects through a structured story.",
          "**It travels.** Decision makers can forward it to colleagues who never visit your site.",
          "**It works offline.** Printed brochures are useful at events, meetings and showrooms.",
          "**It organises your message.** Writing a brochure forces you to explain what you do, for whom and why it matters.",
        ],
      },
      {
        heading: "Our Brochure Design Services",
        items: [
          "**Company profile brochures** that introduce your business, team, services and credentials.",
          "**Product and service brochures** that highlight features, benefits and pricing information.",
          "**Trifold brochure design,** a classic format for events, clinics, schools and local businesses.",
          "**Bi-fold and multi-page brochures** for more detailed information.",
          "**Product catalogues** with consistent layouts for many items.",
          "**Sales presentations in PDF format** for email outreach and proposals.",
          "**Real estate, hospitality and education brochures** with image-led layouts.",
          "**Brochure redesign** to modernise outdated material and align it with a new brand.",
        ],
      },
      {
        heading: "Print-Ready and Digital PDF Brochures",
        body: "We prepare each brochure for the way you will use it:\n\n### For print\n\ncorrect page sizes, bleed, margins, CMYK colour settings and high-resolution images, so your printer receives a file that prints cleanly.\n\n### For digital\n\na compressed PDF that opens quickly, with clickable links for your website, email, phone number and social profiles. Interactive elements such as a clickable table of contents can be added when the brochure is longer.\n\nYou receive both versions so that you do not need to ask twice.",
      },
      {
        heading: "What Goes Into a Good Brochure",
        body: "Good design is only part of it. We also think about structure and message:\n\n- **A clear cover** that tells readers what the brochure is about in seconds.\n- **Short, scannable sections** with headings, icons and visual hierarchy.\n- **Benefits before features.** We help you describe what customers gain, not just what you offer.\n- **Proof.** Testimonials, project examples, certifications and numbers build credibility.\n- **A visible call to action** that tells readers what to do next, such as call, book a meeting or visit your website.\n- **Consistent branding** across colours, fonts, images and tone.\n\nIf you do not have text ready, we can organise your existing material and suggest a structure. Copywriting support is available on request.",
      },
      {
        heading: "Brochure Sizes and Formats We Work With",
        body: "The right format depends on how your brochure will be used. A **trifold brochure** fits easily in a standard envelope and works well for events, clinics and local businesses. A **bi-fold brochure** gives a clean four-panel story for products or services. **Multi-page brochures and catalogues** suit company profiles and product ranges that need more detail. Digital PDFs can be designed in landscape for screen viewing, which suits sales presentations. We recommend the format that matches your content, budget and printing plan, and we prepare the file in the correct size, with bleed and margins, for your printer.",
      },
      {
        heading: "Our Brochure Design Process",
        ordered: true,
        items: [
          "**Brief.** You tell us the purpose, audience and size of your brochure, and send existing logos, images and content.",
          "**Structure.** We outline the page flow and key messages.",
          "**Design concept.** You review a first design that shows layout, colours and imagery.",
          "**Revisions.** We refine the design according to your feedback.",
          "**Final files.** We deliver print-ready and digital PDF versions, plus editable source files if agreed.",
        ],
      },
      {
        heading: "Industries We Design Brochures For",
        items: [
          "Software and IT companies",
          "Real estate developers and agents",
          "Healthcare, wellness and beauty businesses",
          "Manufacturers and exporters",
          "Education and training providers",
          "Consultants, agencies and professional services",
          "Hospitality, travel and events",
        ],
      },
      {
        heading: "Why Choose Meta Web Studio?",
        items: [
          "**Design with purpose.** Every layout is planned to guide readers, not just to look attractive.",
          "**Brand consistency.** We match your logo, colours and website so everything feels connected.",
          "**Fast turnaround.** Clear timelines and prompt communication.",
          "**Flexible formats.** Print, PDF, or both.",
          "**One partner for everything.** We can also design your logo, social media posts and website.",
        ],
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
        question: "How much do brochure design services cost?",
        answer:
          "Pricing depends on the number of pages, amount of content and custom illustration or photography needed. We provide a clear quote after reviewing your requirements.",
      },
      {
        question: "What size should my brochure be?",
        answer:
          "Common sizes include A4 and US Letter for multi-page brochures and A4 trifold for folded leaflets. We recommend the best size for your purpose and printer.",
      },
      {
        question: "Can you design the brochure if I only have rough notes?",
        answer:
          "Yes. We can structure your notes into a clear layout and suggest wording improvements.",
      },
      {
        question: "Will I get editable files?",
        answer:
          "Yes, if you need them. We can provide source files so your team can update the brochure later.",
      },
    ],
    cta: "Get a Free Quote",
    ctaTitle: "Create a Brochure That Helps You Win Business",
    ctaDesc:
      "Send us your logo and the content you have, and tell us who the brochure is for. We will propose a layout and a quote. Contact Meta Web Studio to start your brochure design project.",
  },
  "social-media-post-design": {
    title: "Social Media Post Design",
    seoTitle: "Social Media Post Design Services | Meta Web Studio",
    seoDesc:
      "Social media post design that matches your brand and gets noticed. Instagram, Facebook and LinkedIn post designs from Meta Web Studio. Ask for a free sample.",
    h1: "Social Media Post Design That Makes People Stop Scrolling",
    intro:
      "People decide in a second whether to pause on a post or keep scrolling. Strong social media post design is what earns that second. Meta Web Studio creates branded post designs for Instagram, Facebook, LinkedIn and other platforms, so your business looks consistent, professional and easy to recognise in a crowded feed.",
    sections: [
      {
        heading: "Why Social Media Post Design Matters",
        body: "Posting regularly is not enough. If your posts look random, visitors do not remember you. Good design helps you:",
        items: [
          "**Look credible.** A consistent visual style signals that your business is serious and established.",
          "**Be recognised.** Repeated colours, fonts and layouts make your posts identifiable even before people read the name.",
          "**Communicate faster.** Clear layouts and visual hierarchy deliver your message in seconds.",
          "**Increase engagement.** Posts that are easy to read and visually appealing are more likely to be liked, saved and shared.",
          "**Support your marketing goals.** Whether you want leads, bookings or sales, design guides people toward the next step.",
        ],
      },
      {
        heading: "Our Social Media Post Design Services",
        items: [
          "**Monthly post design packages** with a fixed number of posts every month.",
          "**Single posts and campaign graphics** for launches, offers and events.",
          "**Carousel designs** for Instagram and LinkedIn, perfect for tips, case studies and step-by-step guides.",
          "**Story and reel cover designs** that keep your profile consistent.",
          "**Festival and occasion posts** timed with holidays and industry events.",
          "**Promotional offer designs** with strong calls to action.",
          "**Testimonial and review graphics** that turn customer feedback into trust-building content.",
          "**Profile and cover images** for every platform.",
          "**Reusable templates** if your team wants to create some posts in-house.",
        ],
      },
      {
        heading: "Platforms We Design For",
        body: "### Instagram\n\nSquare, portrait and carousel formats designed for mobile viewing.\n\n### Facebook\n\nFeed posts, cover images and event graphics that work for business pages and ads.\n\n### LinkedIn\n\nProfessional visuals, document carousels and thought-leadership graphics.\n\n### X (Twitter) and Threads\n\nEye-catching images that support short text posts.\n\n### Pinterest and YouTube\n\nPin images and thumbnail-style graphics when your strategy includes them.\n\nEach platform has its own size, safe areas and behaviour. We design with those details in mind so nothing is cropped or hard to read.",
      },
      {
        heading: "What We Focus On in Every Design",
        items: [
          "**A clear message.** One main idea per post, supported by a short headline.",
          "**Visual hierarchy.** The most important information is easy to see first.",
          "**Brand consistency.** We use your logo, colours, fonts and tone across all posts.",
          "**Readable text.** Good contrast and font sizes that work on small phone screens.",
          "**Quality imagery.** We use appropriate photos, icons and illustrations, and we avoid cluttered layouts.",
          "**A call to action.** Each post tells viewers what to do next, such as message us, book now or visit the website.",
        ],
      },
      {
        heading: "Content Ideas We Design For",
        body: "If you are not sure what to post, we can help. Common post types include educational tips, before-and-after results, customer testimonials, behind-the-scenes photos, team introductions, product highlights, limited-time offers, event announcements, frequently asked questions and industry news. A good mix of these content types keeps your feed useful rather than purely promotional, which helps your audience trust you before they buy. We design each format with its own layout but the same brand style, so your page looks organised even when the content varies.",
      },
      {
        heading: "Who Needs Social Media Post Design?",
        items: [
          "**Local businesses,** such as salons, clinics, restaurants, gyms and shops, that want to attract nearby customers.",
          "**Service providers and consultants** who build trust through educational content.",
          "**Ecommerce brands** promoting products and offers.",
          "**Real estate agents** showcasing properties and market updates.",
          "**Agencies** that need reliable design support for client accounts.",
          "**Startups** launching a new brand and building an audience.",
        ],
      },
      {
        heading: "Our Process",
        ordered: true,
        items: [
          "**Brand review.** We look at your logo, colours, existing posts and competitors.",
          "**Style direction.** We create a few sample posts to show the look and feel.",
          "**Approval.** You choose the direction and give feedback.",
          "**Content calendar input.** You send topics, offers and key dates, or we help you plan them.",
          "**Regular delivery.** We design your posts in batches and send them for approval.",
          "**Revisions and final files.** We adjust small details and deliver files in the right sizes for each platform.",
        ],
      },
      {
        heading: "Why Choose Meta Web Studio for Social Media Post Design?",
        items: [
          "**Design-led and brand-aware.** We do not use generic templates repeatedly.",
          "**Reliable delivery.** You receive posts on schedule so your content calendar stays on track.",
          "**Flexible packages.** Start small and grow when you are ready.",
          "**Joined-up services.** We also offer social media marketing, ads, websites and logo design, so everything works together.",
          "**Simple communication.** Clear feedback rounds without long delays.",
        ],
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
        question: "How much do social media post design services cost?",
        answer:
          "Pricing depends on the number of posts per month and whether you need carousels or animated graphics. We offer packages and custom quotes.",
      },
      {
        question: "Can you create posts if I do not have a brand guide?",
        answer:
          "Yes. If you have a logo, we can define colours and fonts for social media. If you do not have a logo, we can design one first.",
      },
      {
        question: "Do you write the captions too?",
        answer:
          "Captions and content planning can be added as an extra service if you need them.",
      },
      {
        question: "How many revisions do I get?",
        answer:
          "Each package includes a set number of revisions. We will explain it clearly before we begin.",
      },
    ],
    cta: "Get a Free Quote",
    ctaTitle: "Want Better-Looking Posts?",
    ctaDesc:
      "Send us your logo and a few examples of posts you like. We will share a free sample direction and a clear quote. Contact Meta Web Studio to get started.",
  },

  // ---------------------------------------------------------------- Mobile App Development
  "android-app-development": {
    title: "Android App Development",
    seoTitle: "Custom Android App Development | Meta Web Studio",
    seoDesc:
      "Custom Android app development for startups and businesses. From idea and design to Play Store launch and support. Get a free consultation from Meta Web Studio.",
    h1: "Custom Android App Development From First Idea to Play Store Launch",
    intro:
      "Android runs on the majority of smartphones worldwide, which makes it a smart platform for reaching customers, employees and partners. But an app only succeeds if it solves a real problem, feels smooth to use and is built to last. Meta Web Studio provides custom Android app development for startups and established businesses that want a dependable app without wasted time or budget.",
    sections: [
      {
        heading: "What Is Custom Android App Development?",
        body: "Custom Android app development means building an app tailored to your business goals instead of using a generic template. We work with you to define what the app should do, design the screens and user flow, develop the app, test it on real devices and publish it on Google Play. You control the features, the design and the roadmap.",
      },
      {
        heading: "Why Build an Android App?",
        items: [
          "**Reach a large audience.** Android devices are used across a wide range of regions and price points.",
          "**Stay close to customers.** Push notifications, saved preferences and one-tap access increase repeat use.",
          "**Improve internal operations.** Field staff, delivery teams and sales agents can update records on the go.",
          "**Create new revenue.** Sell products, subscriptions or services directly through the app.",
          "**Use device features.** Camera, GPS, biometric login, offline mode and payments can all be integrated.",
        ],
      },
      {
        heading: "Our Android App Development Services",
        items: [
          "**Business and utility apps** for operations, bookings, tracking and reporting.",
          "**Ecommerce and delivery apps** with catalogues, carts, payments and order tracking.",
          "**On-demand and booking apps** for services, appointments and rentals.",
          "**Social and community apps** with profiles, chat and content feeds.",
          "**Education and training apps** with courses, quizzes and progress tracking.",
          "**Internal enterprise apps** that connect to your CRM, ERP or database.",
          "**App redesign and upgrades** for existing apps that feel outdated or slow.",
          "**Backend and API development** to power your app with secure, scalable servers.",
          "**Play Store publishing** including listing, screenshots, compliance forms and release management.",
          "**Maintenance and support** after launch.",
        ],
      },
      {
        heading: "Native and Cross-Platform Options",
        body: "We help you choose the approach that fits your goals and budget:\n\n### Native Android (Kotlin)\n\nBest when you need the highest performance, deep device integration or Android-specific features.\n\n### Cross-platform (Flutter or React Native)\n\nBest when you want an Android and iOS app from one codebase, which can reduce cost and speed up delivery.\n\nWe explain trade-offs openly, so you can decide with the facts in front of you.",
      },
      {
        heading: "Features We Commonly Build",
        items: [
          "User registration and secure login, including OTP and social login",
          "Push notifications and in-app messaging",
          "Payment gateway integration",
          "Maps, location tracking and geofencing",
          "Camera, file upload and document scanning",
          "Offline mode and data sync",
          "Admin panel to manage users, content and orders",
          "Analytics and crash reporting",
          "Multi-language support",
        ],
      },
      {
        heading: "Our Android Development Process",
        ordered: true,
        items: [
          "**Discovery and planning.** We define your goals, audience, features and success measures.",
          "**UX and UI design.** We create wireframes and visual designs, so you can see and test the flow before development.",
          "**Development.** We build the app in stages and share working builds regularly.",
          "**Quality testing.** We test on multiple devices and Android versions to catch bugs and performance issues.",
          "**Launch.** We prepare the Play Store listing, privacy policy details and release.",
          "**Post-launch support.** We monitor performance, fix issues and plan updates based on user feedback.",
        ],
      },
      {
        heading: "Designed for the Android Ecosystem",
        body: "Android runs on thousands of device models with different screen sizes, processors and manufacturer customisations. We design layouts that adapt to small phones, large phones and tablets, and we test on a range of real devices and Android versions rather than only on an emulator. We follow Google's Material Design principles so the app feels familiar to Android users, and we optimise for battery use, startup time and poor network conditions, because many of your users will not always have a strong connection.",
      },
      {
        heading: "Starting With an MVP",
        body: "If you are launching a new product, we often recommend starting with a minimum viable product. This means building only the core features, putting the app in front of real users and learning what they actually use. It lowers risk and avoids spending money on features nobody wants. Once the MVP is working, we add features in phases.",
      },
      {
        heading: "Why Choose Meta Web Studio for Android App Development?",
        items: [
          "**Practical advice.** We tell you what to build first and what can wait.",
          "**Design and development in one team,** so the final app matches the design.",
          "**Security-minded.** We follow safe practices for data storage, authentication and API communication.",
          "**Transparent scope and pricing.** You see features and costs in writing.",
          "**Long-term partnership.** We can handle updates, new features and Android version changes as your app grows.",
        ],
      },
    ],
    benefits: [
      "Reach customers on India's most used phone platform",
      "Stay in touch through push notifications",
      "A structure ready for new features",
      "Analytics to understand how people use the app",
    ],
    faqs: [
      {
        question: "How much does custom Android app development cost?",
        answer:
          "Cost depends on features, design complexity, integrations and backend requirements. A simple app costs much less than a marketplace or on-demand platform. After a discovery call we give you a clear estimate.",
      },
      {
        question: "How long does it take to develop an Android app?",
        answer:
          "A simple app can take a few weeks. Complex apps with payments, real-time features and admin panels take several months. We agree on milestones from the start.",
      },
      {
        question: "Do you also publish the app on Google Play?",
        answer:
          "Yes. We set up your developer listing, prepare store assets and handle the release process.",
      },
      {
        question: "Can you build the iOS version too?",
        answer:
          "Yes. We can build iOS separately or use a cross-platform approach to cover both.",
      },
    ],
    cta: "Get a Free Quote",
    ctaTitle: "Ready to Build Your Android App?",
    ctaDesc:
      "Tell us your idea, who will use it and what problem it solves. We will recommend a plan and give you a clear quote. Contact Meta Web Studio for a free app consultation.",
  },
  "ios-app-development": {
    title: "iOS App Development",
    seoTitle: "iOS App Development Company | Meta Web Studio",
    seoDesc:
      "Meta Web Studio is an iOS app development company building secure, polished iPhone and iPad apps. From design to App Store launch. Get a free consultation.",
    h1: "iOS App Development Company for Polished, Secure iPhone and iPad Apps",
    intro:
      "Apple users expect apps that feel smooth, look refined and respect their privacy. Meeting that standard takes careful design, clean code and a good understanding of Apple's guidelines. Meta Web Studio is an iOS app development company that helps startups and businesses turn ideas into stable apps, and gets them approved and live on the App Store.",
    sections: [
      {
        heading: "Why Build an iOS App?",
        items: [
          "**Engaged audience.** iPhone users often spend more on apps and subscriptions, which can be valuable for paid products and services.",
          "**Consistent devices.** A smaller range of devices and screen sizes makes it easier to deliver a refined experience.",
          "**Strong security and privacy standards.** Apple's ecosystem supports secure payments, biometric login and data protection.",
          "**Brand perception.** A high-quality iOS app can improve how customers see your business.",
          "**Wider ecosystem.** Your app can connect with Apple Pay, Apple Maps, Face ID, widgets and notifications.",
        ],
      },
      {
        heading: "Our iOS App Development Services",
        items: [
          "**Custom iOS app development** for iPhone and iPad.",
          "**Business apps** that streamline bookings, orders, support and internal operations.",
          "**Ecommerce and subscription apps** with secure payments and in-app purchases.",
          "**Healthcare, fitness and wellness apps** with careful data handling.",
          "**Education and learning apps** with video, quizzes and progress tracking.",
          "**On-demand and marketplace apps** connecting customers and service providers.",
          "**Backend and API development** for secure data storage, user accounts and admin dashboards.",
          "**App Store submission** including metadata, screenshots, privacy details and review support.",
          "**App redesign and modernisation** to meet current iOS design standards.",
          "**Maintenance and updates** to keep your app compatible with new iOS versions.",
        ],
      },
      {
        heading: "Native iOS or Cross-Platform?",
        body: "The right approach depends on your goals:\n\n### Native iOS (Swift and SwiftUI)\n\nThe best choice when you want top performance, smooth animation, deep access to Apple features or a premium user experience.\n\n### Cross-platform (Flutter or React Native)\n\nA good option when you need iOS and Android apps together, with shared code to reduce cost and time to market.\n\nWe explain the pros and cons openly and recommend what suits your project, rather than pushing a single technology.",
      },
      {
        heading: "Features We Build Into iOS Apps",
        items: [
          "Secure sign-in with email, OTP, Apple ID and Face ID or Touch ID",
          "Push notifications with segmentation and scheduling",
          "Apple Pay, Stripe and in-app purchase integration",
          "Maps, location and real-time tracking",
          "Camera, photo library and document upload",
          "Offline access and background sync",
          "Widgets and shortcuts for quick access",
          "Admin panels for managing content, users and analytics",
          "Multi-language and accessibility support",
        ],
      },
      {
        heading: "Our iOS App Development Process",
        ordered: true,
        items: [
          "**Discovery.** We understand your goals, audience, competitors and the problem the app should solve.",
          "**Scope and roadmap.** We define features and decide what belongs in version one.",
          "**UX and UI design.** We design screens that follow Apple's Human Interface Guidelines and your brand style.",
          "**Development.** We build in sprints and give you regular builds to test, typically through TestFlight.",
          "**Testing.** We test across devices and iOS versions, and review performance, security and usability.",
          "**App Store submission.** We prepare your listing, privacy information and screenshots, and handle review feedback.",
          "**Launch and support.** We monitor crashes and reviews, and plan updates.",
        ],
      },
      {
        heading: "Designing to Apple's Standards",
        body: "iOS users notice details. We follow Apple's Human Interface Guidelines for navigation, spacing, typography and gestures, so your app feels natural on iPhone and iPad. We support Dynamic Type, dark mode and accessibility features such as VoiceOver where appropriate, and we design for different screen sizes, including the notch and Dynamic Island. Small touches like smooth transitions, haptic feedback and clear loading states make an app feel finished, and they are part of every iOS project we deliver.",
      },
      {
        heading: "Getting Through App Store Review",
        body: "Apple reviews every app before it appears on the App Store. Apps are commonly rejected for reasons such as incomplete features, unclear privacy information, broken links or login issues. We build with Apple's guidelines in mind from the start, test the full review path, prepare demo accounts and write clear submission notes, so that the approval process is as smooth as possible.",
      },
      {
        heading: "Security and Privacy",
        body: "Customers trust apps with personal information, so we treat security as part of the design:",
        items: [
          "Encrypted data transfer and secure API authentication",
          "Safe storage of sensitive information using Apple's recommended methods",
          "Clear permission requests that explain why access is needed",
          "Privacy policy and data handling that match regulations and store requirements",
        ],
      },
      {
        heading: "Why Choose Meta Web Studio as Your iOS App Development Company?",
        items: [
          "**Design-conscious engineering.** Apps that look right and work properly.",
          "**Clear communication.** You know what is being built, when it will be ready and what it costs.",
          "**Start small, scale smart.** We help you launch an MVP, then grow based on real usage.",
          "**End-to-end capability.** From backend to design to publishing to marketing, we can handle every stage.",
          "**Reliable support.** We stay with you after launch for updates, improvements and new features.",
        ],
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
        question: "How much does iOS app development cost?",
        answer:
          "The cost depends on features, design requirements, integrations and whether you need a backend and admin panel. We provide a clear estimate after a discovery call.",
      },
      {
        question: "How long does it take to build an iOS app?",
        answer:
          "A simple app can take a few weeks, while a feature-rich app can take several months. We agree on a milestone plan at the start.",
      },
      {
        question: "Will you handle App Store submission?",
        answer:
          "Yes. We prepare your App Store listing, submit the app and respond to review feedback.",
      },
      {
        question: "Can I get both iOS and Android apps?",
        answer:
          "Yes. We can build them separately or use a cross-platform approach that covers both.",
      },
    ],
    cta: "Get a Free Quote",
    ctaTitle: "Ready to Launch Your iOS App?",
    ctaDesc:
      "Share your idea and your audience, and we will suggest the best way to build it. Contact Meta Web Studio for a free iOS app consultation.",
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
    seoTitle: "AI SEO Services & GEO Optimization | Meta Web Studio",
    seoDesc:
      "AI SEO services that help your brand rank on Google and get cited by ChatGPT, Gemini and Perplexity. GEO strategy and content by Meta Web Studio.",
    h1: "AI SEO Services That Help You Rank on Google and Get Cited by AI Search",
    intro:
      "Search is changing. People still use Google, but they also ask ChatGPT, Gemini, Perplexity and AI-generated search summaries for recommendations. If your business is not mentioned in those answers, you are losing visibility to competitors who are. Meta Web Studio offers AI SEO services that combine strong traditional search optimisation with GEO, or Generative Engine Optimization, so that your brand can be found in both classic search results and AI-generated answers.",
    sections: [
      {
        heading: "What Are AI SEO Services?",
        body: "AI SEO services have two sides:\n\n1. **Using AI to improve SEO work.** Faster keyword research, content briefs, technical audits, clustering and reporting, always checked by humans.\n2. **Optimising your brand for AI search.** Making your content easy for AI systems to understand, trust and cite when they answer user questions.\n\nGood AI SEO does not replace fundamentals. Your site still needs fast pages, clear structure, helpful content and authority. AI simply raises the bar on clarity and credibility.",
      },
      {
        heading: "What Is GEO (Generative Engine Optimization)?",
        body: "GEO is the practice of shaping your content and online presence so that AI tools mention, summarise or recommend your business. When someone asks \"Who is a good web development agency for small businesses?\" or \"How do I choose a CRM?\", AI systems pull from sources they consider clear, consistent and trustworthy.\n\nGEO focuses on:",
        items: [
          "**Clear answers.** Pages that answer real questions directly, near the top of the content.",
          "**Structured content.** Headings, lists, tables and FAQs that are easy for machines to parse.",
          "**Entity clarity.** Consistent information about who you are, what you do and where you operate.",
          "**Authority signals.** Mentions, reviews, citations and quality backlinks from trusted sources.",
          "**Schema markup.** Structured data that helps search engines understand your pages.",
          "**Fresh, accurate content.** Pages that are updated and factually reliable.",
        ],
      },
      {
        heading: "Our AI SEO and GEO Services",
        items: [
          "**SEO and AI visibility audit.** We review your technical health, content, backlinks and how your brand appears in AI answers today.",
          "**Keyword and question research.** We find the terms and questions your buyers use, including conversational queries asked to AI tools.",
          "**Content strategy and creation.** We plan and write helpful pages, guides and FAQs built around real search intent.",
          "**On-page optimisation.** Titles, meta descriptions, headings, internal links, images and page structure.",
          "**Technical SEO.** Speed, crawlability, indexing, mobile usability, sitemaps and Core Web Vitals.",
          "**Schema and structured data.** Organisation, service, FAQ, article and product markup where relevant.",
          "**Local SEO.** Google Business Profile optimisation, local citations and review strategy for location-based businesses.",
          "**Link building and digital PR.** Earning mentions and links from relevant, reputable websites.",
          "**AI mention tracking.** We check how your brand appears across major AI platforms and track improvement over time.",
          "**Monthly reporting.** Plain-language reports on rankings, traffic, leads and AI visibility.",
        ],
      },
      {
        heading: "How We Work",
        ordered: true,
        items: [
          "**Discovery.** We learn about your services, customers, competitors and goals.",
          "**Audit.** We identify technical problems, content gaps and opportunities in both traditional and AI search.",
          "**Strategy.** We prioritise actions by impact and effort, and give you a clear roadmap.",
          "**Implementation.** We fix technical issues, optimise pages, publish content and build authority.",
          "**Measurement.** We track rankings, traffic, enquiries and AI citations.",
          "**Refinement.** We improve what works and replace what does not, month after month.",
        ],
      },
      {
        heading: "Why AI SEO Needs Human Judgement",
        body: "AI tools can produce content quickly, but speed alone does not create trust. Search engines and AI systems both favour content that is accurate, original and genuinely helpful. We use AI to speed up research and analysis, then rely on human strategy, editing and fact checking. Every page we publish has a clear purpose, a real audience and information you can stand behind.",
      },
      {
        heading: "Who Benefits From AI SEO Services?",
        items: [
          "**Service businesses** that rely on enquiries from search",
          "**Agencies and consultants** who want to be recommended in AI-generated answers",
          "**Ecommerce brands** competing for product and category searches",
          "**SaaS and tech companies** targeting comparison and how-to queries",
          "**Local businesses** that want visibility in maps and nearby searches",
          "**Businesses with an older website** that has lost traffic as search behaviour changed",
        ],
      },
      {
        heading: "Why Choose Meta Web Studio?",
        items: [
          "**Fundamentals first.** We fix the basics that actually move rankings before chasing trends.",
          "**Prepared for AI search.** Our content and site structure are designed for both Google and AI platforms.",
          "**Honest expectations.** SEO takes time. We explain what to expect and report progress clearly.",
          "**Web development in-house.** We can fix site speed, structure and design issues ourselves instead of sending a list to someone else.",
          "**Complete marketing support.** We can also manage Google Ads, Meta Ads and social media to complement your organic growth.",
        ],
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
        question: "What is the difference between SEO and GEO?",
        answer:
          "SEO focuses on ranking in traditional search results. GEO focuses on being understood, trusted and cited by AI-generated answers. The two overlap, and strong SEO is a good foundation for GEO.",
      },
      {
        question: "How much do AI SEO services cost?",
        answer:
          "Cost depends on your industry, competition, website size and goals. After an audit, we provide a monthly plan with clear deliverables.",
      },
      {
        question: "How long does AI SEO take to show results?",
        answer:
          "Many sites see early improvements in a few months, while competitive keywords take longer. We track progress monthly so you can see movement along the way.",
      },
      {
        question: "Can you guarantee rankings or AI mentions?",
        answer:
          "No honest agency can. We can improve the factors that influence visibility and show measurable progress, but search engines and AI platforms make their own decisions.",
      },
    ],
    cta: "Get a Free Quote",
    ctaTitle: "Get Found Where Your Customers Are Searching",
    ctaDesc:
      "Ask us for an SEO and AI visibility audit. We will show you where you stand today and what to fix first. Contact Meta Web Studio to start with a free audit discussion.",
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
  return content.sections.some((s) => /process|how (we|i) (build|work)/i.test(s.heading));
}
