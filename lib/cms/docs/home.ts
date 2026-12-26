import { HOME_FAQS, HOME_PARTNER_COPY } from "@/app/components/home-data";
import { area, faqList, group, list, rich, splitTitle, strings, text } from "../fields";
import { getContent } from "../store";

export const HOME_DEFAULTS = {
  hero: {
    badge: "Websites · Apps · SEO · Paid Ads",
    titleStart: "Website Development Company in India for",
    titleHighlight: "Growing Businesses",
    intro:
      "Meta Web Studio is a website development company in India. We design and build fast, mobile-friendly websites, and you speak directly to the people who work on yours.",
    primaryLabel: "Get Free SEO Audit",
    primaryLink: "/contact?service=Free%20SEO%20Audit",
    secondaryLabel: "See Our Work",
    secondaryLink: "/portfolio",
    ticks: ["Price agreed upfront", "Mobile-first, quick pages", "Help after go-live"],
  },
  services: { kicker: "Services", title: "Website design and development services", linkLabel: "Explore Every Service" },
  about: { title: "A website designing company in India, without the layers", body: HOME_PARTNER_COPY },
  projects: { kicker: "Selected Projects", title: "Recent Projects", linkLabel: "Browse All Work" },
  report: {
    kicker: "Sample SEO Report",
    title: "What your monthly SEO report looks like",
    intro:
      "Our SEO plans include Search Console setup, a ranking report and monthly reporting. This is a sample of that report with example numbers, so you know what you will see each month.",
  },
  audit: {
    kicker: "Free SEO Audit",
    title: "Get a free SEO audit and consultation",
    intro:
      "Share your website and what you want to achieve. We will review it and reply within 24 hours with what is holding it back and what we would fix first.",
    points: ["A review of your website and its Google visibility", "Clear next steps, in plain language", "A written quote only if you want one"],
    whatsappLabel: "Chat on WhatsApp",
  },
  process: {
    kicker: "Process",
    titleStart: "How your website",
    titleHighlight: "gets built",
    intro: "A clear routine, so you always know what is happening now, what comes next and what it costs.",
    steps: [
      { title: "Discuss", desc: "Share your business, goals and examples of websites you like.", gets: "A free consultation call" },
      { title: "Plan and quote", desc: "Pages, features and price are agreed before work begins.", gets: "A written scope, price and timeline" },
      { title: "Design and develop", desc: "You review the design, then it is built and tested on different screen sizes.", gets: "A design to approve before the build" },
      { title: "Launch", desc: "The website goes live and the contact forms are checked.", gets: "A live, tested website with help after go-live" },
    ],
    footnote: "Every stage ends with a written update and your approval, so nothing moves forward on guesswork.",
  },
  why: {
    kicker: "Why Us",
    title: "Why choose Meta Web Studio",
    items: [
      {
        title: "Direct communication with the people building your website",
        desc: "You speak with our team from kickoff to launch. Your project is never passed on to another agency.",
      },
      { title: "Mobile-responsive design as standard", desc: "Every layout is built mobile-first, planned for search, and tested before launch." },
      {
        title: "SEO-friendly page structure from the start",
        desc: "Lean code, quick pages, tidy headings and structured data come with every build. They are never sold as extras.",
      },
      { title: "A quote based on your actual requirements", desc: "Scope, price and timeline are agreed in writing before any work begins." },
    ],
  },
  industries: {
    kicker: "Industries",
    titleStart: "Websites for",
    titleHighlight: "your type of business",
    intro:
      "Every industry has different customers and questions. Websites can be planned for clinics and healthcare, real estate, education, eCommerce and fashion, fintech, logistics, spas and salons, and professionals such as CAs, lawyers and consultants.",
    button: "Talk About Your Industry",
    items: [
      { name: "Healthcare & Clinics", link: "/industries/clinic-website-design", desc: "Online appointments, doctor pages and near-me search visibility." },
      { name: "Real Estate", link: "/industries/real-estate-website-design", desc: "Project microsites, enquiry capture and site-visit campaigns." },
      { name: "Education", link: "", desc: "Course listings, admission forms and student login areas." },
      { name: "eCommerce & Fashion", link: "", desc: "Shops with UPI checkout and product catalogue ads." },
      { name: "Fintech", link: "", desc: "Clear dashboards, smooth sign-ups and design that earns trust." },
      { name: "Logistics", link: "", desc: "Rate request forms, shipment tracking and B2B enquiries." },
      { name: "Spas & Salons", link: "", desc: "Treatment menus, slot booking and Instagram reach." },
      { name: "Professional Services", link: "", desc: "Polished sites for CAs, lawyers and consultants." },
    ],
  },
  blog: { kicker: "From the Blog", title: "Practical Reads for Business Owners", linkLabel: "See Every Article" },
  faq: {
    kicker: "Questions",
    title: "Frequently Asked Questions",
    intro: "Quick answers about pricing, timelines, SEO, updates and support.",
    items: HOME_FAQS.map((f) => ({ q: f.q, a: f.a })),
  },
};

