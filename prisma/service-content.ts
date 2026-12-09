/**
 * Unique SEO content for every service page (titles, meta descriptions, features, benefits, FAQs)
 * and a delivery process per category. Used by prisma/seed.ts.
 */

type Feature = { title: string; desc: string };
type Faq = { question: string; answer: string };
type Step = { step: string; title: string; desc: string };

export type ServiceContent = {
  seoTitle: string; // ≤ 60 characters
  seoDesc: string; // ≤ 160 characters
  features: Feature[];
  benefits: string[];
  faqs: Faq[];
};

export const CATEGORY_PROCESS: Record<string, Step[]> = {
  "website-designing": [
    { step: "01", title: "Brand & Goal Discovery", desc: "We learn your audience, competitors and the action you want visitors to take." },
    { step: "02", title: "Wireframes & Sitemap", desc: "Page structure and content hierarchy planned for clarity and conversions." },
    { step: "03", title: "UI Design in Figma", desc: "Pixel-perfect desktop and mobile designs, refined with your feedback." },
    { step: "04", title: "Handoff & Launch", desc: "Developer-ready designs, responsive QA and launch support." },
  ],
  "website-development": [
    { step: "01", title: "Requirements & Architecture", desc: "Features, integrations and data model documented before coding starts." },
    { step: "02", title: "Agile Development", desc: "Weekly builds on a staging link so you can review real progress." },
    { step: "03", title: "Testing & Security", desc: "Functional, speed and security testing across browsers and devices." },
    { step: "04", title: "Deployment & Support", desc: "Go-live on fast hosting, backups, monitoring and ongoing maintenance." },
  ],
  "graphics-designing": [
    { step: "01", title: "Creative Brief", desc: "We capture your brand personality, audience and where the design will be used." },
    { step: "02", title: "Concepts", desc: "Multiple creative directions presented with clear reasoning." },
    { step: "03", title: "Refinement", desc: "Your chosen concept polished through structured revision rounds." },
    { step: "04", title: "Final Files", desc: "Print and digital-ready files in every format you need." },
  ],
  "mobile-app-development": [
    { step: "01", title: "Product Discovery", desc: "User flows, feature list and MVP scope agreed with clear milestones." },
    { step: "02", title: "UI/UX Prototype", desc: "Clickable prototype tested before development begins." },
    { step: "03", title: "Build & Test", desc: "App, backend and admin panel developed with device testing every sprint." },
    { step: "04", title: "Store Launch", desc: "Play Store / App Store submission, analytics and post-launch updates." },
  ],
  "digital-marketing": [
    { step: "01", title: "Audit & Tracking Setup", desc: "Website, competitor and analytics audit with GA4 and conversion tracking." },
    { step: "02", title: "Strategy & Plan", desc: "Keywords, audiences, budgets and content calendar mapped to your goals." },
    { step: "03", title: "Launch & Optimise", desc: "Campaigns and content go live, then improve weekly based on data." },
    { step: "04", title: "Report & Scale", desc: "Clear monthly reports on leads and ROI, and scaling of what works." },
  ],
};

