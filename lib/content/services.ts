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
          "Business websites at Meta Web Studio start from around ₹18,000, and a 5-page Starter website from ₹8,000. Price depends on pages, custom design and features. Visit my [pricing page](/pricing) or request a free quote.",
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
        answer: "Business websites start from about ₹18,000, and a 5-page Starter website from ₹8,000. Pages and features change the final price.",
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
    seoTitle: "Graphic Design Services for Business | Meta Web Studio",
    seoDesc:
      "Graphic design services: logos, PDF brochures and social media posts that keep your brand consistent. Get a quote.",
    h1: "Graphic Design Services for a Consistent Brand",
    intro:
      "Your logo, brochure and posts should look like they belong to the same business. Consistent design makes you easier to recognise, on the web and in print.",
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
        body: "Pair your new brand with a [website](/services/website-designing) and promote it through [social media marketing](/services/digital-marketing/social-media-marketing). See my [Veloce EV brand identity concept design](/portfolio/veloce-ev-brand-identity).",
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
        answer: "Yes. Share the guide and I will use its colours, fonts and rules.",
      },
      {
        question: "How many logo concepts do I get?",
        answer:
          "You get 3 original logo concepts, then revisions on the concept you choose. See my [logo designing](/services/graphics-designing/logo-designing) service for the full process.",
      },
      { question: "Can you design a full brand kit?", answer: "Yes, including colours, fonts and usage guidelines." },
    ],
    cta: "Get a Free Quote",
  },
  "mobile-app-development": {
    title: "Mobile App Development",
    shortDesc: "Android and iOS apps from idea to Play Store and App Store.",
    seoTitle: "Mobile App Development Services in Noida | Meta Web Studio",
    seoDesc:
      "Mobile app development services in Noida for Android and iOS. Work directly with one freelance developer, from first idea to store release. Get a quote.",
    h1: "Mobile App Development Services in Noida for Android and iOS",
    intro:
      "An app makes sense when customers or staff need to return often and do a task quickly. I design and build apps from the first idea to the store release, with a clear scope and progress you can see.",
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
        body: "If people visit occasionally, a [responsive website](/services/website-designing/mobile-responsive-designing) may be enough. Frequent use, notifications or device features favour an app.",
      },
      {
        heading: "My approach",
        body: "I begin with the problem the app must solve, build a clickable prototype for your approval, then develop in short phases so you can follow the progress. See my [SwiftRide mobility app concept design](/portfolio/swiftride-mobility-app).",
      },
      {
        heading: "Mobile apps for Noida businesses",
        body: "If you run a business in Noida, you deal with me directly from the first call to the store release. I am one freelance developer, and the project runs online through calls, WhatsApp and test builds on your own phone. Some app ideas to consider:",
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
          "Mobile apps start from around ₹2,00,000, including UI design, development and store publishing. You get a fixed quote after a discovery call. See the [pricing](/pricing).",
      },
      {
        question: "What affects app cost?",
        answer: "Screens, features, user logins, payments and backend needs.",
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
      {
        question: "Are you an Android app development company in Noida?",
        answer:
          "I am a solo freelance developer, not a company with a team. I can build an [Android app](/services/mobile-app-development/android-app-development) for your Noida business, and you speak directly with the person who designs and develops your app.",
      },
      {
        question: "How does the project run if my business is in Noida?",
        answer:
          "It runs online. You explain the idea on a call, approve a clickable prototype, then test each phase on your own phone before the store release.",
      },
      {
        question: "Should a Noida business launch on Android or iOS first?",
        answer:
          "Start with the phones your customers use. If most of them are on Android, launch there first and add [iOS](/services/mobile-app-development/ios-app-development) once the app proves useful.",
      },
      {
        question: "Do you only work with businesses in Noida?",
        answer: "No. The project runs online, so I can work with businesses anywhere in India in the same way.",
      },
    ],
    cta: "Get a Free Quote",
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
        body: "Clear product pages and fewer checkout steps make it easier for shoppers to finish an order. I design with that in mind and recommend what to test after launch. [Social media post design](/services/graphics-designing/social-media-post-design) in the same style keeps your store and your posts looking like one brand.\n\nOnline stores at Meta Web Studio start from around ₹30,000. Read my guide to [eCommerce website development cost in India](/blog/ecommerce-website-development-cost-india) or see the [pricing](/pricing).",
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
        answer: "Every redesign is different, so you get a custom quote after a free website review. See the [pricing](/pricing).",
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
    seoTitle: "PHP Website Development Services | Meta Web Studio",
    seoDesc:
      "PHP website development for custom features, admin panels and integrations, plus fixes for existing PHP sites. Request a quote.",
    h1: "PHP Website Development for Custom Requirements",
    intro:
      "Some businesses need more than a ready-made theme: a booking flow, a member area or a connection with another system. PHP handles these well.",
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
        body: "I work with PHP, Laravel, MySQL and REST APIs. Server-side input validation, protection against SQL injection and cross-site scripting, and secure password handling are part of the build.",
      },
      {
        heading: "PHP or something simpler?",
        body: "If you mainly need pages you can edit yourself, [WordPress website development](/services/website-development/wordpress-website-development) is usually faster and cheaper. If you need to manage leads and teams, look at [CRM software development](/services/website-development/crm-software-development). See all my [website development services](/services/website-development).",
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
          "Yes, after checking the code and hosting. I fix urgent issues first, then can offer monthly maintenance and upgrades.",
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
          "Custom web apps start from around ₹1,50,000. The final price depends on modules and integrations. See the [pricing](/pricing).",
      },
    ],
    cta: "Get a Free Quote",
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
          "Stores start from about ₹30,000. The number of products, custom features and integrations change the price, and you get a fixed quote before work starts. Read my full guide to [eCommerce website development cost in India](/blog/ecommerce-website-development-cost-india) or see the [pricing](/pricing).",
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
    seoTitle: "CRM Software Development Services | Meta Web Studio",
    seoDesc:
      "Custom CRM software development to manage leads, follow-ups and customers in one place. Discuss your workflow and get a quote.",
    h1: "Custom CRM Software Development Around Your Workflow",
    intro:
      "Leads scattered across spreadsheets and chats are easy to miss. A custom CRM keeps enquiries, follow-ups and customer records together, and follows your process: how leads arrive, who follows up and how you report.",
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
        body: "Finance and loan agents, real estate teams, education consultants, agencies and any business with a repeatable sales process.",
      },
      {
        heading: "How I build",
        body: "Requirement workshop, prototype for your approval, phased development, then training and support. You can start with core features and add modules later.",
      },
      {
        heading: "Connect your CRM to your marketing",
        body: "A CRM works best when leads flow in automatically. I can connect it to your website forms, [Meta Ads lead campaigns](/services/digital-marketing/meta-ads-lead-generation) and [Google Ads](/services/digital-marketing/google-adwords-ppc). CRM projects are part of my [website development services](/services/website-development), alongside custom [PHP development](/services/website-development/php-website-development).",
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
        question: "Can I import old data?",
        answer: "Spreadsheet data can usually be imported after cleaning.",
      },
      {
        question: "Why build a custom CRM instead of using an off-the-shelf tool?",
        answer:
          "A custom CRM fits your workflow, has no per-user subscription fees and can connect with the systems you already use, where they offer an API.",
      },
      {
        question: "Is my CRM data secure?",
        answer:
          "I use role-based access, encrypted connections and regular backups to protect it, and you own all the data.",
      },
      {
        question: "How much does a custom CRM cost?",
        answer:
          "Custom CRMs start from around ₹1,50,000, depending on modules, users and integrations. See the [pricing](/pricing).",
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
      "A logo appears on your website, invoices, signboard and profile pictures. It needs to stay clear at every size. I design original logos based on your business and audience, not stock templates.",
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
        heading: "My logo design process",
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
        body: "Once your logo is ready, carry it into a matching [company brochure](/services/graphics-designing/pdf-brochure-design), [social media posts](/services/graphics-designing/social-media-post-design) and a new [website](/services/website-designing). See my [Veloce EV brand identity concept design](/portfolio/veloce-ev-brand-identity), and more sample designs in my [portfolio](/portfolio).",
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
          "A logo with brand kit starts from around ₹5,000, including 3 concepts and all final files. See the [pricing](/pricing).",
      },
    ],
    cta: "Get a Free Quote",
  },
  "pdf-brochure-design": {
    title: "PDF Brochure Design",
    seoTitle: "PDF Brochure Design Services | Meta Web Studio",
    seoDesc:
      "PDF brochure design for company profiles, service lists and product catalogues that are easy to share. Get a quote.",
    h1: "PDF Brochure Design for Sharing and Printing",
    intro:
      "A brochure lets a customer understand your offer at their own pace and forward it to others. I design clean, easy-to-read PDFs that you can email, share on WhatsApp or print for meetings.",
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
        heading: "What I design",
        items: [
          "Company profiles and capability decks",
          "Product and service brochures",
          "Catalogues and price lists",
          "Event and program brochures",
          "Real estate and project brochures",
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
        heading: "What I need from you",
        body: "Your text, logo, product images and any brand colours. If you do not have copy ready, I can help write it.",
      },
      {
        heading: "Keep your brand consistent",
        body: "Brochures look best when they match the rest of your brand. Start with a [logo and brand kit](/services/graphics-designing/logo-designing), reuse the same style in [social media posts](/services/graphics-designing/social-media-post-design), and see all my [graphic design services](/services/graphics-designing).",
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
          "You share the facts and the layout organises them. If your copy is not ready, I can help write it from a short call and your existing material.",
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
    seoDesc: "Social media post design for Instagram, Facebook and LinkedIn that matches your brand. Ask for a quote.",
    h1: "Social Media Post Design That Matches Your Brand",
    intro:
      "Regular, recognisable posts help people remember what you do. I design on-brand graphics that are clear at a glance, even when someone is scrolling fast.",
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
        body: "Want the posts planned and published too? See [social media marketing](/services/digital-marketing/social-media-marketing). Running ads? I design creatives for [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation). No logo yet? Start with [logo designing](/services/graphics-designing/logo-designing). See all my [graphic design services](/services/graphics-designing).",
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
          "Publishing and management come under my [social media marketing](/services/digital-marketing/social-media-marketing) service.",
      },
      { question: "Can I get reusable templates?", answer: "Yes, this can be included." },
      {
        question: "Are captions included?",
        answer:
          "Captions and hashtags are part of my [social media marketing](/services/digital-marketing/social-media-marketing) service. If you only need designs but want captions too, say so while requesting the quote.",
      },
      {
        question: "Which sizes do you design for?",
        answer:
          "Feed posts, carousels, stories and covers in the right size for Instagram, Facebook, LinkedIn and YouTube.",
      },
      {
        question: "Can the designs match my brand?",
        answer: "Yes. I use your logo, colours and fonts so every post looks consistent.",
      },
    ],
    cta: "Get a Free Quote",
  },

  // ---------------------------------------------------------------- Mobile App Development
  "android-app-development": {
    title: "Android App Development",
    seoTitle: "Android App Development Services | Meta Web Studio",
    seoDesc:
      "Android app development for businesses, from screen planning to testing and Google Play submission. Get a quote.",
    h1: "Android App Development for Your Business",
    intro:
      "Android runs on a wide range of phones, so an app has to behave well on different screens and hardware. I plan, design and build Android apps with that in mind.",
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
        body: "You can launch on Android first, then add [iOS app development](/services/mobile-app-development/ios-app-development). See all my [mobile app development services](/services/mobile-app-development), my [SwiftRide mobility app concept design](/portfolio/swiftride-mobility-app), and how [digital marketing](/services/digital-marketing) can help you reach your first users.",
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
      { question: "What about updates?", answer: "Ongoing support can be quoted separately." },
      {
        question: "How much does an Android app cost?",
        answer:
          "Mobile apps start from around ₹2,00,000, including UI design, development and store publishing. The cost depends on features and integrations. See the [pricing](/pricing).",
      },
      {
        question: "Will you publish the app on the Play Store?",
        answer:
          "Yes. I prepare the listing, assets and builds and handle the submission. Google makes the final decision on approval.",
      },
      {
        question: "Can the same app also run on iPhone?",
        answer:
          "A cross-platform build can serve Android and iPhone from one codebase, depending on the features. I advise which option fits your budget and goals.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "ios-app-development": {
    title: "iOS App Development",
    seoTitle: "iOS App Development Services | Meta Web Studio",
    seoDesc:
      "iOS app development for iPhone, with clear screens, testing and App Store submission support. Request a quote.",
    h1: "iOS App Development for iPhone Users",
    intro:
      "iPhone users expect apps that feel natural on their device, with simple navigation and clear permissions. I build iOS apps around Apple's design guidelines.",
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
        body: "If your budget is tight, a cross-platform app can serve Android and iPhone from one codebase. I will advise on the best option for your goal. iPad layouts can be added to the scope if you need them.\n\nSee [Android app development](/services/mobile-app-development/android-app-development) and all my [mobile app development services](/services/mobile-app-development). Need an admin panel or website for the app? See [website development](/services/website-development).",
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
          "Yes, and it has an annual fee paid to Apple. The app is published under your own account, and I help you set it up.",
      },
      { question: "Can you make an Android version too?", answer: "Yes, it can be planned together." },
      { question: "How are updates released?", answer: "Each update goes through Apple's review." },
      {
        question: "How long does App Store approval take?",
        answer:
          "Often a few days, but the timing is up to Apple. I prepare the listing carefully to reduce the chance of rejection.",
      },
      {
        question: "How much does an iOS app cost?",
        answer:
          "Mobile apps start from around ₹2,00,000, including design, development and App Store publishing. See the [pricing](/pricing).",
      },
    ],
    cta: "Get a Free Quote",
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
          "SEO is priced monthly, depending on your industry, competition and the number of pages to work on. Plans start from around ₹8,000 per month. After a free audit I share a clear scope and price.",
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
    seoTitle: "AI SEO Services and GEO Optimization | Meta Web Studio",
    seoDesc:
      "AI SEO services and GEO optimization to make your content clear for search engines and AI answer tools. Ask for a review.",
    h1: "AI SEO Services and Generative Engine Optimization",
    intro:
      "People now ask AI tools for recommendations as well as searching. Clear, factual and well-structured content gives these systems something reliable to read.",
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
        body: "GEO does not replace [SEO](/services/digital-marketing/search-engine-optimization). A page that cannot be crawled or trusted is unlikely to be picked up by either, so I usually start there.",
      },
      {
        heading: "Who this is for",
        body: "Service businesses, clinics, agencies, eCommerce brands and B2B companies that want AI tools to understand what they offer. Read my [AI SEO and GEO guide](/blog/ai-seo-geo-optimization-guide) for a deeper look.\n\nSchema and site speed often need developer work, which my [website development](/services/website-development) service handles. See all my [digital marketing services](/services/digital-marketing).",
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
          "No. No one controls what these tools say. I improve the signals that make your business easier to understand and cite.",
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
          "I ask the main AI tools the questions your customers ask, note whether and how your brand appears, and report changes monthly.",
      },
    ],
    cta: "Get a Free Quote",
  },
  "google-adwords-ppc": {
    title: "Google Ads (PPC)",
    seoTitle: "Google Ads Management Services | Meta Web Studio",
    seoDesc:
      "Google Ads management with keyword targeting, ad writing and conversion tracking to control your spend. Get a quote.",
    h1: "Google Ads (PPC) Management Services",
    intro:
      "Search ads put your offer in front of people who are already looking for it. You pay when they click. I plan and manage campaigns around cost per enquiry, not just clicks.",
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
        heading: "My Google Ads process",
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
        body: "Ads can bring traffic now, while [SEO](/services/digital-marketing/search-engine-optimization) builds traffic for later. Many businesses run both. If your audience is on social, see [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation). See all my [digital marketing services](/services/digital-marketing).",
      },
      {
        heading: "Pricing note",
        body: "My management fee is separate from your ad spend, which goes directly to Google.",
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
          "It depends on your industry's click costs and goals. I recommend a test budget first, then more on what works. My management fee starts from around ₹10,000 per month, and your ad spend is paid directly to Google.",
      },
      {
        question: "Do I need a landing page?",
        answer:
          "A focused page usually works better than a general homepage. I can build one through my [website designing service](/services/website-designing).",
      },
      {
        question: "Who owns the ad account?",
        answer:
          "It should be in your business's name. I work inside your account, so all data and history stay with you.",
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
      "A steady presence shows customers that your business is active and what it can do for them. I plan, design and publish content that fits your brand and your audience.",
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
        body: "Two platforms managed well usually beat five neglected ones. I work with Instagram, Facebook, LinkedIn and YouTube.",
      },
      {
        heading: "Organic and paid together",
        body: "Organic posts build trust over time, while [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation) can bring enquiries sooner. My [social media post design](/services/graphics-designing/social-media-post-design) work keeps every creative on-brand. See all my [digital marketing services](/services/digital-marketing).",
      },
    ],
    benefits: [
      "A consistent, professional social presence",
      "Content planned ahead instead of last minute",
      "Posts that lead people towards an enquiry",
      "A monthly look at what is working",
    ],
    faqs: [
      { question: "How often should I post?", answer: "A schedule you can keep matters more than volume." },
      {
        question: "Will followers bring sales?",
        answer: "Followers alone do not. Posts should lead people towards an enquiry.",
      },
      { question: "Do I need to approve posts?", answer: "An approval step can be set before publishing." },
      {
        question: "Which social platforms should my business be on?",
        answer:
          "It depends on your audience. B2B brands often focus on LinkedIn, while consumer brands focus on Instagram and Facebook. I recommend platforms after a review.",
      },
      {
        question: "Is paid advertising included?",
        answer:
          "Organic management is separate from paid ads. See my [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation) service for paid campaigns.",
      },
      {
        question: "How much does social media management cost?",
        answer: "Social media management starts from around ₹12,000 per month. See the [pricing](/pricing).",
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
      "Meta Ads reach people while they scroll, so the creative and offer need to earn attention. I build campaigns that collect enquiries through lead forms, WhatsApp or your website.",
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
        body: "Clinics, spas, real estate, education, coaching, local services, eCommerce brands and any business with a clear offer.",
      },
      {
        heading: "Works well with",
        body: "Need fresh creatives? My [social media post design](/services/graphics-designing/social-media-post-design) service makes ad images and posts. For organic reach, see [social media marketing](/services/digital-marketing/social-media-marketing). Want search traffic as well? See [Google Ads](/services/digital-marketing/google-adwords-ppc), my [ScalePulse B2B growth concept design](/portfolio/scalepulse-b2b-growth-engine) and all my [digital marketing services](/services/digital-marketing).",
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
      {
        question: "Do you design the ads?",
        answer: "Yes. Creative needs are included in the agreed scope.",
      },
      { question: "Can results be guaranteed?", answer: "No. Campaigns are tested and adjusted." },
      {
        question: "Do I pay Meta directly?",
        answer:
          "Yes, ad spend goes to Meta. My management fee is separate and starts from around ₹10,000 per month. See the [pricing](/pricing).",
      },
      {
        question: "How do you track leads?",
        answer: "Through Meta lead forms, WhatsApp clicks and website conversion tracking.",
      },
      {
        question: "How do you improve lead quality?",
        answer: "I add qualifying questions to forms, refine audiences and adjust campaigns using the tracking data.",
      },
    ],
    cta: "Get a Free Quote",
  },
};

/** The section list for a service page uses its own process when it has one. */
export function hasOwnProcess(content: ServiceContent) {
  return content.sections.some((s) => /process|how (we|i) build/i.test(s.heading));
}
