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
};

export type ProcessStep = { step: string; title: string; desc: string };

// =============================================================================
// Categories
// =============================================================================

export const CATEGORY_CONTENT: Record<string, CategoryContent> = {
  "website-designing": {
    title: "Website Designing",
    shortDesc: "Clean, mobile-first designs for business sites, online stores and redesigns.",
    seoTitle: "Website Designing Services for Business | Meta Web Studio",
    seoDesc:
      "Website designing services for businesses: new designs, redesigns, online stores and mobile-friendly layouts. Get a free quote.",
    h1: "Website Designing Services That Help Visitors Take Action",
    intro:
      "A website has a few seconds to show visitors they are in the right place. Good design makes your offer clear, guides the eye and makes getting in touch easy. Every layout is built mobile-first, planned for search, and tested before launch.",
    sections: [
      {
        heading: "What's included",
        body: "Business websites, landing pages and [eCommerce website designing](/services/website-designing/ecommerce-website-designing), [website redesigning](/services/website-designing/website-redesigning) for outdated sites, and [mobile responsive designing](/services/website-designing/mobile-responsive-designing) so your site works on every screen.",
        items: [
          "Page layout planned around your goals, not a recycled template",
          "Colours and fonts that match your brand",
          "Clear page structure and navigation",
          "Layouts for mobile, tablet and desktop",
          "Clear calls to action on every key page",
          "Contact forms, WhatsApp button and click-to-call",
          "Basic on-page SEO: titles, descriptions, headings and image names",
          "Fast loading images and clean code",
        ],
      },
      {
        heading: "Design starts with your customer",
        body: "Before choosing colours, I look at who visits, what they want to know and what you want them to do next. That decides which pages you need and what goes at the top of each one.",
      },
      {
        heading: "Design and build by one person",
        body: "One person handles design and build, so nothing gets lost between a designer and a developer. You get a fixed price and scope before work starts. After launch, my [SEO service](/services/digital-marketing/search-engine-optimization) can help your new site get found, and my [development service](/services/website-development) can add features as you grow. See sample designs in my [portfolio](/portfolio).\n\nPlanning a new site? My [high-converting website design checklist](/blog/high-converting-website-design-checklist) shows what every page needs before launch.",
      },
      {
        heading: "Timeline",
        body: "A 5 to 8 page business website usually takes 2 to 4 weeks. I confirm the timeline in writing before I start.",
      },
    ],
    faqs: [
      {
        question: "What is the cost of website designing in India?",
        answer:
          "Business websites at Meta Web Studio start from around ₹25,000. Price depends on pages, custom design and features. Visit my [pricing page](/pricing) or request a free quote.",
      },
      {
        question: "Can you design around my existing logo?",
        answer: "Yes. Your logo and brand colours can be the starting point.",
      },
      {
        question: "Will I see the design before development?",
        answer: "The design is shared for your feedback before the pages are built.",
      },
      { question: "How many revisions are included?", answer: "Two rounds of design revisions are included." },
      {
        question: "Do I need to provide the content?",
        answer:
          "Share your services, photos and business details. The page structure helps you see what is needed. I can also write the content for an additional fee.",
      },
      {
        question: "Will my website work on mobile?",
        answer:
          "Yes. Every website I design is mobile-first and tested on common phone and tablet sizes. Read more on [mobile responsive designing](/services/website-designing/mobile-responsive-designing).",
      },
      {
        question: "Can you redesign my existing website without losing my Google rankings?",
        answer:
          "A careful redesign keeps the risk low. I keep important URLs, set proper redirects and preserve useful content. See my [website redesigning service](/services/website-designing/website-redesigning).",
      },
      {
        question: "Do you design websites for businesses across India?",
        answer: "Yes. I work with clients across India, mostly over calls and WhatsApp.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "website-development": {
    title: "Website Development",
    shortDesc: "WordPress, PHP, eCommerce and custom CRM software built to scale.",
    seoTitle: "Website Development Services in India | Meta Web Studio",
    seoDesc:
      "Website development services in India: WordPress, PHP, eCommerce and CRM development for growing businesses. Get a free quote.",
    h1: "Website Development Services for Growing Businesses",
    intro:
      "Development turns a design into a working website: pages that load, forms that send, and features your team and customers can use.",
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
        body: "WordPress suits sites you want to edit often. PHP suits custom features. An online store needs cart and payment handling. The choice follows your requirements, not the other way round.",
      },
      {
        heading: "How I build",
        body: "I start with your goals and a clear scope. Then I design, develop and test in stages, so you see progress and can give feedback early. Pages are built for speed, clean code and basic SEO from the start. Not sure between WordPress and a custom framework? Read my guide on [WordPress vs Next.js for business](/blog/wordpress-vs-nextjs-for-business). Want a design-first approach? See my [website designing](/services/website-designing) service.",
      },
      {
        heading: "My standards",
        body: "Clean, documented code. Speed and security checks before launch. SEO-friendly structure. Full ownership of code and data handed over to you.",
      },
    ],
    faqs: [
      {
        question: "How much does a business website cost?",
        answer: "Business websites start from about ₹25,000. Pages and features change the final price.",
      },
      {
        question: "Who writes the content?",
        answer: "You share business details and the content is structured around them. Ask for writing help if you need it.",
      },
      { question: "Can you work on an existing website?", answer: "Yes. The current code and platform are reviewed first." },
      {
        question: "Which technology should I choose for my website?",
        answer:
          "It depends on your needs. WordPress suits most business sites and is easy to edit. Custom frameworks suit complex web apps. I recommend what fits after understanding your goals. This [WordPress vs Next.js guide](/blog/wordpress-vs-nextjs-for-business) explains the difference.",
      },
      {
        question: "Do you build online stores?",
        answer:
          "Yes. See my [eCommerce website development](/services/website-development/ecommerce-website-development) service for payment gateway, shipping and inventory setups.",
      },
      {
        question: "Can you build a custom CRM for my business?",
        answer:
          "Yes. My [CRM software development](/services/website-development/crm-software-development) covers lead tracking, customer records, reports and user roles.",
      },
      {
        question: "Will the website be SEO-ready?",
        answer:
          "I build with clean code, fast loading, proper headings and meta tags. For ongoing growth, add my [SEO service](/services/digital-marketing/search-engine-optimization).",
      },
    ],
    cta: "Get a Free Quote",
  },
  "graphics-designing": {
    title: "Graphics Designing",
    shortDesc: "Logos, brochures and social media creatives that match your brand.",
    seoTitle: "Graphic Design Company in India | Meta Web Studio",
    seoDesc:
      "Graphic design in India: logos, brochures and social media posts that match your brand. Clean, professional work delivered on time. Free quote.",
    h1: "Graphic Design Company in India for Logos, Brochures and Social Posts",
    intro:
      "Good design makes a business look trustworthy. We create logos, brochures and social media graphics that match your brand and work across web and print.",
    sections: [
      {
        heading: "What we design",
        body: "[Logo designing](/services/graphics-designing/logo-designing) for a clear brand identity, [PDF brochure design](/services/graphics-designing/pdf-brochure-design) for company profiles and offers, and [social media post design](/services/graphics-designing/social-media-post-design) for consistent, scroll-stopping content. Pair your new brand with a [website](/services/website-designing) and promote it through [social media marketing](/services/digital-marketing/social-media-marketing). See our [Veloce EV brand identity project](/portfolio/veloce-ev-brand-identity).",
      },
      {
        heading: "Why consistency matters",
        body: "A matching logo, colours, fonts and layout style make a small business look established. We give you a simple guide so anyone on your team can follow it.",
      },
    ],
    faqs: [
      {
        question: "How many logo concepts do I get?",
        answer:
          "You get 3 original logo concepts, then revisions on the concept you choose. See my [logo designing](/services/graphics-designing/logo-designing) service for the full process.",
      },
      {
        question: "Do I get the source files?",
        answer:
          "Yes. After final payment you receive the final files in PNG, SVG and PDF, with colour and black-and-white versions and a transparent background.",
      },
      { question: "Can you design a full brand kit?", answer: "Yes, including colors, fonts and usage guidelines." },
    ],
    cta: "Get a Design Quote",
  },
  "mobile-app-development": {
    title: "Mobile App Development",
    shortDesc: "Android and iOS apps from idea to Play Store and App Store.",
    seoTitle: "Mobile App Development Company in India | Meta Web Studio",
    seoDesc:
      "Android and iOS app development in India. From idea and design to launch and support. Apps built for real business use. Free consultation.",
    h1: "Mobile App Development Company in India: Android and iOS",
    intro:
      "We design and build mobile apps for businesses that want to serve customers, run operations or launch a product. From a first idea to the app store release, we keep the scope clear and the process visible.",
    sections: [
      {
        heading: "Our app services",
        body: "[Android app development](/services/mobile-app-development/android-app-development) and [iOS app development](/services/mobile-app-development/ios-app-development), UI/UX design, backend and API integration, testing and store submission, and post-launch support. For a companion website or admin panel, see [website development](/services/website-development). To get users, add [digital marketing](/services/digital-marketing). See my [SwiftRide mobility app concept design](/portfolio/swiftride-mobility-app).",
      },
      {
        heading: "Our approach",
        body: "We begin with the problem the app must solve, build a clickable prototype for your approval, then develop in short phases so you see progress every week.",
      },
    ],
    faqs: [
      {
        question: "How much does a mobile app cost?",
        answer:
          "Mobile apps start from around ₹2,00,000, including UI design, development and store publishing. The final cost depends on features, platforms and backend needs, and we give a fixed quote after a discovery call.",
      },
      { question: "Do you build for both Android and iOS?", answer: "Yes, together or one at a time." },
      { question: "Do you help publish the app?", answer: "Yes, including store listing setup and submission." },
    ],
    cta: "Discuss Your App Idea",
  },
  "digital-marketing": {
    title: "Digital Marketing",
    shortDesc: "SEO, AI search optimisation, Google Ads, Meta Ads and social media.",
    seoTitle: "Digital Marketing Services for Business | Meta Web Studio",
    seoDesc: "Digital marketing services: SEO, AI SEO, Google Ads, Meta Ads and social media marketing tied to your goals. Get a quote.",
    h1: "Digital Marketing Services Focused on Enquiries",
    intro:
      "Marketing works when the right people find you and know what to do next. The channel mix depends on your business, budget and how soon you need leads.",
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
        body: "Marketing works best when the website behind it converts. If yours needs work, my [website designing](/services/website-designing) and [development](/services/website-development) work can fix it first, so ad spend and SEO effort are not wasted.\n\nSee how this comes together in my [ScalePulse B2B growth concept design](/portfolio/scalepulse-b2b-growth-engine), and read my [AI SEO and GEO guide](/blog/ai-seo-geo-optimization-guide) to see where search is heading.",
      },
      {
        heading: "How I report",
        body: "Every month you get a plain-language report showing leads, cost per lead and what I will improve next. No confusing charts of numbers that do not matter.",
      },
    ],
    faqs: [
      {
        question: "Which digital marketing service should I start with?",
        answer:
          "If you need leads quickly, start with [Google Ads](/services/digital-marketing/google-adwords-ppc) or [Meta Ads](/services/digital-marketing/meta-ads-lead-generation). For long-term, lower-cost traffic, start with [SEO](/services/digital-marketing/search-engine-optimization). Many businesses combine both.",
      },
      { question: "How much should I spend on ads?", answer: "Start with an amount you can test, then adjust using lead quality." },
      { question: "Are ad charges included in fees?", answer: "Ad spend is paid to the platform and is separate from service fees." },
      { question: "Can you guarantee leads?", answer: "No. Results are tracked and campaigns improved." },
      {
        question: "How long does SEO take to show results?",
        answer: "SEO usually takes a few months to build momentum, depending on competition and site health. Paid ads can produce enquiries faster.",
      },
      {
        question: "Do you guarantee rankings?",
        answer: "No. Anyone who guarantees rankings is overpromising. I commit to clear work, transparent reporting and steady improvement.",
      },
    ],
    cta: "Get a Free Quote",
  },
};

