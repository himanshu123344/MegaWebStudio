import { OWNER } from "@/lib/owner";
import { PRICING_PLANS, planPrice } from "@/lib/content/pricing";
import { PRICING_FAQS } from "@/app/components/home-data";
import { area, cta, faqList, group, image, list, rich, splitTitle, strings, text, toggle } from "../fields";
import { getContent } from "../store";
import type { Field } from "../types";

const hero = (help = "The dark banner at the top of the page.") =>
  group("hero", "Top of the page", [text("kicker", "Small label"), text("title", "Main heading"), area("intro", "Intro text")], help);

// ---------------------------------------------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------------------------------------------

export const ABOUT_DEFAULTS = {
  founder: {
    initial: "H",
    photo: "",
    pills: ["Design", "Development", "SEO", "Support"],
    eyebrow: "Founder & Developer",
    name: "Himanshu Verma",
    paragraphs: [
      "I'm the developer behind Meta Web Studio. I have 6+ years of experience and have delivered 40+ client websites for businesses in the US, UK and Europe, using WordPress, WooCommerce and Next.js.",
      "You deal directly with our team, from the first call to launch. We agree the price upfront, keep you updated, and stay available after go-live.",
    ],
  },
  help: {
    kicker: "How We Help",
    titleStart: "Clear Help at",
    titleHighlight: "Every Step",
    intro: "From the first plan to support after your website is live.",
    steps: [
      { title: "Planning", desc: "Understanding your business and deciding the pages." },
      { title: "Design", desc: "Clean, mobile-friendly layouts that match your brand." },
      { title: "Build", desc: "WordPress, WooCommerce or Next.js, set up to load fast." },
      { title: "Support", desc: "SEO basics, fixes and help after launch." },
    ],
  },
  team: {
    kicker: "Our People",
    titleStart: "Meet Our",
    titleHighlight: "Experts",
    intro: "The people behind your website, from the first plan to support after launch.",
    members: [
      { name: "Jyoti", role: "HR Manager", desc: "Looks after our people and keeps the team working well together.", photo: "" },
      { name: "Kamini", role: "Management & Support", desc: "Keeps projects organised and helps clients when they need support.", photo: "" },
      { name: "Akriti", role: "Web Developer", desc: "Builds websites that look right and work well on every screen.", photo: "" },
      { name: "Prince", role: "PHP Developer", desc: "Develops the PHP side of websites, from forms to custom features.", photo: "" },
      { name: "Mansi", role: "SEO Executive", desc: "Works on SEO so the right people can find your website on Google.", photo: "" },
    ],
  },
  skills: { title: "Skills we work with", items: [...OWNER.skills] },
  values: {
    beliefsTitle: "What we stand for",
    beliefs: [
      "Your website should earn its keep, not just look nice.",
      "Fast pages, plain language and visible proof turn visitors into buyers.",
      "Straight answers about time and cost beat big promises every time.",
    ],
    workingTitle: "Working with us",
    workingText:
      "You deal with us directly on WhatsApp, phone and email. Scope and price are fixed in writing before we start, and at handover you get full ownership of your website, domain and data.",
    whoTitle: "Who we work with",
    whoText:
      "Small and growing businesses that want a website which brings in customers, such as [aesthetic and dental clinics](/industries/clinic-website-design) and [real estate businesses](/industries/real-estate-website-design), and owners who prefer a small, reliable team over a large agency.",
    remoteTitle: "Clients across India",
    remoteText: "We work remotely by phone, WhatsApp and video call, so it does not matter which city you are in.",
  },
  services: { kicker: "Services", title: "What We Can Build for You" },
  cta: {
    title: "Wondering if we are a good match?",
    desc: "Grab a free 20-minute call. We will hear your goals, share what we would do and give you an honest idea of the cost.",
    button: "Schedule a Call",
  },
};

