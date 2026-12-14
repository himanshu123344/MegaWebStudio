import { planPrice } from "@/lib/content/pricing";

/** Home page SEO copy (RichText format: blank line = new paragraph, "- " = list, [label](/path) = link). */
export const HOME_PARTNER_COPY = `A good website should explain what you do, load quickly and make it easy to contact you. Every project starts with your business goals, then moves to page structure, design and development. You get one point of contact from the first call to launch.

- **Website designing:** Clean, responsive designs for new websites, online stores and redesigns that look right on mobile, tablet and desktop. [Website designing services](/services/website-designing)
- **Website development:** Custom, PHP and WordPress websites, plus CRM software for businesses that need to manage leads and customers. [Website development services](/services/website-development) and [WordPress development](/services/website-development/wordpress-website-development)
- **eCommerce website development:** Online stores with product pages, cart and checkout, planned around how your customers buy. [eCommerce website development](/services/website-development/ecommerce-website-development)
- **SEO services:** On-page SEO, technical fixes and content planning, including AI SEO and GEO, to help the right people find you. [SEO services](/services/digital-marketing/search-engine-optimization)
- **Digital marketing services:** Google Ads, Meta Ads lead generation and social media marketing to bring enquiries while your SEO grows. [Digital marketing services](/services/digital-marketing)
- **Mobile app development:** Android and iOS apps for businesses that need more than a website. [Mobile app development](/services/mobile-app-development)
- **Graphic designing:** Logos, PDF brochures and social media posts that match your website. [Graphic design services](/services/graphics-designing)`;

/** Answers support **bold** and [links](/path); the FAQ schema gets plain text. */
export const HOME_FAQS = [
  {
    q: "How much does a website cost in India?",
    a: `A 5-page Starter website starts from ${planPrice("Starter")}, business websites from ${planPrice("Business Website")} and online stores from ${planPrice("eCommerce Website")}. Your quote depends on the number of pages and features. See the full [website design price list](/pricing).`,
  },
  {
    q: "Are you a website development company in India?",
    a: "Yes. Meta Web Studio is a small, independent team serving Noida, Delhi NCR and all India. We handle both design and development, and you deal directly with the people doing the work.",
  },
  {
    q: "What is the difference between web design and web development?",
    a: "Web design covers how your website looks and how visitors move through it. Web development is the code and features that make it work.",
  },
  {
    q: "Looking for a WordPress development company?",
    a: "[WordPress websites](/services/website-development/wordpress-website-development) are one of our main services, suited to businesses that want to edit their own content.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. Redesign starts with a review of your current pages, so useful content and existing search rankings are not lost carelessly.",
  },
  {
    q: "Will my website rank first on Google?",
    a: "No one can honestly guarantee that. A clear structure, useful content and ongoing SEO improve your chances over time.",
  },
  {
    q: "How long does it take to build a website?",
    a: "A typical business website takes about 2 to 4 weeks. Online stores, custom portals and apps take longer. We confirm the timeline in writing before we start.",
  },
  {
    q: "Can I update the website myself?",
    a: "Yes. We set up your site so you can edit text, images and blog posts without code, and we walk you through it at handover.",
  },
  {
    q: "Do you offer maintenance after launch?",
    a: "Yes. We offer post-launch support and maintenance for updates, backups, security checks and small changes.",
  },
];

/** Shown on the pricing page and used by the chat assistant. */
export const PRICING_FAQS = [
  {
    q: "Do you offer low price website design in India?",
    a: `Yes. The Starter plan is a 5-page responsive website from ${planPrice("Starter")}, with a contact form, basic SEO, Google Analytics and 30 days of support. If you need a custom design, the Business Website plan starts from ${planPrice("Business Website")}.`,
  },
  {
    q: "Are domain and hosting included in the website price?",
    a: "No. Prices exclude third-party costs such as domain, hosting and paid plugins. We list these in your quote, so you know the full cost before work starts.",
  },
  { q: "Do you take advance payment?", a: "Yes, usually 40 to 50 percent upfront, with the balance split across agreed milestones." },
  { q: "Can I pay in USD?", a: "Yes. Clients outside India can pay in USD by bank transfer or PayPal." },
  {
    q: "Is there a refund?",
    a: "Work already completed is not refundable, but we agree on clear milestones so you only pay as the project moves forward.",
  },
];
