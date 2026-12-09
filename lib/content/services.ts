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
    seoTitle: "Website Designing Company in Noida | MetaWebStudio",
    seoDesc:
      "Custom website design that looks sharp on every device and turns visitors into leads. Business sites, online stores and redesigns from our Noida studio.",
    h1: "Website Designing Services in Noida",
    intro:
      "Your website is often the first thing a customer sees. We design websites that look professional, load quickly and guide visitors towards one clear action: calling, booking or buying.",
    sections: [
      { heading: "What we design", body: "Business websites, eCommerce stores, redesigns of outdated sites and mobile-responsive layouts." },
      {
        heading: "Our design approach",
        body: "We start with your customer and your goal, then plan the page structure, then design. Every layout is tested on phones first because most visitors browse on mobile.",
      },
    ],
    cta: "Get a Free Design Consultation",
  },
  "website-development": {
    title: "Website Development",
    shortDesc: "WordPress, PHP, eCommerce and custom CRM software built to scale.",
    seoTitle: "Website Development Company in Noida | MetaWebStudio",
    seoDesc:
      "Secure, fast and scalable website development in WordPress, PHP and custom code. eCommerce, CRM and business web apps built by our Noida team.",
    h1: "Website Development Services in Noida",
    intro:
      "A good design needs solid engineering behind it. We build websites and web applications that are fast, secure and easy to grow, using the right technology for your goal instead of one tool for everything.",
    sections: [
      { heading: "What we build", body: "WordPress websites, PHP websites, eCommerce stores and CRM or custom business software." },
      {
        heading: "Our standards",
        body: "Clean, documented code. Speed and security checks before launch. SEO-friendly structure. Full ownership of code and data handed over to you.",
      },
    ],
    cta: "Discuss Your Project",
  },
  "graphics-designing": {
    title: "Graphics Designing",
    shortDesc: "Logos, brochures and social media creatives that match your brand.",
    seoTitle: "Graphic Design Services in Noida | MetaWebStudio",
    seoDesc:
      "Professional logo, brochure and social media design that makes your brand look credible and consistent. Fast delivery from our Noida design team.",
    h1: "Graphic Designing Services for Brands That Want to Stand Out",
    intro:
      "People judge your business in seconds, and what they see is your design. We create logos, brochures and social media graphics that look professional and stay consistent across every place your brand appears.",
    sections: [
      {
        heading: "Why consistency matters",
        body: "A matching logo, colours, fonts and layout style make a small business look established. We give you a simple guide so anyone on your team can follow it.",
      },
    ],
    cta: "Get a Design Quote",
  },
  "mobile-app-development": {
    title: "Mobile App Development",
    shortDesc: "Android and iOS apps from idea to Play Store and App Store.",
    seoTitle: "Mobile App Development Company in Noida | MetaWebStudio",
    seoDesc:
      "Custom Android and iOS app development from idea to launch. Clean UI, secure code and full Play Store and App Store publishing support.",
    h1: "Mobile App Development Services in Noida",
    intro:
      "Apps keep your customers one tap away. We design and develop mobile apps that are simple to use, reliable and built to grow with your business.",
    sections: [
      {
        heading: "Our approach",
        body: "We begin with the problem the app must solve, build a clickable prototype for your approval, then develop in short phases so you see progress every week.",
      },
    ],
    cta: "Discuss Your App Idea",
  },
  "digital-marketing": {
    title: "Digital Marketing",
    shortDesc: "SEO, AI search optimisation, Google Ads, Meta Ads and social media.",
    seoTitle: "Digital Marketing Agency in Noida | MetaWebStudio",
    seoDesc:
      "SEO, AI search optimisation, Google Ads, Meta Ads and social media marketing focused on leads and sales, not vanity metrics. Get a free growth plan.",
    h1: "Digital Marketing Services in Noida",
    intro:
      "Traffic is only useful if it turns into customers. We run SEO, paid ads and social media with one goal: more enquiries and sales at a cost that makes sense for your business.",
    sections: [
      {
        heading: "How we report",
        body: "Every month you get a plain-language report showing leads, cost per lead and what we will improve next. No confusing charts of numbers that do not matter.",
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
    { step: "01", title: "Audit & Tracking", desc: "Website, competitor and analytics review, with lead tracking set up first." },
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
  "website-designing": {
    title: "Website Designing",
    seoTitle: "Custom Website Design for Business | MetaWebStudio Noida",
    seoDesc:
      "Get a custom business website designed around your customers. Fast, mobile-friendly and SEO-ready. Free consultation and fixed quote from MetaWebStudio.",
    h1: "Custom Website Design for Your Business",
    intro:
      "Templates make every business look the same. We design each website around your brand, your customers and your goals, so visitors understand what you do in five seconds and know what to do next.",
    sections: [
      {
        heading: "What you get",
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
        heading: "Who it is for",
        body: "Service businesses, clinics, consultants, startups, local shops and anyone who needs a credible online presence.",
      },
      {
        heading: "Process",
        items: ["Brief and research", "Sitemap and wireframes", "Visual design", "Your feedback and revisions", "Development and launch"],
        ordered: true,
      },
      { heading: "Timeline", body: "2 to 4 weeks for a 5 to 8 page website." },
    ],
    benefits: [
      "A professional first impression that builds instant credibility",
      "More enquiries from the same amount of traffic",
      "Consistent branding across every page and device",
      "A design system that makes future pages quick to add",
    ],
    faqs: [
      {
        question: "Do I need to provide content?",
        answer: "You can share your own text and photos, or we can write the content for an additional fee.",
      },
      { question: "How many revisions are included?", answer: "Two rounds of design revisions are included." },
      {
        question: "How much does a business website cost?",
        answer:
          "A 5 to 8 page business website starts from around ₹25,000. The final price depends on pages, features and integrations, and you get a fixed written quote before we start.",
      },
    ],
    cta: "Request a Quote",
  },
  "ecommerce-website-designing": {
    title: "eCommerce Website Designing",
    seoTitle: "eCommerce Website Design Company in India | MetaWebStudio",
    seoDesc:
      "Online store designs built to sell. Easy product pages, simple checkout and mobile-first layouts for Shopify, WooCommerce and custom stores.",
    h1: "eCommerce Website Designing That Helps You Sell More",
    intro:
      "A good online store removes every reason to leave. We design product pages, category pages and checkout flows that feel simple on a phone and build trust at every step.",
    sections: [
      {
        heading: "What we design",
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
        body: "Even a small improvement in product page clarity or checkout steps can noticeably reduce abandoned carts. We design with that in mind and recommend what to test after launch.",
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
        question: "Can you design for Indian payment methods?",
        answer: "Yes: UPI, cards, net banking, wallets and cash on delivery.",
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
    seoTitle: "Website Redesign Services in Noida | MetaWebStudio",
    seoDesc:
      "Old website slow or outdated? Our redesign keeps your SEO, modernises your look and improves speed and conversions. Free website review included.",
    h1: "Website Redesigning for a Faster, Modern Website",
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
        answer: "Redesigns start from around ₹20,000. You get a fixed quote after our free website review.",
      },
    ],
    cta: "Get a Free Website Review",
  },
  "mobile-responsive-designing": {
    title: "Mobile Responsive Designing",
    seoTitle: "Mobile Responsive Web Design | MetaWebStudio Noida",
    seoDesc:
      "Make your website perfect on every phone, tablet and desktop. Mobile-first design that loads fast and ranks better on Google. Get a free check.",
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
    ],
    cta: "Check My Website on Mobile",
  },

  // ---------------------------------------------------------------- Website Development
  "wordpress-website-development": {
    title: "WordPress Website Development",
    seoTitle: "WordPress Development Company in Noida | MetaWebStudio",
    seoDesc:
      "Custom WordPress websites, themes and plugins built for speed, security and SEO. Easy to edit and ready to grow. Request a free quote today.",
    h1: "WordPress Website Development",
    intro:
      "WordPress powers a large share of the web because it is flexible and easy to manage. We build WordPress websites that are fast, secure and simple for your team to update, without the bloat that slows down typical themes.",
    sections: [
      {
        heading: "What we do",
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
        body: "We keep plugin count low, optimise images and caching, and structure every page for SEO so the site stays fast as it grows.",
      },
    ],
    benefits: [
      "Update your website without calling a developer",
      "A huge plugin ecosystem when you need new features",
      "Strong SEO foundations",
      "Lower long-term running cost",
    ],
    faqs: [
      { question: "Can you convert my Figma design to WordPress?", answer: "Yes, pixel-accurate and fully responsive." },
      { question: "Will I be able to edit the site?", answer: "Yes, and we provide a short training video." },
      {
        question: "Can you migrate my site to WordPress?",
        answer: "Yes. We move your content and set up redirects so you keep your search rankings.",
      },
    ],
    cta: "Get a WordPress Quote",
  },
  "php-website-development": {
    title: "PHP Website Development",
    seoTitle: "PHP Website Development Services in India | MetaWebStudio",
    seoDesc:
      "Custom PHP and Laravel website development for dynamic sites, portals and business tools. Secure, scalable and built to your exact requirements.",
    h1: "PHP Website Development",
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
    ],
    cta: "Share Your Requirements",
  },
  "ecommerce-website-development": {
    title: "eCommerce Website Development",
    seoTitle: "eCommerce Website Development in India | MetaWebStudio",
    seoDesc:
      "Build a secure online store with payments, inventory and shipping integrated. WooCommerce, Shopify and custom eCommerce development from Noida.",
    h1: "eCommerce Website Development",
    intro:
      "An online store is more than product pages. It needs reliable payments, accurate stock, smooth shipping and fast loading. We develop stores that handle all of this without constant manual work.",
    sections: [
      {
        heading: "Features we develop",
        items: [
          "Product catalogue with variants, filters and search",
          "Payment gateways: Razorpay, PayU, Stripe, PayPal, UPI and cash on delivery",
          "Shipping and courier integration",
          "Inventory and order management",
          "Coupons, discounts and abandoned cart emails",
          "GST invoices and tax settings",
        ],
      },
      { heading: "Platforms", body: "WooCommerce, Shopify and custom builds." },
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
        question: "How much does an eCommerce website cost?",
        answer: "Online stores start from around ₹60,000, including the catalogue, payment gateway and order management.",
      },
      {
        question: "How long does an eCommerce website take?",
        answer: "Usually 6 to 12 weeks, depending on the catalogue size, integrations and how quickly content is ready.",
      },
    ],
    cta: "Start My Online Store",
  },
  "crm-software-development": {
    title: "CRM Software Development",
    seoTitle: "Custom CRM Software Development | MetaWebStudio Noida",
    seoDesc:
      "Custom CRM software built around your sales process. Track leads, follow-ups, documents and reports in one dashboard. Talk to our team today.",
    h1: "Custom CRM Software Development",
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
    ],
    cta: "Book a CRM Discovery Call",
  },

  // ---------------------------------------------------------------- Graphics Designing
  "logo-designing": {
    title: "Logo Designing",
    seoTitle: "Professional Logo Design Services | MetaWebStudio Noida",
    seoDesc:
      "Get a memorable, original logo with 3 concepts, revision rounds and all file formats. Built for web, print and social media.",
    h1: "Professional Logo Designing",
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
    ],
    cta: "Start My Logo",
  },
  "pdf-brochure-design": {
    title: "PDF Brochure Design",
    seoTitle: "PDF Brochure & Company Profile Design | MetaWebStudio",
    seoDesc:
      "Professionally designed PDF brochures and company profiles that explain your offer clearly and help close sales. Print-ready and email-friendly.",
    h1: "PDF Brochure and Company Profile Design",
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
    ],
    cta: "Design My Brochure",
  },
  "social-media-post-design": {
    title: "Social Media Post Design",
    seoTitle: "Social Media Post Design Services | MetaWebStudio",
    seoDesc:
      "Eye-catching Instagram, Facebook and LinkedIn post designs, carousels and stories that match your brand. Monthly packages available.",
    h1: "Social Media Post Design",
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
        answer: "Captions and hashtags are part of our social media marketing service.",
      },
    ],
    cta: "Get a Monthly Design Plan",
  },

  // ---------------------------------------------------------------- Mobile App Development
  "android-app-development": {
    title: "Android App Development",
    seoTitle: "Android App Development Services | MetaWebStudio Noida",
    seoDesc:
      "Custom Android apps built with modern tools, tested on real devices and published on Google Play. Get a free app consultation and quote.",
    h1: "Android App Development",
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
    ],
    cta: "Get an Android App Quote",
  },
  "ios-app-development": {
    title: "iOS App Development",
    seoTitle: "iOS App Development Services | MetaWebStudio Noida",
    seoDesc:
      "Polished iPhone and iPad apps built to Apple guidelines and published on the App Store. Talk to our team about your iOS app idea today.",
    h1: "iOS App Development",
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
        body: "If your budget is tight, a cross-platform app can serve Android and iPhone from one codebase. We will advise on the best option for your goal.",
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
    ],
    cta: "Get an iOS App Quote",
  },

  // ---------------------------------------------------------------- Digital Marketing
  "search-engine-optimization": {
    title: "Search Engine Optimization (SEO)",
    seoTitle: "SEO Services in Noida | MetaWebStudio",
    seoDesc:
      "Rank higher on Google with technical SEO, content and local SEO from a Noida team. Monthly reporting on rankings, traffic and leads.",
    h1: "SEO Services That Bring Customers From Google",
    intro:
      "When people search for what you sell, your business should appear. SEO makes that happen through a better website, better content and stronger signals that Google can trust you.",
    sections: [
      {
        heading: "What is included",
        items: [
          { title: "SEO audit", desc: "Technical issues, speed, indexing and competitor gaps" },
          { title: "Keyword research", desc: "Terms your customers actually search, grouped by intent" },
          { title: "On-page SEO", desc: "Titles, descriptions, headings, internal links and schema markup" },
          { title: "Content", desc: "Service pages and blog posts that answer real customer questions" },
          { title: "Local SEO", desc: "Google Business Profile, citations and reviews" },
          { title: "Link building", desc: "Relevant, quality mentions and listings" },
          { title: "Reporting", desc: "Monthly rankings, traffic and leads" },
        ],
      },
      {
        heading: "Realistic timeline",
        body: "SEO is a long-term channel. Most sites see early movement in 3 months and stronger results in 6 to 9 months, depending on competition. We do not guarantee a number one rank because no one honestly can.",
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
        question: "Do you guarantee first-page rankings?",
        answer: "No honest agency can guarantee rankings. We guarantee best-practice work and transparent reporting on the results.",
      },
      {
        question: "How much do SEO services cost?",
        answer: "Monthly SEO starts from around ₹15,000, covering audit, on-page work, a content plan, link building and a monthly report.",
      },
    ],
    cta: "Get a Free SEO Audit",
  },
  "ai-seo-geo-optimization": {
    title: "AI SEO & GEO Optimization",
    seoTitle: "AI SEO & GEO Services for AI Search | MetaWebStudio",
    seoDesc:
      "Get your business recommended by ChatGPT, Google AI Overviews and Perplexity. Generative Engine Optimisation (GEO) services from MetaWebStudio.",
    h1: "AI SEO and Generative Engine Optimisation (GEO)",
    intro:
      "More people now ask AI tools instead of searching Google. If your business is not clearly described and trusted online, AI tools will not mention you. GEO is the work of making your brand easy for AI to find, understand and recommend.",
    sections: [
      {
        heading: "What we do",
        items: [
          "Rewrite key pages in clear question-and-answer format that AI can quote",
          "Add structured data (schema) for your business, services and FAQs",
          "Strengthen entity signals: consistent name, address, profiles and mentions across the web",
          "Build topical content that proves expertise",
          "Monitor how AI tools describe your brand and fix gaps",
        ],
      },
      {
        heading: "GEO and SEO together",
        body: "GEO builds on strong SEO. We usually combine both so you appear in traditional search results and in AI answers.",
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
        question: "What is GEO (Generative Engine Optimisation)?",
        answer:
          "GEO is the practice of making your brand easy for AI tools like ChatGPT, Gemini and Perplexity to understand, trust and recommend in their answers.",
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
    seoTitle: "Google Ads Management Company in Noida | MetaWebStudio",
    seoDesc:
      "Get qualified leads fast with expert Google Ads management. Search, Display and Shopping campaigns with clear tracking and monthly reports.",
    h1: "Google Ads (PPC) Management",
    intro:
      "Google Ads puts your business in front of people who are searching right now. Done well it brings quick leads. Done badly it burns budget. We focus on tracking, targeting and ongoing optimisation so every rupee is accountable.",
    sections: [
      {
        heading: "What we manage",
        items: [
          "Search campaigns for high-intent keywords",
          "Display and remarketing to win back visitors",
          "Shopping campaigns for online stores",
          "Call and form conversion tracking",
          "Negative keywords, bid and budget optimisation",
          "Landing page suggestions to improve conversion",
        ],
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
        question: "Who owns the Google Ads account?",
        answer: "You do. We work inside your account so all data and history stay with you.",
      },
      {
        question: "How much is the management fee?",
        answer: "Ads management starts from around ₹10,000 per month. Your ad spend is paid directly to Google.",
      },
    ],
    cta: "Get a Google Ads Plan",
  },
  "social-media-marketing": {
    title: "Social Media Marketing",
    seoTitle: "Social Media Marketing Services in Noida | MetaWebStudio",
    seoDesc:
      "Grow your brand on Instagram, Facebook and LinkedIn with a clear content plan, quality designs and community management. Monthly packages available.",
    h1: "Social Media Marketing",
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
        answer: "Organic management is separate from paid ads. See our Meta Ads Lead Generation service for paid campaigns.",
      },
    ],
    cta: "Get a Social Media Plan",
  },
  "meta-ads-lead-generation": {
    title: "Meta Ads Lead Generation",
    seoTitle: "Meta Ads Lead Generation Services | MetaWebStudio Noida",
    seoDesc:
      "Facebook and Instagram ad campaigns built to generate qualified leads at a controlled cost. Creatives, targeting and lead tracking handled for you.",
    h1: "Meta Ads (Facebook and Instagram) Lead Generation",
    intro:
      "Meta Ads let you reach the exact audience you want by location, interest and behaviour. We build lead campaigns with strong creatives, clear offers and lead forms or landing pages that capture real enquiries.",
    sections: [
      {
        heading: "What we do",
        items: [
          "Audience research and targeting",
          "Ad creative design and copy",
          "Lead form or landing page setup",
          "Pixel and conversion tracking",
          "A/B testing of creatives and offers",
          "Lead follow-up advice and monthly reporting",
        ],
      },
      { heading: "Best for", body: "Clinics, spas, real estate, education, coaching, local services and eCommerce brands." },
    ],
    benefits: [
      "A steady flow of new leads",
      "Lower cost per lead through continuous testing",
      "Leads delivered to your CRM, sheet or WhatsApp",
      "Clear reporting on spend, leads and cost per lead",
    ],
    faqs: [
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