export const ABOUT_FIELDS: Field[] = [
  group("founder", "Founder", [
    image("photo", "Photo (optional)", "A square photo. Without one, a coloured circle with the letter below is shown."),
    text("initial", "Letter in the circle"),
    strings("pills", "Tags under the photo", "Tag"),
    text("eyebrow", "Small label above the name"),
    text("name", "Name", "The main heading of the About page."),
    strings("paragraphs", "Paragraphs", "Paragraph"),
  ]),
  group("help", "How we help", [
    text("kicker", "Small label"),
    ...splitTitle(),
    area("intro", "Text under the heading", undefined, 2),
    list("steps", "Steps", "Step", "title", [text("title", "Step"), area("desc", "Text", undefined, 2)]),
  ]),
  group("team", "Team", [
    text("kicker", "Small label"),
    ...splitTitle(),
    area("intro", "Text under the heading", undefined, 2),
    list("members", "Team members", "Person", "name", [
      text("name", "Name"),
      text("role", "Job title"),
      area("desc", "Short text", undefined, 2),
      image("photo", "Photo (optional)", "A square photo. Without one, the first letter of the name is shown."),
    ], "Add only real people who work with you."),
  ]),
  group("skills", "Skills", [text("title", "Heading"), strings("items", "Skills", "Skill")]),
  group("values", "Values and way of working", [
    text("beliefsTitle", "First box heading"),
    strings("beliefs", "First box points", "Point"),
    text("workingTitle", "Second box heading"),
    area("workingText", "Second box text"),
    text("whoTitle", "Third box heading"),
    area("whoText", "Third box text", "[link text](/page) makes a link."),
    text("remoteTitle", "Wide box heading"),
    area("remoteText", "Wide box text", undefined, 2),
  ]),
  group("services", "Services section", [text("kicker", "Small label"), text("title", "Heading")], "The service cards come from your services automatically."),
  cta(),
];

export const getAboutContent = () => getContent("about", ABOUT_DEFAULTS);

// ---------------------------------------------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------------------------------------------

export const CONTACT_DEFAULTS = {
  hero: {
    kicker: "Get in Touch",
    title: "Contact Meta Web Studio",
    intro: "Share a little about your project. Within 24 hours we come back with questions, ideas and a clear price. No pressure and no jargon.",
  },
  whatsappText: "Chat with us directly",
  hoursLabel: "Working Hours",
  hours: "Monday to Saturday, 10:00 AM to 7:00 PM IST",
  nextTitle: "What happens next",
  nextSteps: ["We read your message carefully.", "We call or message to understand your goal.", "You get a fixed price and timeline in writing."],
};

export const CONTACT_FIELDS: Field[] = [
  hero(),
  text("whatsappText", "WhatsApp box text", "Phone, email and WhatsApp number come from Settings."),
  text("hoursLabel", "Working hours label"),
  text("hours", "Working hours"),
  text("nextTitle", "Steps box heading"),
  strings("nextSteps", "Steps", "Step"),
];

export const getContactContent = () => getContent("contact", CONTACT_DEFAULTS);

// ---------------------------------------------------------------------------------------------------------------
// Pricing
// ---------------------------------------------------------------------------------------------------------------

export const PRICING_DEFAULTS = {
  hero: {
    kicker: "Pricing",
    title: "Website Design Price in India, Clear and Upfront",
    intro: `Our website design price in India starts from ${planPrice("Starter")} for a 5-page site, ${planPrice("Business Website")} for a business website and ${planPrice("eCommerce Website")} for an online store. You will also find prices for apps, branding, SEO and ads. These are starting prices, and you always get a fixed written quote before work begins.`,
  },
  groups: PRICING_PLANS.map(({ category, plans }) => ({
    category,
    plans: plans.map((p) => ({ tier: p.tier, inr: p.inr, usd: p.usd, desc: p.desc, features: p.features, popular: Boolean(p.popular) })),
  })),
  note: "Prices exclude third-party costs such as domain, hosting, paid plugins and ad spend.",
  guides:
    "Planning your budget? Read our guides to [website development cost in India](/blog/website-development-cost-india) and [eCommerce website development cost in India](/blog/ecommerce-website-development-cost-india). To see what each service covers, visit [website designing](/services/website-designing), [WordPress development](/services/website-development/wordpress-website-development) and [SEO services](/services/digital-marketing/search-engine-optimization).",
  faqTitle: "Questions About Pricing",
  faqs: PRICING_FAQS.map((f) => ({ q: f.q, a: f.a })),
  cta: { title: "Want an exact price?", desc: "Tell us what you need and get a written quote and timeline within 24 hours.", button: "Get My Custom Quote" },
};