export type HomeContent = typeof HOME_DEFAULTS;

const sectionHead = (linkHelp?: string) => [
  text("kicker", "Small label", "The small label above the heading."),
  text("title", "Heading"),
  ...(linkHelp ? [text("linkLabel", "Link text", linkHelp)] : []),
];

export const HOME_FIELDS = [
  group("hero", "Top of the page (hero)", [
    text("badge", "Small label", "The pill with the green dot above the main heading."),
    ...splitTitle(),
    area("intro", "Intro text", "The paragraph under the main heading."),
    text("primaryLabel", "Main button text"),
    text("primaryLink", "Main button link", "A page on the site, e.g. /contact."),
    text("secondaryLabel", "Second button text"),
    text("secondaryLink", "Second button link", "A page on the site, e.g. /pricing."),
    strings("ticks", "Ticks under the buttons", "Tick", "Short promises shown with green ticks."),
  ], "The first thing visitors see. The sample dashboard under the buttons is built in."),
  group("services", "Services section", sectionHead("The link to the services page, next to the heading."), "The service cards come from your services automatically."),
  group("about", "About text", [text("title", "Heading"), rich("body", "Text")], "The box under the services, about how you work."),
  group("projects", "Projects section", sectionHead("The link to the portfolio, next to the heading."), "The projects shown are the ones marked featured in the Portfolio tab, plus the live websites from the portfolio page."),
  group("report", "Sample SEO report", [text("kicker", "Small label"), text("title", "Heading"), area("intro", "Intro text")], "The tabs with the sample charts are built in and always marked as sample data."),
  group("audit", "Free audit form (bottom of the page)", [
    text("kicker", "Small label"),
    text("title", "Heading"),
    area("intro", "Intro text"),
    strings("points", "Ticks", "Tick"),
    text("whatsappLabel", "WhatsApp button text"),
  ]),
  group("process", "How we work", [
    text("kicker", "Small label"),
    ...splitTitle(),
    area("intro", "Intro text"),
    list("steps", "Steps", "Step", "title", [text("title", "Step name"), area("desc", "Step text", undefined, 2), text("gets", "What the client gets", "A short sub-heading (H4) under the step text. Leave empty to hide it.")], "Shown as Step 01, Step 02 and so on.", true),
    area("footnote", "Text under the steps", undefined, 2),
  ]),
  group("why", "Why choose us", [
    text("kicker", "Small label"),
    text("title", "Heading"),
    list("items", "Reasons", "Reason", "title", [text("title", "Reason"), area("desc", "Explanation", undefined, 2)]),
  ]),
  group("industries", "Industries", [
    text("kicker", "Small label"),
    ...splitTitle(),
    area("intro", "Intro text"),
    text("button", "Button text"),
    list("items", "Industries", "Industry", "name", [
      text("name", "Industry"),
      area("desc", "Short text", undefined, 2),
      text("link", "Link (optional)", "A page about this industry, e.g. /industries/clinic-website-design. Leave empty for no link."),
    ]),
  ]),
  group("blog", "Blog section", sectionHead("The link to the blog, next to the heading."), "The three newest published articles are shown automatically."),
  group("faq", "Questions and answers", [
    text("kicker", "Small label"),
    text("title", "Heading"),
    area("intro", "Text under the heading", undefined, 2),
    faqList("items", "q", "a"),
  ]),
];

export const getHomeContent = () => getContent("home", HOME_DEFAULTS);