/** Default delivery process per category, shown on service pages that do not describe their own. */
export const CATEGORY_PROCESS: Record<string, ProcessStep[]> = {
  "website-designing": [
    { step: "01", title: "Brief & Research", desc: "I learn your business, customers and competitors, and the action you want visitors to take." },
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
    { step: "01", title: "Problem & Scope", desc: "You and I agree on the problem the app solves and the features for version one." },
    { step: "02", title: "Clickable Prototype", desc: "You approve the screens and flow before development begins." },
    { step: "03", title: "Build in Phases", desc: "Short development phases, with progress you can test every week." },
    { step: "04", title: "Store Launch", desc: "Play Store and App Store publishing, then bug fixes and updates." },
  ],
  "digital-marketing": [
    { step: "01", title: "Review & Measure", desc: "I look at your website, competitors and analytics, and set up enquiry tracking before anything else." },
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
    seoTitle: "eCommerce Website Design Services | Meta Web Studio",
    seoDesc:
      "eCommerce website design services with clear product pages, simple navigation and an easy checkout on mobile. Request a quote.",
    h1: "eCommerce Website Design Services for Online Stores",
    intro:
      "Shoppers leave when they cannot find a product or understand the next step. Store design is about making browsing and buying feel easy.",
    sections: [
      {
        heading: "What's included",
        body: "Home, category and product page layouts, cart and checkout screens, trust elements (reviews, returns, secure payments) and mobile-first shopping views. When your design is ready, my [eCommerce website development](/services/website-development/ecommerce-website-development) work builds it on the platform that suits you. See an example in my [LuxeCart fashion store concept design](/portfolio/luxecart-fashion-store), and more sample designs in my [portfolio](/portfolio).",
        items: [
          "Home page with clear offers and best sellers",
          "Category pages with search, filters and sorting",
          "Product pages with large images, reviews and clear delivery details",
          "Cart and one-page checkout",
          "Trust elements: secure payment badges, return policy and customer reviews",
        ],
      },
      {
        heading: "Product pages that answer questions",
        body: "Photos, price, size or variant options, delivery details and returns information should be easy to find. The design gives each one a clear place.",
      },
      { heading: "Platforms", body: "WooCommerce, Shopify and custom stores." },
      {
        heading: "Why design matters for sales",
        body: "Clear product pages and fewer checkout steps make it easier for shoppers to finish an order. I design with that in mind and recommend what to test after launch. [Social media post design](/services/graphics-designing/social-media-post-design) in the same style keeps your store and your posts looking like one brand.\n\nOnline stores at Meta Web Studio start from around ₹60,000. Read my guide to [eCommerce website development cost in India](/blog/ecommerce-website-development-cost-india) or see the [pricing](/pricing).",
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
      { question: "Will it work on phones?", answer: "Yes. Layouts are planned for small screens first." },
      {
        question: "Which platform do you use for online stores?",
        answer:
          "I choose based on your needs, commonly WooCommerce on WordPress or Shopify, and a custom build when your business model needs it.",
      },
      {
        question: "Can you integrate Indian payment gateways and UPI?",
        answer: "Yes. I set up gateways such as Razorpay and PayU with UPI, cards, net banking, wallets and cash on delivery.",
      },
      {
        question: "Do you also market the store?",
        answer:
          "Yes, through [SEO](/services/digital-marketing/search-engine-optimization) and [Meta Ads](/services/digital-marketing/meta-ads-lead-generation).",
      },
      { question: "Can I add products myself?", answer: "Yes, I show you how." },
    ],
    cta: "Get a Free Quote",
  },
  "website-redesigning": {
    title: "Website Redesigning",
    seoTitle: "Website Redesign Services | Meta Web Studio",
    seoDesc:
      "Website redesign services to refresh an outdated or slow site while protecting useful content and search rankings. Get a quote.",
    h1: "Website Redesign Services for Outdated Websites",
    intro:
      "If your site looks dated, is hard to use on a phone or no longer describes your business, a redesign can fix it without throwing away what already works.",
    sections: [
      {
        heading: "What's included",
        items: [
          "Review of current pages and content",
          "New layout and visual style",
          "Redirect plan for changed URLs",
          "Checks before and after launch",
        ],
      },
      {
        heading: "Redesign without losing search traffic",
        body: "Changing URLs or removing pages carelessly can hurt rankings. Existing pages are listed first, useful content is kept and old addresses are redirected to new ones.",
      },
      {
        heading: "My redesign process",
        ordered: true,
        items: [
          { title: "Audit", desc: "I review design, speed, SEO and traffic to see what to keep and what to change." },
          { title: "Plan", desc: "I map old URLs to new ones to protect the rankings you have." },
          { title: "Redesign", desc: "New look, better structure and a stronger message." },
          { title: "Redirect and launch", desc: "301 redirects, testing and submission to Google Search Console." },
        ],
      },
      {
        heading: "Signs you need a redesign",
        items: ["Slow loading", "Not mobile-friendly", "Outdated look", "High bounce rate", "Difficult to update", "Low enquiries"],
      },
      {
        heading: "Part of a complete website service",
        body: "A redesign is one of my [website designing services](/services/website-designing). I make every redesign [mobile responsive](/services/website-designing/mobile-responsive-designing), and after relaunch my [SEO service](/services/digital-marketing/search-engine-optimization) can help the new site climb further. Use my [website design checklist](/blog/high-converting-website-design-checklist) to see what to improve first.",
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
          "The risk is low when it is done carefully. I map every old URL to its new page, keep important content and set up 301 redirects before launch.",
      },
      { question: "Do I need a new domain?", answer: "No. Your current domain can stay." },
      { question: "Can only some pages be redesigned?", answer: "Yes. The scope can cover key pages first." },
      {
        question: "Can you keep my existing content?",
        answer: "Yes. I can reuse, improve or rewrite your content, whatever serves your visitors and SEO best.",
      },
      {
        question: "How much does a website redesign cost?",
        answer: "Redesigns start from around ₹20,000. You get a fixed quote after a free website review. See the [pricing](/pricing).",
      },
    ],
    cta: "Get a Free Quote",
  },
  "mobile-responsive-designing": {
    title: "Mobile Responsive Designing",
    seoTitle: "Responsive Website Design Services | Meta Web Studio",
    seoDesc: "Responsive website design that reads well and works smoothly on phones, tablets and desktops. Get a free quote.",
    h1: "Responsive Website Design for Every Screen",
    intro:
      "Many of your visitors will arrive on a phone. A responsive website adjusts its layout so text stays readable and buttons stay easy to tap.",
    sections: [
      {
        heading: "What's included",
        items: [
          "Flexible layouts that adapt to every screen size",
          "Text and buttons that are easy to read and tap",
          "Menus that work with a thumb",
          "Images that load fast on mobile data",
          "Forms that are easy to fill on mobile",
          "Testing across common screen sizes",
        ],
      },
      {
        heading: "More than shrinking the desktop page",
        body: "On a small screen the order of information matters. Key details and contact options move up, and heavy elements are reduced so pages load sooner.",
      },
      { heading: "How I test", body: "On real Android and iPhone devices and in common browsers, not only in a desktop preview." },
      {
        heading: "When responsive fixes are not enough",
        body: "If the site is old or slow at its core, a full [website redesign](/services/website-designing/website-redesigning) is often cheaper than patching it. Every website from my [website designing](/services/website-designing) and [website development](/services/website-development) work is mobile-first from day one, and a fast mobile site gives my [SEO work](/services/digital-marketing/search-engine-optimization) a strong base.",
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
          "Often yes. I review your current code first. Older sites may be easier to rebuild, and I recommend that only if it is more cost-effective.",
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
    cta: "Get a Free Quote",
  },

  // ---------------------------------------------------------------- Website Development
  "wordpress-website-development": {
    title: "WordPress Website Development",
    seoTitle: "WordPress Website Development Company | Meta Web Studio",
    seoDesc:
      "Looking for a WordPress development company? Get an editable, mobile-friendly WordPress website with direct developer support.",
    h1: "WordPress Website Development for Easy-to-Manage Sites",
    intro:
      "If you are comparing a WordPress development company with a direct developer, here you discuss your site with the person building it. WordPress lets you update text, images and posts without code.",
    sections: [
      {
        heading: "What's included",
        items: ["Custom design", "Elementor setup", "Plugin setup for forms, SEO and speed", "Handover guidance for editing"],
      },
      {
        heading: "What I build with WordPress",
        body: "Company websites, service sites, blogs, landing pages, membership and booking features, and WooCommerce stores. I also handle migrations, speed tuning and security hardening. Need a store? See [eCommerce website development](/services/website-development/ecommerce-website-development). Unsure whether WordPress is right? Read [WordPress vs Next.js for business](/blog/wordpress-vs-nextjs-for-business).",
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
        body: "Too many plugins and heavy themes slow a site down. Only what the site needs is installed, images and caching are optimised, and updates are planned carefully. Every page is structured for SEO, so the site stays fast as it grows. This is one of my [website development services](/services/website-development).",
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
        question: "Can I edit the website myself?",
        answer: "Yes. That is one of the main reasons to choose WordPress, and I provide a short training video.",
      },
      {
        question: "Can you move my old site to WordPress?",
        answer: "Yes, with a plan for content and redirects, so your URLs and content are preserved.",
      },
      { question: "Do you build WooCommerce stores?", answer: "Yes. WooCommerce is a common way to add a store to WordPress." },
      {
        question: "Is WordPress good for SEO?",
        answer:
          "Yes, when built properly with clean code, fast hosting and good structure. Learn more about my [SEO services](/services/digital-marketing/search-engine-optimization).",
      },
      { question: "Do you build custom plugins?", answer: "Yes, for features that off-the-shelf plugins do not cover." },
      { question: "Can you convert my Figma design to WordPress?", answer: "Yes, pixel-accurate and fully responsive." },
    ],
    cta: "Get a Free Quote",
  },
  "php-website-development": {
    title: "PHP Website Development",
    seoTitle: "PHP Website Development in India | Meta Web Studio",
    seoDesc: "Custom PHP website development for business logic, portals and dashboards. Secure, fast and scalable.",
    h1: "PHP Website Development Company in India",
    intro:
      "When your project needs custom logic that a ready-made CMS cannot handle, PHP gives you full control. We build dynamic websites, portals and business tools that are secure, well-structured and easy to extend.",
    sections: [
      {
        heading: "Typical PHP projects",
        items: [
          "Customer or vendor portals",
          "Booking and appointment systems",
          "Membership and login-based websites",
          "Custom admin dashboards",
          "Directory and listing websites",
          "API and third-party integrations",
        ],
      },
      { heading: "Technology", body: "PHP, Laravel, MySQL, REST APIs, secure authentication and server-side validation." },
      {
        heading: "Security",
        body: "Input validation, protection against SQL injection and cross-site scripting, and secure password handling are built into every project.",
      },
      {
        heading: "PHP or something simpler?",
        body: "If you mainly need pages you can edit yourself, [WordPress website development](/services/website-development/wordpress-website-development) is usually faster and cheaper. If you need to manage leads and teams, look at [CRM software development](/services/website-development/crm-software-development). See all our [website development services](/services/website-development).",
      },
    ],
    benefits: [
      "A web application built exactly around your workflow",
      "Lower running costs on widely available PHP hosting",
      "Code you fully own and can extend later",
      "Reliable performance as your users and data grow",
    ],
    faqs: [
      {
        question: "Can you maintain an existing PHP website?",
        answer: "Yes. We review the code, fix urgent issues and then offer monthly maintenance and upgrades.",
      },
      { question: "Will I get the source code?", answer: "Yes. Once the project is paid in full, you own the complete source code and database." },
      {
        question: "How much does a custom PHP web app cost?",
        answer: "Custom web apps start from around ₹1,50,000. The final price depends on modules and integrations. See our [pricing](/pricing).",
      },
    ],
    cta: "Share Your Requirements",
  },
  "ecommerce-website-development": {
    title: "eCommerce Website Development",
    seoTitle: "eCommerce Website Development Company | Meta Web Studio",
    seoDesc:
      "Need an eCommerce website development company? Online stores with catalogue, cart, payments and order management. Get a quote.",
    h1: "eCommerce Website Development for Your Online Store",
    intro:
      "Whether you are searching for an eCommerce website development company or a developer you can speak to directly, the goal is the same: a store that takes orders reliably.",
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
        body: "A store sells when it is easy to use and easy to find. My [eCommerce website designing](/services/website-designing/ecommerce-website-designing) work plans product pages and checkout for conversions. After launch, my [SEO service](/services/digital-marketing/search-engine-optimization) helps shoppers find you on Google and my [Meta Ads service](/services/digital-marketing/meta-ads-lead-generation) brings traffic from Facebook and Instagram. See an example in my [LuxeCart fashion store concept design](/portfolio/luxecart-fashion-store).",
      },
      {
        heading: "How I build your online store",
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
        body: "WooCommerce suits businesses that want full control and no platform fee. Shopify suits teams that want a simple managed setup. Custom builds suit unique business models. I recommend after understanding your catalogue and budget.",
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
          "Stores start from about ₹60,000. The number of products, custom features and integrations change the price, and you get a fixed quote before work starts. Read my full guide to [eCommerce website development cost in India](/blog/ecommerce-website-development-cost-india) or see the [pricing](/pricing).",
      },
      { question: "Can I add products myself?", answer: "Yes, through the store's admin panel." },
      {
        question: "Which payment methods can be added?",
        answer:
          "UPI, cards, net banking and cash on delivery. Online payments are usually handled through a payment gateway, subject to its approval.",
      },
      {
        question: "Which platform do you build online stores on?",
        answer:
          "Commonly WooCommerce on WordPress or Shopify, and a custom build for unique business models. I choose based on your catalogue, budget and how you want to manage the store.",
      },
      {
        question: "How long does it take to build an online store?",
        answer:
          "Usually 6 to 12 weeks, depending on catalogue size, custom features and how quickly content is ready. I confirm the timeline in writing.",
      },
      {
        question: "Are you an eCommerce development company near me?",
        answer: "I work with clients across India, over calls, WhatsApp and video meetings.",
      },
      {
        question: "Can you add new features to my store later?",
        answer: "Yes. I offer ongoing support and can add features as your business grows.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "crm-software-development": {
    title: "CRM Software Development",
    seoTitle: "CRM Software Development in India | Meta Web Studio",
    seoDesc: "Custom CRM software for leads, customers, teams and reports. Built around your process. Free consultation.",
    h1: "CRM Software Development Company in India",
    intro:
      "Ready-made CRMs often force you to change how you work. A custom CRM is built around your exact process: how leads arrive, who follows up, what documents you collect and how you report.",
    sections: [
      {
        heading: "What a custom CRM can include",
        items: [
          "Lead capture from website forms, WhatsApp and ads",
          "Lead stages, assignment and follow-up reminders",
          "Customer profiles with notes and document upload",
          "Role-based access for admins, managers and staff",
          "Call logs and activity history",
          "Payout, commission or invoice tracking",
          "Dashboards and downloadable reports",
        ],
      },
      {
        heading: "Who it is for",
        body: "Finance and loan agents, real estate teams, education consultants, agencies and any business with a repeatable sales process.",
      },
      {
        heading: "How we build",
        body: "Requirement workshop, prototype for your approval, phased development, training and support. You can start with core features and add modules later.",
      },
      {
        heading: "Connect your CRM to your marketing",
        body: "A CRM works best when leads flow in automatically. We connect it to your website forms, [Meta Ads lead campaigns](/services/digital-marketing/meta-ads-lead-generation) and [Google Ads](/services/digital-marketing/google-adwords-ppc). CRM projects are part of our [website development services](/services/website-development), alongside custom [PHP development](/services/website-development/php-website-development).",
      },
    ],
    benefits: [
      "No more leads lost in spreadsheets and chats",
      "Faster follow-ups that win more deals",
      "Clear visibility into your sales pipeline",
      "A system that matches your process, not the other way round",
    ],
    faqs: [
      {
        question: "Why build a custom CRM instead of using an off-the-shelf tool?",
        answer:
          "A custom CRM fits your exact workflow, has no per-user subscription fees and can connect with the systems you already use.",
      },
      {
        question: "Is my CRM data secure?",
        answer: "Yes. We use role-based access, encrypted connections and regular backups, and you own all the data.",
      },
      {
        question: "How much does a custom CRM cost?",
        answer: "Custom CRMs start from around ₹1,50,000, depending on modules, users and integrations. See our [pricing](/pricing).",
      },
    ],
    cta: "Book a CRM Discovery Call",
  },

  // ---------------------------------------------------------------- Graphics Designing
  "logo-designing": {
    title: "Logo Designing",
    seoTitle: "Logo Design Company in India | Meta Web Studio",
    seoDesc: "Professional logo design in India that gives your brand a clear, memorable identity. Free quote.",
    h1: "Logo Design Company in India",
    intro:
      "A logo should be simple, memorable and clear at any size, from a favicon to a shop signboard. We design original logos based on your business, audience and personality, not stock templates.",
    sections: [
      {
        heading: "What you receive",
        items: [
          "3 original logo concepts",
          "Revisions on the concept you choose",
          "Final files in PNG, SVG, PDF and transparent background",
          "Colour and black-and-white versions",
          "A one-page brand guide with colours and fonts",
        ],
      },
      {
        heading: "Our process",
        items: ["Short questionnaire", "Research on your industry and competitors", "Sketches", "Digital concepts", "Feedback and final delivery"],
        ordered: true,
      },
      { heading: "Timeline", body: "5 to 7 working days." },
      {
        heading: "Use your new logo everywhere",
        body: "Once your logo is ready, carry it into a matching [company brochure](/services/graphics-designing/pdf-brochure-design), [social media posts](/services/graphics-designing/social-media-post-design) and a new [website](/services/website-designing). See our [Veloce EV brand identity project](/portfolio/veloce-ev-brand-identity) for an example.",
      },
    ],
    benefits: [
      "A brand people recognise and remember",
      "A professional image that supports premium pricing",
      "Consistent visuals across website, print and social",
      "Full ownership of the final logo",
    ],
    faqs: [
      { question: "Do I own the copyright to my logo?", answer: "Yes. After final payment, the logo and its final files are fully yours." },
      {
        question: "Can you redesign my existing logo?",
        answer: "Yes. We can modernise your current logo while keeping the recognition you have built.",
      },
      {
        question: "How much does a logo cost?",
        answer: "A logo with brand kit starts from around ₹5,000, including 3 concepts and all final files. See our [pricing](/pricing).",
      },
    ],
    cta: "Start My Logo",
  },
  "pdf-brochure-design": {
    title: "PDF Brochure Design",
    seoTitle: "Brochure Design Services in India | Meta Web Studio",
    seoDesc: "PDF brochure and company profile design in India. Clean layouts for print and digital. Free quote.",
    h1: "Brochure and Company Profile Design in India",
    intro:
      "A well-designed brochure helps a prospect understand your offer without a long call. We design clean, easy-to-read PDFs that you can email, share on WhatsApp or print for meetings.",
    sections: [
      {
        heading: "We design",
        items: [
          "Company profiles and capability decks",
          "Product and service brochures",
          "Catalogues and price lists",
          "Event and program brochures",
          "Real estate and project brochures",
        ],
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
        body: "Brochures look best when they match the rest of your brand. Start with a [logo and brand kit](/services/graphics-designing/logo-designing), reuse the same style in [social media posts](/services/graphics-designing/social-media-post-design), and see all our [graphic design services](/services/graphics-designing).",
      },
    ],
    benefits: [
      "Win client trust in meetings, tenders and pitches",
      "A shareable sales tool for WhatsApp and email",
      "Consistent brand presentation across all material",
      "Clear information that shortens the sales cycle",
    ],
    faqs: [
      {
        question: "How many pages can a brochure have?",
        answer: "Anything from a single-page flyer to a 40+ page catalogue. Pricing depends on page count.",
      },
      {
        question: "Do I get a print-ready file?",
        answer: "Yes. You get a print-ready PDF with bleed and crop marks, plus a lighter PDF for email and WhatsApp.",
      },
      {
        question: "Can you write the brochure content?",
        answer: "Yes. If your copy is not ready, we can help write it from a short call and your existing material.",
      },
    ],
    cta: "Design My Brochure",
  },
  "social-media-post-design": {
    title: "Social Media Post Design",
    seoTitle: "Social Media Post Design Services | Meta Web Studio",
    seoDesc: "Branded social media post designs for Instagram, Facebook and LinkedIn. Consistent and scroll-stopping.",
    h1: "Social Media Post Design Services",
    intro:
      "Scrolling is fast. Your post has about a second to earn attention. We create consistent, on-brand graphics that look good in the feed and make people stop, read and engage.",
    sections: [
      {
        heading: "What we create",
        items: [
          "Single image posts and festival or offer creatives",
          "Carousels for tips, services and case studies",
          "Instagram Stories and Reels covers",
          "LinkedIn banners and post graphics",
          "Facebook and YouTube cover images",
        ],
      },
      {
        heading: "Monthly packages",
        body: "Choose a set number of designs each month, delivered on a content calendar so you never run out of posts.",
      },
      {
        heading: "Designs that support your marketing",
        body: "Want us to plan and publish the posts too? See [social media marketing](/services/digital-marketing/social-media-marketing). Running ads? We design creatives for [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation). See all our [graphic design services](/services/graphics-designing).",
      },
    ],
    benefits: [
      "More engagement from better visuals",
      "A consistent brand presence without in-house designers",
      "Higher click-through rates on paid ads",
      "Content delivered on time every month",
    ],
    faqs: [
      {
        question: "Do you also write captions?",
        answer:
          "Captions and hashtags are part of my [social media marketing](/services/digital-marketing/social-media-marketing) service.",
      },
      {
        question: "Which sizes do you design for?",
        answer: "Feed posts, carousels, stories and covers in the right size for Instagram, Facebook, LinkedIn and YouTube.",
      },
      {
        question: "Can the designs match my brand?",
        answer: "Yes. We use your logo, colours and fonts so every post looks consistent. No logo yet? Start with [logo designing](/services/graphics-designing/logo-designing).",
      },
    ],
    cta: "Get a Monthly Design Plan",
  },

  // ---------------------------------------------------------------- Mobile App Development
  "android-app-development": {
    title: "Android App Development",
    seoTitle: "Android App Development Company in India | Meta Web Studio",
    seoDesc: "Android app development in India: design, build, test and launch on Google Play. Free consultation.",
    h1: "Android App Development Company in India",
    intro:
      "Android has the largest user base in India. We build Android apps that run smoothly on a wide range of phones and screen sizes.",
    sections: [
      {
        heading: "What we build",
        body: "Business and service apps, booking and delivery apps, eCommerce apps, learning apps, and internal tools for staff or field teams.",
      },
      {
        heading: "What is included",
        items: [
          "UI and UX design",
          "Development with Kotlin or cross-platform tools",
          "Backend, database and admin panel",
          "Push notifications and payment integration",
          "Testing on real devices",
          "Google Play listing and publishing support",
        ],
      },
      { heading: "After launch", body: "Bug fixes, OS updates and new features under a support plan." },
      {
        heading: "Android, iPhone or both",
        body: "Many businesses launch on Android first, then add [iOS app development](/services/mobile-app-development/ios-app-development). See all our [mobile app development services](/services/mobile-app-development), my [SwiftRide mobility app concept design](/portfolio/swiftride-mobility-app), and how [digital marketing](/services/digital-marketing) can bring your first users.",
      },
    ],
    benefits: [
      "Reach India's largest smartphone audience",
      "Direct, repeat engagement through push notifications",
      "Architecture ready for growth",
      "Analytics to understand how users behave",
    ],
    faqs: [
      {
        question: "How much does an Android app cost?",
        answer:
          "Mobile apps start from around ₹2,00,000, including UI design, development and store publishing. The cost depends on features and integrations.",
      },
      {
        question: "Will you publish the app on the Play Store?",
        answer: "Yes. We prepare the listing, assets and builds and handle the submission process.",
      },
      {
        question: "Can the same app also run on iPhone?",
        answer: "Yes. A cross-platform build can serve Android and iPhone from one codebase. We advise which option fits your budget and goals.",
      },
    ],
    cta: "Get an Android App Quote",
  },
  "ios-app-development": {
    title: "iOS App Development",
    seoTitle: "iOS App Development Company in India | Meta Web Studio",
    seoDesc: "iPhone and iPad app development in India with clean design and App Store launch support.",
    h1: "iOS App Development Company in India",
    intro:
      "iPhone users expect smooth, polished apps. We build iOS apps that follow Apple's design guidelines, feel natural to use and pass App Store review without delays.",
    sections: [
      {
        heading: "What is included",
        items: [
          "UI and UX design to Apple standards",
          "Development with Swift or cross-platform tools",
          "Secure login, payments and push notifications",
          "API and backend integration",
          "TestFlight testing before launch",
          "App Store submission and review handling",
        ],
      },
      {
        heading: "One app for both platforms?",
        body: "If your budget is tight, a cross-platform app can serve Android and iPhone from one codebase. We will advise on the best option for your goal. See [Android app development](/services/mobile-app-development/android-app-development) and all our [mobile app development services](/services/mobile-app-development). Need an admin panel or website for the app? See [website development](/services/website-development).",
      },
    ],
    benefits: [
      "Reach high-value iPhone users",
      "A premium experience that builds brand trust",
      "Smooth App Store approval",
      "Long-term updates as iOS evolves",
    ],
    faqs: [
      {
        question: "Do I need an Apple developer account?",
        answer: "Yes, the app is published under your own Apple Developer account. We help you set it up.",
      },
      {
        question: "How long does App Store approval take?",
        answer: "Usually a few days. We prepare everything to reduce the chance of rejection.",
      },
      {
        question: "How much does an iOS app cost?",
        answer: "Mobile apps start from around ₹2,00,000, including design, development and App Store publishing. See our [pricing](/pricing).",
      },
    ],
    cta: "Get an iOS App Quote",
  },

  // ---------------------------------------------------------------- Digital Marketing
  "search-engine-optimization": {
    title: "Search Engine Optimization (SEO)",
    seoTitle: "SEO Services for Small Business | Meta Web Studio",
    seoDesc:
      "SEO services for small businesses: technical fixes, on-page SEO, content and local search. No ranking promises, clear work. Get a quote.",
    h1: "SEO Services to Help Customers Find You",
    intro:
      "Search engine optimisation makes your website easier to crawl, understand and choose. When people search for what you sell, your business should appear.",
    sections: [
      {
        heading: "What's included",
        body: "**Website and technical audit:** site speed, crawlability, indexing, mobile usability, schema markup and fixing errors that block rankings.\n\n**Keyword research and on-page SEO:** page mapping, titles, headings, meta descriptions, internal links and content improvements for each page.\n\n**Content SEO:** service pages, blog posts and FAQs written around what your customers search.\n\n**Local SEO:** Google Business Profile, local citations and consistent name, address and phone details, which matter a lot for \"near me\" and city-name searches.\n\n**Link building:** links from other websites that help search engines trust your site.\n\n**Reporting:** a clear monthly report on rankings, traffic and enquiries.",
      },
      {
        heading: "What the first months look like",
        body: "Problems that block indexing are fixed first. Key pages are improved next, followed by content. Search Console data then guides what to change.\n\nSEO is a long-term channel. It usually takes months, depending on competition and your site's current state. Read my [AI SEO and GEO guide](/blog/ai-seo-geo-optimization-guide) to see how search is changing.",
      },
      {
        heading: "My SEO process",
        ordered: true,
        items: [
          { title: "Audit", desc: "I check your site for technical and content issues." },
          { title: "Keyword plan", desc: "I pick terms that match buying intent, not just high volume." },
          { title: "Fix and optimize", desc: "I implement changes page by page." },
          { title: "Publish and link", desc: "I add content and strengthen [internal linking](/blog/high-converting-website-design-checklist)." },
          { title: "Track and improve", desc: "I review results monthly and adjust." },
        ],
      },
      {
        heading: "SEO plus the rest of your marketing",
        body: "SEO works best with a fast, well-built site. My [website development](/services/website-development) work can fix technical problems, and a planned [website redesign](/services/website-designing/website-redesigning) can protect the rankings you already have. My [AI SEO and GEO service](/services/digital-marketing/ai-seo-geo-optimization) helps you appear in AI-generated answers too. For quicker leads while SEO builds, add [Google Ads](/services/digital-marketing/google-adwords-ppc). See all my [digital marketing services](/services/digital-marketing).",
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
          "SEO is priced monthly, depending on your industry, competition and the number of pages to work on. Plans start from around ₹15,000 per month. After a free audit I share a clear scope and price.",
      },
      {
        question: "How long does SEO take?",
        answer: "It usually takes months, depending on competition and your site's current state.",
      },
      {
        question: "Can you guarantee first position?",
        answer: "No one can honestly guarantee it. I focus on the work that moves rankings and share monthly progress.",
      },
      {
        question: "Do you handle eCommerce SEO?",
        answer: "Yes. Category pages, product pages and technical issues can all be worked on.",
      },
      {
        question: "Do you offer local SEO?",
        answer: "Yes. I set up and optimize your Google Business Profile and local signals so nearby customers find you.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "ai-seo-geo-optimization": {
    title: "AI SEO & GEO Optimization",
    seoTitle: "AI SEO & GEO Optimization Services | Meta Web Studio",
    seoDesc:
      "AI SEO and GEO services to help your business appear in Google AI answers, ChatGPT and other AI search tools. Serving all of India.",
    h1: "AI SEO and GEO Optimization: Get Found in AI Search Answers",
    intro:
      "More people now get answers from AI tools and AI summaries in search results. Generative Engine Optimization (GEO) helps your business get mentioned and cited in those answers. We combine classic SEO with AI-ready content so you show up in both places.",
    sections: [
      {
        heading: "What AI SEO and GEO work includes",
        body: "Clear, factual content structured so AI systems can understand it. Schema markup for your business, services and FAQs. Strong \"about\" and expertise pages. Consistent business details across the web. Content built around real customer questions. This builds on solid [SEO](/services/digital-marketing/search-engine-optimization) foundations, so we usually start there.",
        items: [
          "Rewrite key pages in clear question-and-answer format that AI can quote",
          "Add structured data (schema) for your business, services and FAQs",
          "Strengthen entity signals: consistent name, address, profiles and mentions across the web",
          "Build topical content that proves expertise",
          "Monitor how AI tools describe your brand and fix gaps",
        ],
      },
      {
        heading: "Who this is for",
        body: "Service businesses, clinics, agencies, eCommerce brands and B2B companies that want to be recommended when people ask AI tools for providers like them. Read our [AI SEO and GEO guide](/blog/ai-seo-geo-optimization-guide) for a deeper look.\n\nSchema and site speed often need developer work, which my [website development](/services/website-development) work handles. See all our [digital marketing services](/services/digital-marketing).",
      },
    ],
    benefits: [
      "Visibility in AI answers where buyers now research",
      "An early advantage over competitors still ignoring AI search",
      "Stronger traditional SEO at the same time",
      "Brand authority that builds across platforms",
    ],
    faqs: [
      {
        question: "What is GEO?",
        answer: "Generative Engine Optimization is the practice of making your content easy for AI tools to find, understand and cite.",
      },
      {
        question: "Is GEO different from SEO?",
        answer: "They overlap. Good SEO supports GEO, but GEO adds structured, answer-first content and stronger brand and entity signals.",
      },
      {
        question: "Can you guarantee AI mentions?",
        answer: "No. AI systems change often. We improve the signals that make your business a likely source and track results.",
      },
      {
        question: "How do you measure AI search visibility?",
        answer: "We ask the main AI tools the questions your customers ask, track whether and how your brand appears, and report changes monthly.",
      },
    ],
    cta: "Check My AI Search Visibility",
  },
  "google-adwords-ppc": {
    title: "Google Ads (PPC)",
    seoTitle: "Google Ads Agency in India (PPC) | Meta Web Studio",
    seoDesc:
      "Google Ads and PPC management in India. Search, display and remarketing campaigns focused on leads and low cost per enquiry. Clear reporting.",
    h1: "Google Ads Agency in India for Leads and Sales",
    intro:
      "Google Ads puts your business in front of people who are already searching for what you offer. We plan, launch and optimize campaigns around cost per enquiry, not clicks, and we send simple reports so you always know what your budget is doing.",
    sections: [
      {
        heading: "What we manage",
        body: "Account setup and tracking, keyword and audience research, ad copy, landing page recommendations, bid and budget optimization, negative keywords and remarketing. Landing pages matter as much as ads, so my [website designing service](/services/website-designing) can build pages that convert.",
        items: [
          "Search campaigns for high-intent keywords",
          "Display and remarketing to win back visitors",
          "Shopping campaigns for online stores",
          "Call and form conversion tracking",
          "Negative keywords, bid and budget optimisation",
        ],
      },
      {
        heading: "Ads and SEO together",
        body: "Ads give you traffic now, [SEO](/services/digital-marketing/search-engine-optimization) builds traffic for later. Many clients run both. If your audience is on social, see [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation). See all our [digital marketing services](/services/digital-marketing).",
      },
      {
        heading: "Our process",
        items: ["Goal and budget setting", "Account setup with tracking", "Launch", "Weekly optimisation", "Monthly reporting"],
        ordered: true,
      },
      { heading: "Pricing note", body: "Our management fee is separate from your ad spend, which goes directly to Google." },
    ],
    benefits: [
      "Leads from the first weeks, not months later",
      "Lower cost per lead through constant optimisation",
      "Full transparency: the ad account stays in your name",
      "Budget focused on the keywords that actually convert",
    ],
    faqs: [
      {
        question: "What budget do I need for Google Ads?",
        answer:
          "It depends on your industry and city. We recommend a test budget first and scale what works. Our management fee starts from around ₹10,000 per month, and your ad spend is paid directly to Google.",
      },
      {
        question: "How soon will I get leads?",
        answer: "Campaigns can generate enquiries soon after launch, but the first few weeks are used to learn and optimize.",
      },
      {
        question: "Do you handle landing pages too?",
        answer: "Yes, through my [website designing service](/services/website-designing).",
      },
      {
        question: "Who owns the Google Ads account?",
        answer: "You do. We work inside your account so all data and history stay with you.",
      },
    ],
    cta: "Get a Google Ads Plan",
  },
  "social-media-marketing": {
    title: "Social Media Marketing",
    seoTitle: "Social Media Marketing Agency in India | Meta Web Studio",
    seoDesc: "Social media marketing in India: content, posting, community and ads that build trust and leads.",
    h1: "Social Media Marketing Agency in India",
    intro:
      "Social media builds trust before a customer ever contacts you. We plan, design and publish content that fits your brand and your audience, and we track what actually brings enquiries.",
    sections: [
      {
        heading: "What is included",
        items: [
          "Content strategy and monthly calendar",
          "Post, carousel and story design",
          "Caption writing and hashtag research",
          "Scheduling and publishing",
          "Community replies and comment management",
          "Monthly analytics report",
        ],
      },
      { heading: "Platforms", body: "Instagram, Facebook, LinkedIn and YouTube." },
      {
        heading: "Organic and paid together",
        body: "Organic posts build trust, while [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation) brings enquiries faster. My [social media post design](/services/graphics-designing/social-media-post-design) work keeps every creative on-brand. See all our [digital marketing services](/services/digital-marketing).",
      },
    ],
    benefits: [
      "A consistent, professional social presence",
      "More reach and engagement from planned content",
      "A community that trusts your brand",
      "More enquiries through Instagram and WhatsApp messages",
    ],
    faqs: [
      {
        question: "Which social platforms should my business be on?",
        answer:
          "It depends on your audience. B2B brands usually focus on LinkedIn, while consumer brands focus on Instagram and Facebook. We recommend after a review.",
      },
      {
        question: "Is paid advertising included?",
        answer:
          "Organic management is separate from paid ads. See my [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation) service for paid campaigns.",
      },
      {
        question: "How much does social media management cost?",
        answer: "Social media management starts from around ₹12,000 per month. See our [pricing](/pricing).",
      },
    ],
    cta: "Get a Social Media Plan",
  },
  "meta-ads-lead-generation": {
    title: "Meta Ads Lead Generation",
    seoTitle: "Meta Ads Agency in India | Meta Web Studio",
    seoDesc:
      "Meta Ads lead generation on Facebook and Instagram. Creatives, targeting, lead forms and tracking. Pay for results you can measure.",
    h1: "Meta Ads Lead Generation on Facebook and Instagram",
    intro:
      "Facebook and Instagram let you reach the right people by location, interest and behavior. We build Meta Ads campaigns that collect real enquiries through lead forms, WhatsApp or your website, and we track every lead back to the ad that produced it.",
    sections: [
      {
        heading: "What we do",
        body: "Audience research, ad creatives and copy, lead forms and landing pages, Pixel and conversion tracking, retargeting and weekly optimization. Need fresh creatives? My [graphic design service](/services/graphics-designing/social-media-post-design) makes ad images and social posts. For free organic reach as well, see [social media marketing](/services/digital-marketing/social-media-marketing).",
        items: [
          "Audience research and targeting",
          "Ad creative design and copy",
          "Lead form or landing page setup",
          "Pixel and conversion tracking",
          "A/B testing of creatives and offers",
          "Lead follow-up advice and monthly reporting",
        ],
      },
      {
        heading: "Best for",
        body: "Clinics, spas, real estate, education, coaching, local services and eCommerce brands. Want search traffic as well? See [Google Ads](/services/digital-marketing/google-adwords-ppc), my [ScalePulse B2B growth concept design](/portfolio/scalepulse-b2b-growth-engine) and all our [digital marketing services](/services/digital-marketing).",
      },
    ],
    benefits: [
      "A steady flow of new leads",
      "Lower cost per lead through continuous testing",
      "Leads delivered to your CRM, sheet or WhatsApp",
      "Clear reporting on spend, leads and cost per lead",
    ],
    faqs: [
      {
        question: "Which businesses benefit most from Meta Ads?",
        answer: "Local services, clinics, real estate, education, eCommerce and any business with a clear offer.",
      },
      {
        question: "Do I pay Meta directly?",
        answer: "Yes, ad spend goes to Meta. We charge a separate management fee, starting from around ₹10,000 per month.",
      },
      {
        question: "How do you track leads?",
        answer: "Through Meta lead forms, WhatsApp clicks and website conversion tracking.",
      },
      {
        question: "How do you improve lead quality?",
        answer: "We add qualifying questions to forms, refine audiences and optimise for real conversions using proper tracking.",
      },
      {
        question: "Can leads go directly into my CRM?",
        answer: "Yes. Leads can be sent automatically to your CRM, Google Sheets, email or WhatsApp.",
      },
    ],
    cta: "Start My Lead Campaign",
  },
};

/** The section list for a service page uses its own process when it has one. */
export function hasOwnProcess(content: ServiceContent) {
  return content.sections.some((s) => /process|how (we|i) build/i.test(s.heading));
}