export const PRICING_FIELDS: Field[] = [
  hero(),
  list(
    "groups",
    "Plans",
    "Tab",
    "category",
    [
      text("category", "Tab name", "Each tab on the pricing page, e.g. Websites."),
      list("plans", "Plans in this tab", "Plan", "tier", [
        text("tier", "Plan name"),
        text("inr", "Price in India", "e.g. ₹18,000 or ₹12,000/mo. End with /mo for a monthly plan. Words such as \"Custom quote\" show without a price."),
        text("usd", "Price outside India", "e.g. $250 or On request."),
        area("desc", "Short description", undefined, 2),
        strings("features", "What is included", "Feature", "Start a line with \"✗ \" to show it as not included."),
        toggle("popular", "Mark as most popular"),
      ]),
    ],
    "Prices are shown only on this page. The festival offer discount (Settings) is applied to them automatically."
  ),
  area("note", "Note under the plans", undefined, 2),
  rich("guides", "Links under the plans", undefined, 4),
  text("faqTitle", "Questions heading"),
  faqList("faqs", "q", "a"),
  cta(),
];

export const getPricingContent = () => getContent("pricing", PRICING_DEFAULTS);

// ---------------------------------------------------------------------------------------------------------------
// List pages: services, blog, portfolio
// ---------------------------------------------------------------------------------------------------------------

export const SERVICES_PAGE_DEFAULTS = {
  hero: {
    kicker: "What We Offer",
    title: "Web Design, Development and Digital Marketing Services",
    intro:
      "A new website, a mobile app or a steady flow of leads from Google: we handle every stage. Choose a single service or bundle a few into one plan, all run by our team.",
  },
  cta: {
    title: "Can't decide where to begin?",
    desc: "Describe your goal in a couple of lines and we will suggest the simplest way to get there.",
    button: "Ask Us",
  },
};
export const SERVICES_PAGE_FIELDS: Field[] = [hero(), cta()];
export const getServicesPageContent = () => getContent("services-page", SERVICES_PAGE_DEFAULTS);

export const BLOG_PAGE_DEFAULTS = {
  hero: {
    kicker: "The Blog",
    title: "Ideas and Guides to Grow Online",
    intro:
      "Short, useful articles on web design, SEO and digital marketing, written for small and growing businesses. Only what actually works.",
  },
};
export const BLOG_PAGE_FIELDS: Field[] = [hero("The dark banner at the top of the blog page. Articles are edited in the Blog tab.")];
export const getBlogPageContent = () => getContent("blog-page", BLOG_PAGE_DEFAULTS);

export const PORTFOLIO_PAGE_DEFAULTS = {
  hero: {
    kicker: "Recent Projects",
    title: "Our Work",
    intro: "Live websites we have worked on, followed by concept projects that show our approach for different kinds of businesses.",
  },
  cta: {
    title: "Have something similar in mind?",
    desc: "Send us a short note about your goals. Within 24 hours you get a practical plan and a fixed price.",
    button: "Plan My Project",
  },
};
export const PORTFOLIO_PAGE_FIELDS: Field[] = [hero("The dark banner at the top of the portfolio page. Projects are edited in the Portfolio tab."), cta()];
export const getPortfolioPageContent = () => getContent("portfolio-page", PORTFOLIO_PAGE_DEFAULTS);

// ---------------------------------------------------------------------------------------------------------------
// Legal pages. {siteName} and {email} are replaced with the values from Settings.
// ---------------------------------------------------------------------------------------------------------------

export type LegalContent = { title: string; updated: string; intro: string; sections: { heading: string; anchor: string; paragraphs: string[] }[] };

const s = (heading: string, paragraphs: string[], anchor = "") => ({ heading, anchor, paragraphs });

