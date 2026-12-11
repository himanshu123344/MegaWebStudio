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
    seoTitle: "Website Designing Company in Noida | Meta Web Studio",
    seoDesc:
      "Looking for the best website designing company in Noida? We design fast, mobile-friendly websites that turn visitors into enquiries. Free quote.",
    h1: "Website Designing Company in Noida for Businesses That Want Leads",
    intro:
      "A good website does three things: it loads fast, it ranks on Google and it turns visitors into enquiries. As a website designing company in Noida, we design sites around those three goals, not around trends. Every layout is built mobile-first, planned for search, and tested before launch. We also serve clients in Greater Noida, Delhi NCR and abroad.",
    sections: [
      {
        heading: "What our website designing service includes",
        body: "Business websites, landing pages and [eCommerce website designing](/services/website-designing/ecommerce-website-designing), [website redesigning](/services/website-designing/website-redesigning) for outdated sites, and [mobile responsive designing](/services/website-designing/mobile-responsive-designing) so your site works on every screen. Each project covers page layouts, brand-matched visuals, clear calls to action, speed-friendly images and on-page SEO basics such as titles, headings and meta tags.",
        items: [
          "Custom layout and visual design, not a recycled template",
          "Clear page structure and navigation",
          "Mobile, tablet and desktop versions",
          "Contact forms, WhatsApp button and click-to-call",
          "Basic on-page SEO: titles, descriptions, headings and image names",
          "Fast loading images and clean code",
        ],
      },
      {
        heading: "Why businesses choose us as their website design company in Noida",
        body: "One team handles design and build, so nothing gets lost between a designer and a developer. You get a fixed price and scope before we start. After launch, our [SEO team](/services/digital-marketing/search-engine-optimization) can help your new site get found, and our [development team](/services/website-development) can add features as you grow. See what we have built in our [portfolio](/portfolio).\n\nPlanning a new site? Our [high-converting website design checklist](/blog/high-converting-website-design-checklist) shows what every page needs before launch.",
      },
      {
        heading: "Timeline",
        body: "A 5 to 8 page business website usually takes 2 to 4 weeks. We confirm the timeline in writing before we start.",
      },
    ],
    faqs: [
      {
        question: "What is the cost of website designing in Noida?",
        answer:
          "Business websites at Meta Web Studio start from around ₹25,000. Price depends on pages, custom design and features. Visit our [pricing page](/pricing) or request a free quote.",
      },
      {
        question: "Do you design websites for businesses in Greater Noida and Delhi NCR?",
        answer: "Yes. We work with clients across Noida, Greater Noida, Delhi NCR and internationally, mostly over calls and WhatsApp.",
      },
      {
        question: "Will my website work on mobile?",
        answer:
          "Yes. Every website we design is mobile-first and tested on common phone and tablet sizes. Read more on [mobile responsive designing](/services/website-designing/mobile-responsive-designing).",
      },
      {
        question: "Can you redesign my existing website without losing my Google rankings?",
        answer:
          "Yes. We keep important URLs, set proper redirects and preserve useful content. See our [website redesigning service](/services/website-designing/website-redesigning).",
      },
      {
        question: "Do I need to provide content?",
        answer: "You can share your own text and photos, or we can write the content for an additional fee.",
      },
      { question: "How many revisions are included?", answer: "Two rounds of design revisions are included." },
    ],
    cta: "Get a Free Design Consultation",
  },
  "website-development": {
    title: "Website Development",
    shortDesc: "WordPress, PHP, eCommerce and custom CRM software built to scale.",
    seoTitle: "Website Development Company in Noida | Meta Web Studio",
    seoDesc:
      "Custom website development in Noida: WordPress, PHP, eCommerce and CRM software. Fast, secure, SEO-ready builds with transparent pricing.",
    h1: "Website Development Company in Noida for Custom, Fast Websites",
    intro:
      "We are a website development company in Noida that builds websites and business software that are fast, secure and ready for search. Whether you need a simple company site, an online store or an internal CRM, we choose the technology that fits your goal and budget instead of forcing one stack on every project.",
    sections: [
      {
        heading: "Our website development services",
        body: "[WordPress website development](/services/website-development/wordpress-website-development) for sites you can edit yourself. [PHP website development](/services/website-development/php-website-development) for custom logic. [eCommerce website development](/services/website-development/ecommerce-website-development) for online stores. [CRM software development](/services/website-development/crm-software-development) for managing leads, customers and teams.",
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
        question: "Can you build a custom CRM for my business?",
        answer:
          "Yes. Our [CRM software development](/services/website-development/crm-software-development) covers lead tracking, customer records, reports and user roles.",
      },
      {
        question: "Will the website be SEO-ready?",
        answer:
          "We build with clean code, fast loading, proper headings and meta tags. For ongoing growth, add our [SEO service](/services/digital-marketing/search-engine-optimization).",
      },
    ],
    cta: "Discuss Your Project",
  },
  "graphics-designing": {
    title: "Graphics Designing",
    shortDesc: "Logos, brochures and social media creatives that match your brand.",
    seoTitle: "Graphic Design Company in Noida | Meta Web Studio",
    seoDesc:
      "Graphic design in Noida: logos, brochures and social media posts that match your brand. Clean, professional work delivered on time. Free quote.",
    h1: "Graphic Design Company in Noida for Logos, Brochures and Social Posts",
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
          "You get 3 original logo concepts, then revisions on the concept you choose. See our [logo designing](/services/graphics-designing/logo-designing) service for the full process.",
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
    seoTitle: "Mobile App Development Company in Noida | Meta Web Studio",
    seoDesc:
      "Android and iOS app development in Noida. From idea and design to launch and support. Apps built for real business use. Free consultation.",
    h1: "Mobile App Development Company in Noida: Android and iOS",
    intro:
      "We design and build mobile apps for businesses that want to serve customers, run operations or launch a product. From a first idea to the app store release, we keep the scope clear and the process visible.",
    sections: [
      {
        heading: "Our app services",
        body: "[Android app development](/services/mobile-app-development/android-app-development) and [iOS app development](/services/mobile-app-development/ios-app-development), UI/UX design, backend and API integration, testing and store submission, and post-launch support. For a companion website or admin panel, see [website development](/services/website-development). To get users, add [digital marketing](/services/digital-marketing). See our [SwiftRide mobility app case study](/portfolio/swiftride-mobility-app).",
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
    seoTitle: "Digital Marketing Agency in Noida | Meta Web Studio",
    seoDesc:
      "Digital marketing agency in Noida for SEO, AI SEO, Google Ads, Meta Ads and social media. Focused on leads, with clear monthly reporting.",
    h1: "Digital Marketing Agency in Noida Focused on Leads and Sales",
    intro:
      "We are a digital marketing agency in Noida that measures success in enquiries and sales, not just clicks and likes. We combine search, paid ads and social media so each channel supports the others, and we report in plain language every month.",
    sections: [
      {
        heading: "Our digital marketing services",
        body: "[SEO](/services/digital-marketing/search-engine-optimization) to rank on Google for customer-intent searches. [AI SEO and GEO](/services/digital-marketing/ai-seo-geo-optimization) to appear in AI-generated answers. [Google Ads](/services/digital-marketing/google-adwords-ppc) for immediate, high-intent traffic. [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation) on Facebook and Instagram. [Social media marketing](/services/digital-marketing/social-media-marketing) to build trust and keep your audience engaged.",
      },
      {
        heading: "Marketing that starts with a good website",
        body: "Marketing works best when the website behind it converts. If yours needs work, our [website designing](/services/website-designing) and [development](/services/website-development) teams can fix it first, so ad spend and SEO effort are not wasted.\n\nSee how this comes together in our [ScalePulse B2B growth case study](/portfolio/scalepulse-b2b-growth-engine), and read our [AI SEO and GEO guide](/blog/ai-seo-geo-optimization-guide) to see where search is heading.",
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
          "If you need leads quickly, start with [Google Ads](/services/digital-marketing/google-adwords-ppc) or [Meta Ads](/services/digital-marketing/meta-ads-lead-generation). For long-term, lower-cost traffic, start with [SEO](/services/digital-marketing/search-engine-optimization). Many clients combine both.",
      },
      {
        question: "How long does SEO take to show results?",
        answer: "SEO usually takes a few months to build momentum, depending on competition and site health. Paid ads can produce enquiries faster.",
      },
      {
        question: "Do you guarantee rankings?",
        answer: "No. Anyone who guarantees rankings is overpromising. We commit to clear work, transparent reporting and steady improvement.",
      },
    ],
    cta: "Get a Free Growth Plan",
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
    { step: "01", title: "Problem & Scope", desc: "We agree on the problem the app solves and the features for version one." },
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
    seoTitle: "eCommerce Website Design Services in India | Meta Web Studio",
    seoDesc:
      "eCommerce website design services in India from a Noida agency. Clean product pages, smooth checkout, mobile-first layouts. Stores from ₹60,000.",
    h1: "eCommerce Website Design Services in India, from a Noida Agency",
    intro:
      "An online store should make buying easy. As an eCommerce website design company in Noida serving brands across India, we design eCommerce websites with clear product pages, simple navigation, fast loading and a checkout that does not lose customers. Online stores at Meta Web Studio start from around ₹60,000.",
    sections: [
      {
        heading: "What we design",
        body: "Home, category and product page layouts, cart and checkout flow, trust elements (reviews, returns, secure payments) and mobile-first screens, since most shoppers buy on phones. When your design is ready, our [eCommerce website development](/services/website-development/ecommerce-website-development) team builds it on the platform that suits you. See an example in our [LuxeCart fashion store case study](/portfolio/luxecart-fashion-store).",
        items: [
          "Home page with clear offers and best sellers",
          "Category pages with filters and sorting",
          "Product pages with large images, reviews and clear delivery details",
          "Cart and one-page checkout",
          "Trust elements: secure payment badges, return policy and customer reviews",
        ],
      },
      { heading: "Platforms", body: "WooCommerce, Shopify and custom stores." },
      {
        heading: "Why design matters for sales",
        body: "Even a small improvement in product page clarity or checkout steps can noticeably reduce abandoned carts. We design with that in mind and recommend what to test after launch. Wondering about budget? Read our guide to [eCommerce website development cost in India](/blog/ecommerce-website-development-cost-india) or see our [pricing](/pricing).",
      },
    ],
    benefits: [
      "Higher add-to-cart and checkout completion rates",
      "Lower bounce rate on category and product pages",
      "A premium look that supports better pricing",
      "Fewer customer questions thanks to clear product information",
    ],
    faqs: [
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
      { question: "Can I add products myself?", answer: "Yes, we show you how." },
      {
        question: "Can you redesign my existing online store?",
        answer: "Yes. We review where shoppers drop off and redesign those pages first.",
      },
    ],
    cta: "Plan My Online Store",
  },
  "website-redesigning": {
    title: "Website Redesigning",
    seoTitle: "Website Redesign Services in Noida | Meta Web Studio",
    seoDesc:
      "Outdated website? Redesign for speed, trust and leads while keeping your SEO value. Noida agency, free quote.",
    h1: "Website Redesign Services in Noida",
    intro:
      "If your website looks dated, loads slowly or does not bring enquiries, a redesign can fix that without starting from zero. We keep what works, fix what does not and protect the search rankings you have already earned.",
    sections: [
      {
        heading: "Our redesign process",
        ordered: true,
        items: [
          { title: "Audit", desc: "We review design, speed, SEO and traffic to see what to keep and what to change." },
          { title: "Plan", desc: "We map old URLs to new ones so no ranking is lost." },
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
        body: "A redesign is one of our [website designing services](/services/website-designing). We make every redesign [mobile responsive](/services/website-designing/mobile-responsive-designing), and after relaunch our [SEO team](/services/digital-marketing/search-engine-optimization) can help the new site climb further. Use our [website design checklist](/blog/high-converting-website-design-checklist) to see what to improve first.",
      },
    ],
    benefits: [
      "A website that finally reflects your current business",
      "Existing Google rankings preserved through the switch",
      "Faster pages that keep visitors from leaving",
      "Easier content updates after relaunch",
    ],
    faqs: [
      {
        question: "Will a redesign hurt my Google rankings?",
        answer:
          "Not when it is done correctly. We map every old URL to its new page, keep important content and set up 301 redirects before launch.",
      },
      {
        question: "Can you keep my existing content?",
        answer: "Yes. We can reuse, improve or rewrite your content, whatever serves your visitors and SEO best.",
      },
      {
        question: "How much does a website redesign cost?",
        answer: "Redesigns start from around ₹20,000. You get a fixed quote after our free website review. See our [pricing](/pricing).",
      },
    ],
    cta: "Get a Free Website Review",
  },
  "mobile-responsive-designing": {
    title: "Mobile Responsive Designing",
    seoTitle: "Mobile Responsive Website Design | Meta Web Studio",
    seoDesc: "Mobile-first website design that works on every phone, tablet and desktop. Built in Noida for better leads.",
    h1: "Mobile Responsive Website Design",
    intro:
      "Most of your visitors are on a phone. Google also judges your site mainly by its mobile version. A website that is hard to read or tap on a small screen loses customers and rankings.",
    sections: [
      {
        heading: "What we fix or build",
        items: [
          "Layouts that adapt to every screen size",
          "Text and buttons that are easy to read and tap",
          "Menus that work with a thumb",
          "Images that load fast on mobile data",
          "Forms that are quick to fill on a phone",
        ],
      },
      { heading: "How we test", body: "On real Android and iPhone devices and in common browsers, not only in a desktop preview." },
      {
        heading: "When responsive fixes are not enough",
        body: "If the site is old or slow at its core, a full [website redesign](/services/website-designing/website-redesigning) is often cheaper than patching it. Every website from our [website designing](/services/website-designing) team is mobile-first from day one, and a fast mobile site gives our [SEO work](/services/digital-marketing/search-engine-optimization) a strong base.",
      },
    ],
    benefits: [
      "Better rankings under Google's mobile-first indexing",
      "Fewer visitors leaving because the site is hard to use",
      "More calls and WhatsApp enquiries from mobile users",
      "One website that works everywhere",
    ],
    faqs: [
      {
        question: "Can you make my existing website responsive?",
        answer:
          "In most cases, yes. We review your current code and either adapt it or recommend a redesign if that is more cost-effective.",
      },
      {
        question: "Does a responsive design help SEO?",
        answer: "Yes. Google indexes the mobile version of your site first, so a good mobile experience directly supports rankings.",
      },
      {
        question: "Which devices do you test on?",
        answer: "Real Android phones and iPhones in common sizes, plus tablets and the main desktop browsers.",
      },
    ],
    cta: "Check My Website on Mobile",
  },

  // ---------------------------------------------------------------- Website Development
  "wordpress-website-development": {
    title: "WordPress Website Development",
    seoTitle: "WordPress Website Development Noida | Meta Web Studio",
    seoDesc:
      "WordPress website development in Noida. Custom themes, WooCommerce, speed and security. Easy to edit, built for SEO. Get a free quote.",
    h1: "WordPress Website Development Company in Noida",
    intro:
      "WordPress powers a large share of business websites because it is flexible and easy to manage. We build custom WordPress websites that look the way you want, load quickly and let you update content without a developer.",
    sections: [
      {
        heading: "What we build with WordPress",
        body: "Company websites, service sites, blogs, landing pages, membership and booking features, and WooCommerce stores. We also handle migrations, speed tuning and security hardening. Need a store? See [eCommerce website development](/services/website-development/ecommerce-website-development). Unsure whether WordPress is right? Read [WordPress vs Next.js for business](/blog/wordpress-vs-nextjs-for-business).",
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
        body: "You control your content, there is no per-month platform fee, and thousands of integrations are available.",
      },
      {
        heading: "Our difference",
        body: "We keep plugin count low, optimise images and caching, and structure every page for SEO so the site stays fast as it grows. It is one of our [website development services](/services/website-development).",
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
        question: "Is WordPress good for SEO?",
        answer:
          "Yes, when built properly with clean code, fast hosting and good structure. Learn more about our [SEO services](/services/digital-marketing/search-engine-optimization).",
      },
      { question: "Can you move my existing site to WordPress?", answer: "Yes, we handle migration with URL and content preservation." },
      { question: "Do you build custom plugins?", answer: "Yes, for features that off-the-shelf plugins do not cover." },
      { question: "Can you convert my Figma design to WordPress?", answer: "Yes, pixel-accurate and fully responsive." },
      { question: "Will I be able to edit the site?", answer: "Yes, and we provide a short training video." },
    ],
    cta: "Get a WordPress Quote",
  },
  "php-website-development": {
    title: "PHP Website Development",
    seoTitle: "PHP Website Development in Noida | Meta Web Studio",
    seoDesc: "Custom PHP website development for business logic, portals and dashboards. Secure, fast and scalable.",
    h1: "PHP Website Development Company in Noida",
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
    seoTitle: "eCommerce Development Company India | Meta Web Studio",
    seoDesc:
      "eCommerce website development company in India, based in Noida. WooCommerce stores with payments, shipping and inventory. Free quote.",
    h1: "eCommerce Website Development Company in India (Noida-Based)",
    intro:
      "Meta Web Studio is an eCommerce website development company based in Noida, building online stores for brands across India, the USA, the UK and Europe. We build stores that load fast, make checkout simple and are ready for search from day one. Online stores start from around ₹60,000. The final price depends on your products, features and integrations, and we confirm it in a fixed quote before we start.",
    sections: [
      {
        heading: "eCommerce development services we offer",
        body: "**Custom eCommerce development** for features that off-the-shelf themes cannot do. **WooCommerce stores** on [WordPress](/services/website-development/wordpress-website-development) that you can manage yourself. **Payment and UPI setup** with Indian payment gateways. **Shipping and inventory integrations**, order management and customer accounts. **Admin and reporting tools**, including a custom [CRM](/services/website-development/crm-software-development) when you need to track leads and repeat customers.",
        items: [
          "Product catalogue with variants, filters and search",
          "Payment gateways: Razorpay, PayU, Stripe, PayPal, UPI and cash on delivery",
          "Shipping and courier integration",
          "Inventory and order management",
          "Coupons, discounts and abandoned cart emails",
          "GST invoices and tax settings",
        ],
      },
      {
        heading: "From store design to sales growth",
        body: "A store sells when it is easy to use and easy to find. Our [eCommerce website designing](/services/website-designing/ecommerce-website-designing) team plans product pages and checkout for conversions. After launch, our [SEO team](/services/digital-marketing/search-engine-optimization) helps shoppers find you on Google and our [Meta Ads team](/services/digital-marketing/meta-ads-lead-generation) brings traffic from Facebook and Instagram. See a real example in our [LuxeCart fashion store case study](/portfolio/luxecart-fashion-store).",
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
        body: "WooCommerce suits businesses that want full control and no platform fee. Shopify suits teams that want a simple managed setup. Custom builds suit unique business models. We recommend after understanding your catalogue and budget.",
      },
    ],
    benefits: [
      "Start selling online with a reliable store",
      "Fewer failed payments and abandoned carts",
      "Less manual work for orders, shipping and invoices",
      "A store that can grow with your catalogue",
    ],
    faqs: [
      {
        question: "How much does eCommerce website development cost in India?",
        answer:
          "Online stores at Meta Web Studio start from around ₹60,000. Price depends on the number of products, custom features and integrations. Read our full guide to [eCommerce website development cost in India](/blog/ecommerce-website-development-cost-india).",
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
        question: "Are you an eCommerce development company near me in Delhi NCR?",
        answer:
          "We are based in Sector 63, Noida and work with clients across Delhi NCR, India and abroad, over calls, WhatsApp and video meetings.",
      },
      {
        question: "Can you add new features to my store later?",
        answer: "Yes. We offer ongoing support and can add features as your business grows.",
      },
    ],
    cta: "Start My Online Store",
  },
  "crm-software-development": {
    title: "CRM Software Development",
    seoTitle: "CRM Software Development in Noida | Meta Web Studio",
    seoDesc: "Custom CRM software for leads, customers, teams and reports. Built around your process. Free consultation.",
    h1: "CRM Software Development Company in Noida",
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
    seoTitle: "Logo Design Company in Noida | Meta Web Studio",
    seoDesc: "Professional logo design in Noida that gives your brand a clear, memorable identity. Free quote.",
    h1: "Logo Design Company in Noida",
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
    seoTitle: "Brochure Design Services in Noida | Meta Web Studio",
    seoDesc: "PDF brochure and company profile design in Noida. Clean layouts for print and digital. Free quote.",
    h1: "Brochure and Company Profile Design in Noida",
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
          "Captions and hashtags are part of our [social media marketing](/services/digital-marketing/social-media-marketing) service.",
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
    seoTitle: "Android App Development Company Noida | Meta Web Studio",
    seoDesc: "Android app development in Noida: design, build, test and launch on Google Play. Free consultation.",
    h1: "Android App Development Company in Noida",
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
        body: "Many businesses launch on Android first, then add [iOS app development](/services/mobile-app-development/ios-app-development). See all our [mobile app development services](/services/mobile-app-development), our [SwiftRide mobility app case study](/portfolio/swiftride-mobility-app), and how [digital marketing](/services/digital-marketing) can bring your first users.",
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
    seoTitle: "iOS App Development Company Noida | Meta Web Studio",
    seoDesc: "iPhone and iPad app development in Noida with clean design and App Store launch support.",
    h1: "iOS App Development Company in Noida",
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
    seoTitle: "SEO Services in Noida | Meta Web Studio",
    seoDesc:
      "SEO services in Noida that bring customers from Google. Technical SEO, content, local SEO and monthly reporting. Honest timelines, no guarantees.",
    h1: "SEO Services That Bring Customers From Google",
    intro:
      "SEO company in Noida for local and international businesses. When people search for what you sell, your business should appear. SEO makes that happen through a better website, better content and stronger signals that Google can trust you.",
    sections: [
      {
        heading: "What our SEO services in Noida include",
        body: "**Technical SEO:** site speed, crawlability, indexing, mobile usability, schema markup and fixing errors that block rankings.\n\n**On-page SEO:** keyword research, titles, headings, meta descriptions, internal links and content improvements for each page.\n\n**Content SEO:** service pages, blog posts and FAQs written around what your customers search.\n\n**Local SEO:** Google Business Profile, local citations and consistent name, address and phone details, which matter a lot for \"near me\" and \"in Noida\" searches.\n\n**Reporting:** a clear monthly report on rankings, traffic and enquiries.",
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
        body: "SEO works best with a fast, well-built site. Our [website development](/services/website-development) team can fix technical problems, and our [AI SEO and GEO service](/services/digital-marketing/ai-seo-geo-optimization) helps you appear in AI-generated answers too. For quicker leads while SEO builds, add [Google Ads](/services/digital-marketing/google-adwords-ppc). See all our [digital marketing services](/services/digital-marketing).",
      },
      {
        heading: "Realistic timeline",
        body: "SEO is a long-term channel. Most sites see early movement in 3 months and stronger results in 6 to 9 months, depending on competition. We do not guarantee a number one rank because no one honestly can. Read our [AI SEO and GEO guide](/blog/ai-seo-geo-optimization-guide) to see how search is changing.",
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
          "SEO is priced monthly, depending on your industry, competition and the number of pages to work on. Plans start from around ₹15,000 per month. After a free audit we share a clear scope and price.",
      },
      {
        question: "Can you guarantee first-page rankings?",
        answer: "No honest agency can guarantee rankings. We focus on the work that moves rankings and share monthly progress.",
      },
      {
        question: "How long before I see results?",
        answer: "Usually a few months, depending on competition and the starting state of your site.",
      },
      {
        question: "Do you offer local SEO in Noida?",
        answer: "Yes. We set up and optimize your Google Business Profile and local signals so nearby customers find you.",
      },
    ],
    cta: "Get a Free SEO Audit",
  },
  "ai-seo-geo-optimization": {
    title: "AI SEO & GEO Optimization",
    seoTitle: "AI SEO & GEO Optimization Services | Meta Web Studio",
    seoDesc:
      "AI SEO and GEO services to help your business appear in Google AI answers, ChatGPT and other AI search tools. Based in Noida, serving India and abroad.",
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
        body: "Service businesses, clinics, agencies, eCommerce brands and B2B companies that want to be recommended when people ask AI tools for providers like them. Read our [AI SEO and GEO guide](/blog/ai-seo-geo-optimization-guide) for a deeper look.\n\nSchema and site speed often need developer work, which our [website development](/services/website-development) team handles. See all our [digital marketing services](/services/digital-marketing).",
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
    seoTitle: "Google Ads Agency in Noida (PPC) | Meta Web Studio",
    seoDesc:
      "Google Ads and PPC management in Noida. Search, display and remarketing campaigns focused on leads and low cost per enquiry. Clear reporting.",
    h1: "Google Ads Agency in Noida for Leads and Sales",
    intro:
      "Google Ads puts your business in front of people who are already searching for what you offer. We plan, launch and optimize campaigns around cost per enquiry, not clicks, and we send simple reports so you always know what your budget is doing.",
    sections: [
      {
        heading: "What we manage",
        body: "Account setup and tracking, keyword and audience research, ad copy, landing page recommendations, bid and budget optimization, negative keywords and remarketing. Landing pages matter as much as ads, so our [website designing team](/services/website-designing) can build pages that convert.",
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
        answer: "Yes, through our [website designing service](/services/website-designing).",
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
    seoTitle: "Social Media Marketing Agency in Noida | Meta Web Studio",
    seoDesc: "Social media marketing in Noida: content, posting, community and ads that build trust and leads.",
    h1: "Social Media Marketing Agency in Noida",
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
        body: "Organic posts build trust, while [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation) brings enquiries faster. Our [social media post design](/services/graphics-designing/social-media-post-design) team keeps every creative on-brand. See all our [digital marketing services](/services/digital-marketing).",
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
          "Organic management is separate from paid ads. See our [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation) service for paid campaigns.",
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
    seoTitle: "Meta Ads Agency in Noida | Meta Web Studio",
    seoDesc:
      "Meta Ads lead generation on Facebook and Instagram. Creatives, targeting, lead forms and tracking by a Noida agency. Pay for results you can measure.",
    h1: "Meta Ads Lead Generation on Facebook and Instagram",
    intro:
      "Facebook and Instagram let you reach the right people by location, interest and behavior. We build Meta Ads campaigns that collect real enquiries through lead forms, WhatsApp or your website, and we track every lead back to the ad that produced it.",
    sections: [
      {
        heading: "What we do",
        body: "Audience research, ad creatives and copy, lead forms and landing pages, Pixel and conversion tracking, retargeting and weekly optimization. Need fresh creatives? Our [graphic design team](/services/graphics-designing/social-media-post-design) makes ad images and social posts. For free organic reach as well, see [social media marketing](/services/digital-marketing/social-media-marketing).",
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
        body: "Clinics, spas, real estate, education, coaching, local services and eCommerce brands. Want search traffic as well? See [Google Ads](/services/digital-marketing/google-adwords-ppc), our [ScalePulse B2B growth case study](/portfolio/scalepulse-b2b-growth-engine) and all our [digital marketing services](/services/digital-marketing).",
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
  return content.sections.some((s) => /process|how we build/i.test(s.heading));
}
