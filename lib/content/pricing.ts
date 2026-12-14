/**
 * Pricing plans: the site reads these, not the PricingPlan table, so a price change here goes live with the next deploy.
 * Each category is a tab on /pricing. A feature starting with "✗ " is shown as not included.
 */
type Plan = { tier: string; inr: string; usd: string; desc: string; features: string[]; popular?: boolean };

export const PRICING_PLANS: { category: string; plans: Plan[] }[] = [
  {
    category: "Websites",
    plans: [
      {
        tier: "Starter",
        inr: "₹8,000",
        usd: "On request",
        desc: "A simple 5-page website to get your business online.",
        features: ["5-page responsive website", "Contact form", "Basic SEO", "Google Analytics", "30 days support"],
      },
      {
        tier: "Business Website",
        inr: "₹18,000",
        usd: "On request",
        popular: true,
        desc: "A 6 to 8 page website for service businesses, clinics, consultants and startups.",
        features: ["Custom design", "Mobile responsive", "Basic on-page SEO", "Contact form, WhatsApp and click-to-call", "2 to 4 weeks delivery"],
      },
      {
        tier: "eCommerce Website",
        inr: "₹30,000",
        usd: "On request",
        desc: "An online store that is easy to manage and simple to buy from on a phone.",
        features: ["Product catalogue", "Payment gateway (UPI, cards, COD)", "Order management", "Shipping and GST settings", "6 to 12 weeks delivery"],
      },
      {
        tier: "Website Redesign",
        inr: "Custom quote",
        usd: "Custom quote",
        desc: "A modern look and faster pages for an outdated website, without losing rankings.",
        features: ["New design", "Speed improvement", "SEO retained with 301 redirects", "Free website review first"],
      },
    ],
  },
  {
    category: "Apps & Software",
    plans: [
      {
        tier: "Custom CRM / Web App",
        inr: "₹1,50,000",
        usd: "$2,200",
        popular: true,
        desc: "Software built around your exact sales or operations process.",
        features: ["Requirement study", "Custom modules", "Admin dashboard", "Role-based access", "Training and handover"],
      },
      {
        tier: "Mobile App (Android or iOS)",
        inr: "₹2,00,000",
        usd: "$3,000",
        desc: "A mobile app from idea to Play Store or App Store.",
        features: ["UI design", "Development", "Backend and admin panel", "Store publishing"],
      },
    ],
  },
  {
    category: "Branding",
    plans: [
      {
        tier: "Logo and Brand Kit",
        inr: "₹5,000",
        usd: "$80",
        popular: true,
        desc: "An original logo with the files and guide you need to use it everywhere.",
        features: ["3 logo concepts", "Final files (PNG, SVG, PDF)", "Colour and black-and-white versions", "Usage guide", "5 to 7 working days"],
      },
    ],
  },
  {
    category: "Digital Marketing",
    plans: [
      {
        tier: "SEO for Small Business",
        inr: "₹14,000/mo",
        usd: "$199.99/mo",
        desc: "Monthly SEO for a small business website, working on 10 keywords.",
        features: [
          "10 Keywords",
          "Website & Competitor Analysis",
          "Initial Ranking Report",
          "Keyword Research",
          "✗ Google Map Integration on website",
          "Meta Tags Creation",
          "✗ Google My Business Page Setup",
          "Image & Content Optimization",
          "Robots.txt & Sitemap Creation",
          "Google Analytics & Search Console Setup",
          "Local Classified",
          "✗ Q & A",
          "✗ Guest Blogging",
          "✗ Product related video Creation",
          "Blog/Article/PR Submission",
          "Blog Social Sharing",
          "Text-Based Infographic Creation",
          "Monthly Reporting",
          "Email/Chat/Phone Support",
        ],
      },
      {
        tier: "SEO for Mid-Size Business",
        inr: "₹24,000/mo",
        usd: "$359.99/mo",
        popular: true,
        desc: "Monthly SEO for a growing business, working on 20 keywords, with Google Maps and guest blogging.",
        features: [
          "20 Keywords",
          "Website & Competitor Analysis",
          "Initial Ranking Report",
          "Keyword Research",
          "Google Map Integration on website",
          "Meta Tags Creation",
          "Google My Business Page Setup",
          "Image & Content Optimization",
          "Robots.txt & Sitemap Creation",
          "Google Analytics & Search Console Setup",
          "Local Classified",
          "✗ Q & A",
          "Guest Blogging",
          "✗ Product related video Creation",
          "Blog/Article/PR Submission",
          "Blog Social Sharing",
          "Text-Based Infographic Creation",
          "Monthly Reporting",
          "Email/Chat/Phone Support",
        ],
      },
      {
        tier: "SEO for E-Commerce Business",
        inr: "₹32,000/mo",
        usd: "$499.99/mo",
        desc: "Monthly SEO for an online store, working on 30 keywords, with Q & A and product videos.",
        features: [
          "30 Keywords",
          "Website & Competitor Analysis",
          "Initial Ranking Report",
          "Keyword Research",
          "Google Map Integration on website",
          "Meta Tags Creation",
          "Google My Business Page Setup",
          "Image & Content Optimization",
          "Robots.txt & Sitemap Creation",
          "Google Analytics & Search Console Setup",
          "Local Classified",
          "Q & A",
          "Guest Blogging",
          "Product related video Creation",
          "Blog/Article/PR Submission",
          "Blog Social Sharing",
          "Text-Based Infographic Creation",
          "Monthly Reporting",
          "Email/Chat/Phone Support",
        ],
      },
    ],
  },
  {
    category: "Ads & Social",
    plans: [
      {
        tier: "Google or Meta Ads Management",
        inr: "₹10,000/mo",
        usd: "$180/mo",
        desc: "Lead campaigns on Google or Facebook and Instagram. Ad spend is paid separately.",
        features: ["Campaign setup", "Ad creatives", "Conversion tracking", "Weekly optimisation", "Monthly report"],
      },
      {
        tier: "Social Media Management",
        inr: "₹12,000/mo",
        usd: "$200/mo",
        desc: "A consistent, professional presence on the platforms your customers use.",
        features: ["Content calendar", "Post and story design", "Community replies", "Monthly report"],
      },
    ],
  },
];

/** Every plan in page order. */
export const PLANS = PRICING_PLANS.flatMap(({ category, plans }) => plans.map((p) => ({ category, ...p })));

/** Starting price (INR) of one plan, so copy elsewhere always matches /pricing. Throws at build time if the plan is renamed. */
export function planPrice(tier: string) {
  const plan = PLANS.find((p) => p.tier === tier);
  if (!plan) throw new Error(`Unknown pricing plan: ${tier}`);
  return plan.inr;
}