export const PRIVACY_DEFAULTS: LegalContent = {
  title: "Privacy Policy",
  updated: "13 December 2026",
  intro: "This policy explains what personal information {siteName} collects, how we use it and the choices you have.",
  sections: [
    s("Who we are", ["{siteName}, an independent web studio. Contact: {email}."]),
    s("Information we collect", [
      "Details you give us through forms, email, phone or WhatsApp, such as name, email, phone number, company and project details.",
      "We also collect basic usage data such as pages visited, device type and approximate location through analytics tools and cookies.",
    ]),
    s("How we use it", [
      "To reply to your enquiries, provide quotes and services, improve our website, send updates you have asked for and meet legal obligations.",
    ]),
    s("Sharing", [
      "We do not sell your personal data. We may share it with trusted service providers such as hosting, email and analytics tools, only as needed to run our business, or when required by law.",
    ]),
    s(
      "Cookies and tracking",
      [
        'When you first visit, a banner asks for your choice. Nothing that tracks you is loaded until you choose, and choosing "Reject All" keeps it that way.',
        "Strictly necessary (always on): a small record of your cookie choice (stored in your browser's local storage and in a first-party cookie called mws_consent for up to 6 months), the Cloudflare Turnstile security check on the contact form, which protects it from spam bots, and a login cookie used only in the private admin area.",
        "Analytics (only with your consent): Google Analytics, loaded through Google Tag Manager, to understand which pages are visited and how the site can be improved. Google may set cookies such as _ga for this.",
        "Marketing (only with your consent): ad measurement tags such as Meta Pixel or Google Ads, used to see whether ads bring visitors to the site. These may set cookies such as _fbp or _gcl_au.",
        'You can change or withdraw your choice at any time using "Cookie Settings" in the footer of every page. You can also delete cookies in your browser settings.',
      ],
      "cookies"
    ),
    s(
      "Push notifications",
      [
        'If you allow marketing cookies, a small box may ask whether you want updates from us. Your browser\'s own permission popup appears only if you click "Yes". If you close the box, it stays away for 30 days; we remember this in your browser\'s local storage.',
        "We send notifications through OneSignal. Nothing from OneSignal loads until you say yes and allow notifications in your browser. After that, OneSignal receives a subscription ID for your browser, its type and language, your time zone, your IP address and how you use the notifications.",
        'To stop them, block notifications for this site in your browser settings, or turn off Marketing under "Cookie Settings" in the footer. This ends the subscription in that browser. To have the record deleted from OneSignal as well, email us at {email}.',
      ],
      "push"
    ),
    s("Data security", ["We use reasonable technical and organisational measures to protect your information, but no online system is completely secure."]),
    s("Your rights", ["You can ask us to access, correct or delete your personal data by emailing {email}."]),
    s("Changes", ["We may update this policy and will change the date above when we do."]),
  ],
};

export const TERMS_DEFAULTS: LegalContent = {
  title: "Terms of Service",
  updated: "December 2026",
  intro: "These terms apply when you use the {siteName} website or hire us for our services.",
  sections: [
    s("Services", [
      "We provide web design, development, graphic design, app development and digital marketing services as described in each written quote or agreement.",
    ]),
    s("Quotes and payment", [
      "Work begins after you approve a written quote and pay the agreed advance. Remaining payments follow the milestones in the quote. Prices exclude third-party costs unless stated.",
    ]),
    s("Client responsibilities", ["You agree to provide content, images and feedback on time and to own or have permission to use the material you supply."]),
    s("Timelines", ["Delivery dates depend on timely feedback and content. Delays from the client side may extend the schedule."]),
    s("Ownership", [
      "After full payment, you own the final website design and content created for you. We keep ownership of our tools, frameworks and general know-how, and may show the finished work in our portfolio unless you ask us not to.",
    ]),
    s("Third-party services", ["Hosting, plugins, domains and ad platforms are provided by third parties and are subject to their own terms."]),
    s("No guarantee of rankings or sales", ["We follow best practice but cannot guarantee specific search rankings, traffic or revenue."]),
    s("Limitation of liability", ["To the extent permitted by law, our liability is limited to the amount you paid for the service in question."]),
    s("Governing law", ["These terms are governed by the laws of India, and Indian courts have jurisdiction."]),
    s("Contact", ["{email}"]),
  ],
};

export const LEGAL_FIELDS: Field[] = [
  text("title", "Page title"),
  text("updated", "Last updated", "Change this date whenever you change the text."),
  area("intro", "Intro text", "{siteName} and {email} are replaced with your business name and email from Settings."),
  list("sections", "Sections", "Section", "heading", [
    text("heading", "Heading"),
    strings("paragraphs", "Paragraphs", "Paragraph"),
    text("anchor", "Link name (optional)", "Only for sections other pages link to, e.g. cookies. Leave as it is."),
  ]),
];

export const getPrivacyContent = () => getContent("privacy", PRIVACY_DEFAULTS);
export const getTermsContent = () => getContent("terms", TERMS_DEFAULTS);
