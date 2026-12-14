/**
 * Blog content kept in code. It goes live with a deploy and needs no database change.
 *
 * BLOG_POSTS are complete articles that exist only here, so they are not listed in /admin.
 * BLOG_SEO replaces fields of an article stored in the database, matched by slug. Text set here cannot be changed
 * from /admin: remove the entry first.
 *
 * Bodies use the RichText format. Prices always come from the /pricing list through planPrice().
 * A section headed "Frequently asked questions" with "### Question" blocks also becomes FAQ structured data.
 */
import type { BlogSection } from "../blog";
import { planPrice } from "./pricing";

type CodePost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  coverAlt: string;
  seoTitle: string;
  seoDesc: string;
  /** ISO dates. Change `updatedAt` whenever the text changes. */
  createdAt: string;
  updatedAt: string;
  sections: BlogSection[];
};

const STARTER = planPrice("Starter");
const BUSINESS = planPrice("Business Website");
const STORE = planPrice("eCommerce Website");
const CUSTOM = planPrice("Custom CRM / Web App");
const SEO = planPrice("SEO for Small Business");

export const BLOG_POSTS: CodePost[] = [
  {
    slug: "website-development-cost-india",
    title: "Website Development Cost in India: What Decides the Price",
    excerpt: `Website development cost in India depends on the number of pages, the design and the features you need. At Meta Web Studio, a 5-page website starts from ${STARTER}, a business website from ${BUSINESS} and an online store from ${STORE}.`,
    category: "Website Development",
    coverImage: "/images/blog/website-development-cost-india.jpg",
    coverAlt: "Website development cost in India guide: pages, design, features and content decide the price",
    seoTitle: "Website Development Cost in India: Full Price Guide",
    seoDesc: `Website development cost in India explained: what changes the price, WordPress costs, extra charges and our starting prices from ${STARTER}.`,
    createdAt: "2026-12-14T06:00:00.000Z",
    updatedAt: "2026-12-14T06:00:00.000Z",
    sections: [
      {
        heading: "",
        body: `Ask three companies for a website price and you may get three very different answers. That does not always mean someone is overcharging. Often, each one is pricing a different website.

This guide explains what you are paying for, using our own starting prices as examples. We have not included "market average" figures, because they say little about the website you need.`,
      },
      {
        heading: "How much does a website cost at Meta Web Studio?",
        body: `These are the starting prices from our [pricing page](/pricing).

| Type of website | Starting price | What it includes |
|---|---|---|
| Starter website | ${STARTER} | 5 responsive pages, contact form, basic SEO, Google Analytics, 30 days of support |
| Business website | ${BUSINESS} | 6 to 8 pages, custom design, basic on-page SEO, contact form, WhatsApp and click-to-call |
| eCommerce website | ${STORE} | Product catalogue, payment gateway, order management, shipping and GST settings |
| Custom CRM or web app | ${CUSTOM} | Custom modules, admin dashboard, role-based access, training |
| Website redesign | Custom quote | New design, speed improvement, 301 redirects to protect your SEO |

A starting price covers the scope in the table. If you need more than that, the quote goes up, and you see the final figure in writing before any work begins.`,
      },
      {
        heading: "What changes the cost of a website",
        body: `- **Number of pages:** Every page has to be planned, designed, filled and tested. Ten services on ten pages take more work than ten services on one page.
- **Design:** A simple layout in your brand colours takes less time than a custom design made for your business.
- **Features:** A contact form is simple. Online booking, payments, customer logins or a second language all add development and testing.
- **Connections with other tools:** Linking the website to a CRM, payment gateway or booking system depends on how that tool works.
- **Content:** If your text and photos are ready, work moves faster. Content writing is charged separately.
- **Moving an old website:** Old pages, images and web addresses need care, so that you do not lose useful content or Google rankings.

Of these, features usually make the biggest difference. Before you add one, ask whether your customers will use it in the first few months. If not, it can wait.`,
      },
      {
        heading: "WordPress website development cost in India",
        body: `WordPress itself is free to use. What you pay for is the design, setup and testing that turn it into your website.

Our WordPress websites follow the same starting prices: ${STARTER} for a 5-page website, ${BUSINESS} for a business website and ${STORE} for an online store built with WooCommerce.

Three things can raise the price of a WordPress website:

- **Paid plugins or themes,** which are billed by the companies that make them, often every year.
- **Custom plugins,** when no ready-made plugin does what you need.
- **Migration,** when an existing website has to be moved to WordPress.

WordPress suits most businesses that want to edit their own pages. See what our [WordPress development service](/services/website-development/wordpress-website-development) includes, or read [WordPress vs Next.js](/blog/wordpress-vs-nextjs-for-business) if you are still choosing.`,
      },
      {
        heading: "Costs that are not part of the development price",
        body: `Some costs come from other companies or start after launch. Ask about them early, so that they do not surprise you later.

- **Domain name:** your web address, renewed regularly.
- **Hosting:** the server that keeps your website online.
- **Paid plugins and tools:** only if your website needs them.
- **Payment gateway charges:** for online stores, charged by the gateway.
- **Maintenance:** updates, backups and small changes after the support period.
- **Marketing:** basic SEO is part of our website plans. Monthly [SEO services](/services/digital-marketing/search-engine-optimization) are separate and start from ${SEO}.`,
      },
      {
        heading: "Planning an online store?",
        body: `A store costs more than a normal website because customers have to find products, pay and receive their orders. We explain this in a separate guide to [eCommerce website development cost in India](/blog/ecommerce-website-development-cost-india).`,
      },
      {
        heading: "How to keep your website cost low",
        body: `1. Start with the pages your customers need: home, services, about and contact are enough for many small businesses.
2. Write down your services, prices and contact details before the project starts.
3. Collect your logo and good photos of your work, shop or team.
4. Share two or three websites you like and say what you like about them.
5. Split your features into "needed now" and "can come later".
6. Give feedback in one message instead of many small ones.

Be careful about saving money in the wrong place. A website that is slow on phones or hard to contact you from can cost you enquiries.`,
      },
      {
        heading: "What to check before you accept a quote",
        body: `A low price is only useful if you know what it covers. Ask these questions, whoever you choose:

- How many pages are included?
- How many rounds of design changes do I get?
- Will it work properly on mobile phones?
- Who writes the content?
- Are domain and hosting included or extra?
- Will I own the website, domain and data?
- What support do I get after launch, and for how long?`,
      },
      {
        heading: "How to get an exact price",
        body: `Send us a short note with your type of business, the pages you need, any special features and one or two websites you like. We reply within 24 hours and put the scope, price and timeline in writing.

You can [ask for a free quote](/contact), compare all plans on the [pricing page](/pricing), or read more about our [website development services](/services/website-development) and [website designing services](/services/website-designing).`,
      },
      {
        heading: "Frequently asked questions",
        body: `### How much does a 5-page website cost in India?

At Meta Web Studio, a 5-page responsive website starts from ${STARTER}. It includes a contact form, basic SEO, Google Analytics and 30 days of support. Domain and hosting are extra.

### Why do website prices differ so much between companies?

Because the scope is different. One quote may cover a ready-made theme with your text added, while another covers custom design, content and support. Compare what is included before you compare the price.

### How long does it take to build a website?

A business website usually takes 2 to 4 weeks. An online store takes 6 to 12 weeks. Having your content ready and giving quick feedback helps a lot.

### Do I have to pay the full amount upfront?

No. We usually take 40 to 50 percent in advance, and the rest is split across agreed milestones.

### Can I start small and add more later?

Yes. You can start with a few pages and add a blog, booking or an online store when your business needs it. Tell us about your plans early, so we can choose a setup that has room to grow.`,
      },
    ],
  },
];