export const SERVICE_CONTENT: Record<string, ServiceContent> = {
  // ---------------------------------------------------------------- Website Designing
  "website-designing": {
    seoTitle: "Website Designing Company in India | MegaWebStudio",
    seoDesc: "Custom, mobile-friendly website design that builds trust and turns visitors into enquiries. UI/UX, Figma prototypes and SEO-ready layouts. Get a free quote.",
    features: [
      { title: "Custom UI/UX Design", desc: "Unique layouts designed around your brand and customers — never a reused template." },
      { title: "Conversion-Focused Layouts", desc: "Clear calls to action, trust signals and enquiry forms placed where they get results." },
      { title: "Figma Prototypes", desc: "See and click through your website before a single line of code is written." },
      { title: "SEO-Ready Structure", desc: "Proper heading hierarchy, fast-loading assets and clean page structure from day one." },
    ],
    benefits: [
      "A professional first impression that builds instant credibility",
      "More enquiries from the same amount of traffic",
      "Consistent branding across every page and device",
      "A design system that makes future pages quick to add",
    ],
    faqs: [
      { question: "How much does website designing cost?", answer: "Business website designs start at ₹14,999 for up to 5 pages. The final price depends on the number of pages, custom illustrations and features — see our pricing page or ask for a free quote." },
      { question: "How long does it take to design a website?", answer: "A typical 5–10 page business website is designed in 1–2 weeks, including two rounds of revisions." },
      { question: "Will I be able to review the design before development?", answer: "Yes. You get clickable Figma prototypes for desktop and mobile and approve them before development starts." },
    ],
  },
  "ecommerce-website-designing": {
    seoTitle: "Ecommerce Website Design Services | MegaWebStudio",
    seoDesc: "High-converting online store designs with easy product discovery, trust-building product pages and a smooth mobile checkout. Shopify & WooCommerce ready.",
    features: [
      { title: "Product Page Design", desc: "Image galleries, variants, reviews and delivery info laid out to answer buyer questions." },
      { title: "Smart Navigation", desc: "Category menus, filters and search designed so shoppers find products in seconds." },
      { title: "Mobile Checkout UX", desc: "Short, distraction-free checkout flows built for thumbs and UPI payments." },
      { title: "Platform-Ready Designs", desc: "Designs prepared for Shopify, WooCommerce or a custom storefront." },
    ],
    benefits: [
      "Higher add-to-cart and checkout completion rates",
      "Lower bounce rate on category and product pages",
      "A premium look that supports better pricing",
      "Fewer customer questions thanks to clear product information",
    ],
    faqs: [
      { question: "Do you design for Shopify and WooCommerce?", answer: "Yes. We design for both, and for custom Next.js storefronts, following each platform's theme structure." },
      { question: "Can you redesign my existing online store?", answer: "Yes. We review your analytics to find where shoppers drop off and redesign those pages first." },
      { question: "Is the design optimised for mobile shoppers?", answer: "Mobile is designed first, because most Indian ecommerce traffic and orders come from smartphones." },
    ],
  },
  "website-redesigning": {
    seoTitle: "Website Redesign Services Without Losing SEO | MegaWebStudio",
    seoDesc: "Modernise an outdated, slow website while keeping your Google rankings. Fresh UI, faster pages, proper redirects and an SEO-safe migration plan.",
    features: [
      { title: "UX & Content Audit", desc: "We find what works, what confuses visitors and which pages bring traffic today." },
      { title: "Modern Visual Refresh", desc: "Updated typography, colours, imagery and layouts that match your brand today." },
      { title: "SEO-Safe Migration", desc: "URL mapping, 301 redirects and metadata carried over so rankings are protected." },
      { title: "Speed Improvements", desc: "Lighter pages, optimised images and modern code for better Core Web Vitals." },
    ],
    benefits: [
      "A website that finally reflects your current business",
      "Existing Google rankings preserved through the switch",
      "Faster pages that keep visitors from leaving",
      "Easier content updates after relaunch",
    ],
    faqs: [
      { question: "Will a redesign hurt my Google rankings?", answer: "Not when it is done correctly. We map every old URL to its new page, keep important content and set up 301 redirects before launch." },
      { question: "Can you keep my existing content?", answer: "Yes. We can reuse, improve or rewrite your content — whatever serves your visitors and SEO best." },
      { question: "Do I need new hosting for a redesign?", answer: "Not necessarily. We will advise based on your current hosting's speed and reliability." },
    ],
  },
  "mobile-responsive-designing": {
    seoTitle: "Mobile Responsive Website Design | MegaWebStudio",
    seoDesc: "Make your website look and work perfectly on every phone, tablet and screen size. Mobile-first layouts that pass Google's mobile-friendly standards.",
    features: [
      { title: "Mobile-First Layouts", desc: "Designed for small screens first, then scaled up to tablets and desktops." },
      { title: "Touch-Friendly UI", desc: "Large tap targets, readable text and thumb-friendly navigation." },
      { title: "Cross-Device Testing", desc: "Checked on real Android phones, iPhones, tablets and common browsers." },
      { title: "Responsive Images", desc: "Correctly sized images for each screen so pages stay fast on mobile data." },
    ],
    benefits: [
      "Better rankings under Google's mobile-first indexing",
      "Fewer visitors leaving because the site is hard to use",
      "More calls and WhatsApp enquiries from mobile users",
      "One website that works everywhere — no separate mobile site",
    ],
    faqs: [
      { question: "Can you make my existing website responsive?", answer: "In most cases, yes. We audit your current code and either adapt it or recommend a redesign if that is more cost-effective." },
      { question: "Which devices do you test on?", answer: "Popular Android phones, iPhones, iPads and laptops, across Chrome, Safari, Edge and Firefox." },
      { question: "Does a responsive design help SEO?", answer: "Yes. Google indexes the mobile version of your site first, so a good mobile experience directly supports rankings." },
    ],
  },
  // ---------------------------------------------------------------- Website Development
  "php-website-development": {
    seoTitle: "PHP & Laravel Website Development | MegaWebStudio",
    seoDesc: "Secure, fast custom PHP and Laravel web development — business websites, portals, dashboards and APIs built to scale. Free consultation.",
    features: [
      { title: "Laravel & Core PHP", desc: "Modern PHP 8+ code following framework best practices and clean architecture." },
      { title: "Custom Admin Panels", desc: "Role-based dashboards to manage content, users, orders or leads." },
      { title: "API Integrations", desc: "Payment gateways, SMS, WhatsApp, CRMs and third-party services connected securely." },
      { title: "Security Hardening", desc: "Protection against SQL injection, XSS and CSRF, plus regular backups." },
    ],
    benefits: [
      "A web application built exactly around your workflow",
      "Lower running costs on widely available PHP hosting",
      "Code you fully own and can extend later",
      "Reliable performance as your users and data grow",
    ],
    faqs: [
      { question: "Why choose Laravel for my project?", answer: "Laravel offers built-in security, a mature ecosystem and fast development, which makes it ideal for portals, dashboards and business applications." },
      { question: "Can you maintain an existing PHP website?", answer: "Yes. We audit the code, fix urgent issues and then offer monthly maintenance and upgrades." },
      { question: "Will I get the source code?", answer: "Yes. Once the project is paid in full, you own the complete source code and database." },
    ],
  },
  "ecommerce-website-development": {
    seoTitle: "Ecommerce Website Development Company | MegaWebStudio",
    seoDesc: "Launch a fast, secure online store with Razorpay/UPI payments, shipping integration, GST invoices and an easy admin panel. Shopify, WooCommerce or custom.",
    features: [
      { title: "Payment Gateways", desc: "Razorpay, PhonePe, Stripe, UPI and cash-on-delivery set up and tested." },
      { title: "Shipping & GST", desc: "Shiprocket or Delhivery integration with automatic GST-compliant invoices." },
      { title: "Inventory & Orders", desc: "Simple dashboards to manage stock, orders, returns and customers." },
      { title: "Marketing Ready", desc: "Coupons, abandoned-cart reminders, Meta Pixel and Google Analytics built in." },
    ],
    benefits: [
      "Start selling online quickly with a reliable store",
      "Fewer failed payments and abandoned carts",
      "Less manual work for orders, shipping and invoices",
      "A store that can grow from 50 to 5,000+ products",
    ],
    faqs: [
      { question: "Which platform is best for my online store?", answer: "Shopify suits fast launches, WooCommerce suits content-heavy stores, and a custom build suits unique workflows. We recommend one after understanding your products and budget." },
      { question: "Can you integrate Razorpay and UPI?", answer: "Yes. We integrate Razorpay, UPI, cards, net banking, wallets and COD as required." },
      { question: "How long does an ecommerce website take?", answer: "A standard store takes 2–4 weeks; custom marketplaces or large catalogues take longer." },
    ],
  },
  "wordpress-website-development": {
    seoTitle: "WordPress Website Development Services | MegaWebStudio",
    seoDesc: "Custom WordPress websites that are fast, secure and easy to update — custom themes, page builders, WooCommerce and speed optimisation.",
    features: [
      { title: "Custom Themes", desc: "Lightweight themes built for your design — no bloated multipurpose templates." },
      { title: "Easy Content Editing", desc: "Edit pages, posts and images yourself with a simple, well-organised dashboard." },
      { title: "Speed Optimisation", desc: "Caching, image compression and minimal plugins for fast load times." },
      { title: "Security & Backups", desc: "Hardened setup, regular updates and automatic backups." },
    ],
    benefits: [
      "Update your website without calling a developer",
      "A huge plugin ecosystem when you need new features",
      "Strong SEO foundations with proven plugins",
      "Lower long-term maintenance cost",
    ],
    faqs: [
      { question: "Is WordPress good for business websites?", answer: "Yes. WordPress powers a large share of the web and is ideal for content-rich business sites, blogs and small stores." },
      { question: "Will my WordPress site be slow?", answer: "Not with a custom theme and the right setup. We keep plugins minimal and optimise images, caching and hosting." },
      { question: "Can you migrate my site to WordPress?", answer: "Yes. We move your content and set up redirects so you keep your search rankings." },
    ],
  },
  "crm-software-development": {
    seoTitle: "Custom CRM Software Development | MegaWebStudio",
    seoDesc: "Custom CRM software to track leads, automate follow-ups and see sales performance in one place. WhatsApp, email and website form integrations.",
    features: [
      { title: "Lead Management", desc: "Capture leads from your website, ads and WhatsApp into one pipeline." },
      { title: "Automated Follow-ups", desc: "Reminders, email and WhatsApp messages triggered at the right moment." },
      { title: "Sales Dashboards", desc: "Live reports on leads, conversions, team performance and revenue." },
      { title: "Roles & Permissions", desc: "Control exactly what each team member can see and edit." },
    ],
    benefits: [
      "No more leads lost in spreadsheets and chats",
      "Faster response times that win more deals",
      "Clear visibility into your sales pipeline",
      "A system that matches your process — not the other way round",
    ],
    faqs: [
      { question: "Why build a custom CRM instead of using an off-the-shelf tool?", answer: "A custom CRM fits your exact workflow, has no per-user subscription fees and can integrate with any system you already use." },
      { question: "Can the CRM capture leads from my website and Meta ads?", answer: "Yes. Website forms, Meta lead ads, Google Ads and WhatsApp can all feed leads directly into the CRM." },
      { question: "Is my CRM data secure?", answer: "Yes. We use role-based access, encrypted connections and regular backups, and you own all the data." },
    ],
  },
  // ---------------------------------------------------------------- Graphics Designing
  "pdf-brochure-design": {
    seoTitle: "Company Profile & PDF Brochure Design | MegaWebStudio",
    seoDesc: "Professional company profiles, sales brochures and catalogues — designed for print and interactive PDF sharing on email and WhatsApp.",
    features: [
      { title: "Company Profiles", desc: "Tell your story, services and credentials in a polished, persuasive format." },
      { title: "Product Catalogues", desc: "Organised product pages with specifications, pricing and ordering details." },
      { title: "Interactive PDFs", desc: "Clickable links, contact buttons and navigation for digital sharing." },
      { title: "Print-Ready Files", desc: "CMYK, bleed and high-resolution exports ready for any printer." },
    ],
    benefits: [
      "Win client trust in meetings, tenders and pitches",
      "A shareable sales tool for WhatsApp and email",
      "Consistent brand presentation across all material",
      "Clear information that shortens the sales cycle",
    ],
    faqs: [
      { question: "Do you write the brochure content too?", answer: "Yes. We can write or refine the copy so it is clear, persuasive and on-brand." },
      { question: "What file formats will I receive?", answer: "Print-ready PDF, a lightweight digital PDF, and the editable source files if required." },
      { question: "How many pages can a brochure have?", answer: "Anything from a single-page flyer to 40+ page catalogues — pricing depends on page count." },
    ],
  },
  "logo-designing": {
    seoTitle: "Professional Logo Design & Brand Identity | MegaWebStudio",
    seoDesc: "Memorable, original logos with colour palettes, fonts and brand guidelines. Multiple concepts, unlimited clarity, and files for print and digital use.",
    features: [
      { title: "Original Concepts", desc: "Several hand-crafted logo directions based on your brand story." },
      { title: "Colour & Typography", desc: "A brand palette and font pairing that work everywhere." },
      { title: "Brand Guidelines", desc: "A simple guide showing how to use your logo correctly." },
      { title: "All File Formats", desc: "Vector, PNG, SVG and social-ready versions in light and dark variants." },
    ],
    benefits: [
      "A brand people recognise and remember",
      "A professional image that supports premium pricing",
      "Consistent visuals across website, print and social",
      "Full ownership and copyright of the final logo",
    ],
    faqs: [
      { question: "How many logo concepts will I get?", answer: "Usually three distinct concepts, followed by revisions on the one you choose." },
      { question: "Do I own the copyright to my logo?", answer: "Yes. After final payment, the logo and all source files are fully yours." },
      { question: "Can you redesign my existing logo?", answer: "Yes. We can modernise your current logo while keeping the recognition you have built." },
    ],
  },
  "social-media-post-design": {
    seoTitle: "Social Media Post & Creative Design | MegaWebStudio",
    seoDesc: "Scroll-stopping Instagram, Facebook and LinkedIn creatives — posts, carousels, reels covers and ad banners designed to match your brand.",
    features: [
      { title: "Branded Templates", desc: "A consistent visual style so your feed looks professional and recognisable." },
      { title: "Carousels & Infographics", desc: "Educational, swipeable content that earns saves and shares." },
      { title: "Ad Creatives", desc: "Static and motion ad designs sized for Meta and Google placements." },
      { title: "Festive & Campaign Posts", desc: "Timely creatives for festivals, offers and product launches." },
    ],
    benefits: [
      "More engagement and followers from better visuals",
      "A consistent brand presence without in-house designers",
      "Higher click-through rates on paid ads",
      "Content delivered on time every month",
    ],
    faqs: [
      { question: "Do you offer monthly social media design packages?", answer: "Yes. Monthly packages include a fixed number of posts, carousels and story designs." },
      { question: "Do you also write captions?", answer: "Captions and hashtags can be added as part of our social media marketing service." },
      { question: "Which platforms do you design for?", answer: "Instagram, Facebook, LinkedIn, YouTube thumbnails and ad placements across Meta and Google." },
    ],
  },
  // ---------------------------------------------------------------- Mobile App Development
  "android-app-development": {
    seoTitle: "Android App Development Company | MegaWebStudio",
    seoDesc: "Fast, secure Android apps in Kotlin or Flutter — from MVP to Play Store launch, with admin panel, payments, notifications and analytics.",
    features: [
      { title: "Native & Cross-Platform", desc: "Kotlin for native performance or Flutter/React Native to cover iOS too." },
      { title: "Backend & Admin Panel", desc: "APIs, database and a web dashboard to manage users and content." },
      { title: "Payments & Notifications", desc: "UPI, Razorpay, push notifications and in-app messaging." },
      { title: "Play Store Launch", desc: "Store listing, compliance checks and release management handled for you." },
    ],
    benefits: [
      "Reach India's largest smartphone audience",
      "Direct, repeat engagement through push notifications",
      "Scalable architecture ready for growth",
      "Analytics to understand how users behave",
    ],
    faqs: [
      { question: "How much does an Android app cost?", answer: "MVP apps start around ₹49,999. Cost depends on features, integrations and whether you also need iOS." },
      { question: "How long does it take to build an app?", answer: "A focused MVP takes about 3–6 weeks; larger apps are delivered in phased sprints." },
      { question: "Will you publish the app on the Play Store?", answer: "Yes. We prepare the listing, assets and builds and handle the submission process." },
    ],
  },
  "ios-app-development": {
    seoTitle: "iOS & iPhone App Development Services | MegaWebStudio",
    seoDesc: "Premium iPhone and iPad apps built in Swift or Flutter, following Apple's design guidelines, with App Store submission and support.",
    features: [
      { title: "Swift & SwiftUI", desc: "Native iOS apps with smooth performance and a polished Apple feel." },
      { title: "Apple Design Guidelines", desc: "Interfaces that follow Human Interface Guidelines for faster approval." },
      { title: "Secure Integrations", desc: "Sign in with Apple, in-app purchases, payments and secure APIs." },
      { title: "App Store Submission", desc: "TestFlight betas, store assets and review support until approval." },
    ],
    benefits: [
      "Reach high-value iPhone users",
      "A premium experience that builds brand trust",
      "Smooth App Store approval",
      "Long-term updates as iOS evolves",
    ],
    faqs: [
      { question: "Can one app work on both iPhone and Android?", answer: "Yes. With Flutter or React Native we can build one codebase for both platforms." },
      { question: "Do I need an Apple developer account?", answer: "Yes, the app is published under your own Apple Developer account. We help you set it up." },
      { question: "How long does App Store approval take?", answer: "Usually a few days. We prepare everything to minimise the chance of rejection." },
    ],
  },
  // ---------------------------------------------------------------- Digital Marketing
  "search-engine-optimization": {
    seoTitle: "SEO Services Company in India | MegaWebStudio",
    seoDesc: "Rank higher on Google and get steady organic leads. Technical SEO, keyword research, content, local SEO and link building with transparent monthly reports.",
    features: [
      { title: "Technical SEO Audit", desc: "Speed, indexing, crawl errors, schema and Core Web Vitals fixed first." },
      { title: "Keyword & Content Strategy", desc: "Pages and articles targeting the searches your buyers actually make." },
      { title: "Local SEO", desc: "Google Business Profile optimisation and local citations for nearby customers." },
      { title: "Ethical Link Building", desc: "Quality mentions and backlinks from relevant, trusted websites." },
    ],
    benefits: [
      "Consistent leads without paying for every click",
      "Higher visibility for high-intent searches",
      "Long-lasting results that compound over time",
      "Clear reports showing rankings, traffic and enquiries",
    ],
    faqs: [
      { question: "How long does SEO take to show results?", answer: "Most websites see meaningful movement in 3–6 months, depending on competition and the site's starting point." },
      { question: "Do you guarantee first-page rankings?", answer: "No honest agency can guarantee rankings. We guarantee best-practice work and transparent reporting on the results." },
      { question: "Is local SEO included?", answer: "Yes, for businesses that serve a city or region we include Google Business Profile and local SEO work." },
    ],
  },
  "ai-seo-geo-optimization": {
    seoTitle: "AI SEO & GEO Services for ChatGPT & Gemini | MegaWebStudio",
    seoDesc: "Get your brand recommended in ChatGPT, Gemini, Perplexity and Google AI Overviews with Generative Engine Optimization (GEO) and entity SEO.",
    features: [
      { title: "Entity & Brand Optimisation", desc: "Consistent, clear facts about your business across the web." },
      { title: "Structured Data", desc: "Advanced schema markup that AI systems and search engines can read." },
      { title: "Answer-Focused Content", desc: "Content written to directly answer the questions buyers ask AI assistants." },
      { title: "Citation Building", desc: "Mentions on trusted sites that AI engines rely on as sources." },
    ],
    benefits: [
      "Visibility in AI answers where buyers now research",
      "An early advantage over competitors still ignoring AI search",
      "Stronger traditional SEO at the same time",
      "Brand authority that compounds across platforms",
    ],
    faqs: [
      { question: "What is GEO (Generative Engine Optimization)?", answer: "GEO is the practice of making your brand easy for AI systems like ChatGPT and Gemini to understand, trust and recommend in their answers." },
      { question: "Is AI SEO different from normal SEO?", answer: "It builds on SEO but focuses more on entities, structured data, citations and direct answers rather than only keywords and links." },
      { question: "How do you measure AI search visibility?", answer: "We track brand mentions and citations across major AI assistants for your key queries and report changes monthly." },
    ],
  },
  "google-adwords-ppc": {
    seoTitle: "Google Ads (PPC) Management Agency | MegaWebStudio",
    seoDesc: "Get qualified leads and sales from Google Search, Shopping and Performance Max campaigns. Conversion tracking, landing pages and weekly optimisation.",
    features: [
      { title: "Campaign Setup", desc: "Search, Shopping, Display and Performance Max campaigns structured properly." },
      { title: "Conversion Tracking", desc: "GA4, Google Tag Manager and call/WhatsApp tracking so every lead is counted." },
      { title: "Keyword & Bid Management", desc: "Negative keywords and bidding strategies that cut wasted spend." },
      { title: "Landing Page Optimisation", desc: "Focused landing pages that turn clicks into enquiries." },
    ],
    benefits: [
      "Leads from day one, not months later",
      "Lower cost per lead through constant optimisation",
      "Full transparency — the ad account stays in your name",
      "Budget focused on the keywords that actually convert",
    ],
    faqs: [
      { question: "What budget do I need for Google Ads?", answer: "Many local businesses start with ₹15,000–₹30,000 per month in ad spend; we recommend a budget after reviewing your market." },
      { question: "Is the management fee separate from ad spend?", answer: "Yes. Your ad spend is paid directly to Google; our fee covers strategy, setup and optimisation." },
      { question: "Who owns the Google Ads account?", answer: "You do. We work inside your account so all data and history stay with you." },
    ],
  },
  "social-media-marketing": {
    seoTitle: "Social Media Marketing Agency (SMO & SMM) | MegaWebStudio",
    seoDesc: "Grow followers, engagement and enquiries on Instagram, Facebook, LinkedIn and YouTube with planned content, reels and community management.",
    features: [
      { title: "Content Calendar", desc: "A monthly plan of posts, reels and stories aligned to your goals." },
      { title: "Reels & Short Video", desc: "Short-form video ideas, scripts and editing that grow reach." },
      { title: "Profile Optimisation", desc: "Bios, highlights, links and branding that convert visitors into followers." },
      { title: "Community Management", desc: "Timely replies to comments and messages to build relationships." },
    ],
    benefits: [
      "A consistent, professional social presence",
      "More reach and engagement from planned content",
      "A loyal community that trusts your brand",
      "More enquiries via Instagram and WhatsApp DMs",
    ],
    faqs: [
      { question: "Which social platforms should my business be on?", answer: "It depends on your audience — B2B brands usually focus on LinkedIn, while consumer brands focus on Instagram and Facebook. We recommend after an audit." },
      { question: "How many posts will you publish each month?", answer: "Packages typically include 8–20 posts and reels per month, depending on the plan." },
      { question: "Is paid advertising included?", answer: "Organic management is separate from paid ads. See our Meta Ads Lead Generation service for paid campaigns." },
    ],
  },
  "meta-ads-lead-generation": {
    seoTitle: "Meta Ads Lead Generation (Facebook & Instagram) | MegaWebStudio",
    seoDesc: "Generate qualified leads every day with Facebook and Instagram ads — lead forms, WhatsApp campaigns, retargeting, Pixel and Conversions API.",
    features: [
      { title: "Audience Targeting", desc: "Interest, lookalike and retargeting audiences built from your real customers." },
      { title: "Creative Testing", desc: "Multiple ad creatives and hooks tested to find the winners fast." },
      { title: "Lead Forms & WhatsApp", desc: "Instant forms and click-to-WhatsApp campaigns with lead quality filters." },
      { title: "Pixel & Conversions API", desc: "Accurate tracking so Meta optimises for real leads, not just clicks." },
    ],
    benefits: [
      "A predictable flow of new leads every day",
      "Lower cost per lead through continuous testing",
      "Leads delivered straight to your CRM or WhatsApp",
      "Clear reporting on spend, leads and cost per lead",
    ],
    faqs: [
      { question: "How quickly will I get leads from Meta Ads?", answer: "Most campaigns start generating leads within the first week; costs improve over 2–4 weeks of optimisation." },
      { question: "How do you improve lead quality?", answer: "We add qualifying questions to forms, refine audiences and optimise for conversions using the Conversions API." },
      { question: "Can leads go directly into my CRM?", answer: "Yes. Leads can be sent automatically to your CRM, Google Sheets, email or WhatsApp." },
    ],
  },
};