export const BLOG_SEO: Record<string, Partial<Omit<CodePost, "slug" | "createdAt">>> = {
  "ecommerce-website-development-cost-india": {
    title: "eCommerce Website Development Cost in India: A Clear Price Guide",
    excerpt: `eCommerce website development cost in India depends on your platform, product count, design and custom features. At Meta Web Studio, online stores start from ${STORE}. Here is what that covers and what changes the price.`,
    coverAlt: "eCommerce website development cost in India guide: platform, features and integrations decide the price",
    seoTitle: "eCommerce Website Development Cost in India: Price Guide",
    seoDesc: `eCommerce website development cost in India: what changes the price, what a store includes and which costs are extra. Online stores from ${STORE}.`,
    updatedAt: "2026-12-14T06:00:00.000Z",
    sections: [
      {
        heading: "",
        body: `Planning an online store and wondering what it will cost? The honest answer is that it depends on what the store has to do. A small shop with a few products is a different project from a store with hundreds of products, sizes, colours and discount rules.

This guide uses only our own starting prices, so you can see what each one covers.`,
      },
      {
        heading: "What changes the cost of an eCommerce website",
        body: `- **Platform:** WooCommerce on WordPress, Shopify or a custom build.
- **Design:** a ready theme with your branding, or a fully custom design.
- **Products:** how many you have, and whether they come in different sizes, colours or packs.
- **Payments and shipping:** payment gateway, UPI, cash on delivery and courier connections.
- **Custom features:** discount rules, subscriptions, more than one language or a customer dashboard.
- **Content and SEO:** product descriptions, photos and on-page SEO.
- **Support after launch:** updates, backups and security.`,
      },
      {
        heading: "What our online stores include",
        body: `The eCommerce Website plan covers a product catalogue, payment gateway (UPI, cards and cash on delivery), order management, and shipping and GST settings. We also test the store on mobile before launch. Anything outside this scope is listed separately in your quote, so there are no surprises.

Most stores take 6 to 12 weeks, depending on the number of products, the connections with other tools and how quickly content is ready.`,
      },
      {
        heading: "Our starting prices",
        body: `| Project type | Starting price | What it covers |
|---|---|---|
| Business website (no online payments) | ${BUSINESS} | 6 to 8 pages, custom design, contact form, WhatsApp and click-to-call |
| eCommerce website | ${STORE} | Product catalogue, payment gateway, order management, shipping and GST settings |
| Custom web app | ${CUSTOM} | Custom modules, admin dashboard and role-based access |

Not sure you need a store yet? Our guide to [website development cost in India](/blog/website-development-cost-india) covers normal business websites and WordPress. You can compare every plan on the [pricing page](/pricing).`,
      },
      {
        heading: "Costs to plan for besides development",
        body: `- **Domain and hosting,** paid to the company that provides them.
- **Payment gateway charges,** set by the gateway you choose.
- **Shopify or paid plugin fees,** if your store uses them.
- **Maintenance and marketing,** if you want help after launch.`,
      },
      {
        heading: "How to get an accurate quote",
        body: `Tell us your product count, the platform you prefer, the features you cannot do without and a rough timeline. We reply within 24 hours with the scope and a fixed quote.

See our [eCommerce website development service](/services/website-development/ecommerce-website-development), our [eCommerce website design service](/services/website-designing/ecommerce-website-designing) for the look of your store, or [ask for a free quote](/contact).`,
      },
      {
        heading: "Frequently asked questions",
        body: `### Why does an eCommerce website cost more than a business website?

A store needs product pages, a cart, checkout, payments, shipping and order management. Each of these has to be set up and tested. Our business websites start from ${BUSINESS} and online stores from ${STORE}.

### Is WooCommerce or Shopify cheaper?

It depends on how you work. WooCommerce has no monthly platform fee, but you arrange hosting and updates. Shopify charges a monthly fee and takes care of hosting. We suggest one after we know your products and budget.

### Are there monthly costs after launch?

Usually hosting, payment gateway charges and, if you want it, maintenance or marketing. We list these in your quote, so you know the running cost before you start.

### Can I start small and add features later?

Yes. You can launch with the essentials and add features as your sales grow.`,
      },
    ],
  },
};
