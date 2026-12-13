/**
 * Seed content for the database: site settings, pricing, portfolio projects and blog posts.
 * Blog bodies and project descriptions use the small format described in app/components/RichText.tsx.
 */

export const SITE_SETTINGS = {
  siteName: "Meta Web Studio",
  tagline: "Website design, development and digital marketing for growing businesses.",
  footerAbout:
    "Meta Web Studio is a web design and development studio. I build fast websites, apps and SEO systems that bring in real leads for businesses across India.",
  contactEmail: "info@metawebstudio.in",
  // No social profiles yet. Add real URLs in Admin → Settings once they exist.
  socialLinks: JSON.stringify({}),
};

// -----------------------------------------------------------------------------
// Pricing: starting prices. Each tab is a group of service cards.
// -----------------------------------------------------------------------------

type SeedPlan = { tier: string; inr: string; usd: string; desc: string; features: string[]; popular?: boolean };

export const PRICING_PLANS: { category: string; plans: SeedPlan[] }[] = [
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

// -----------------------------------------------------------------------------
// Portfolio
// -----------------------------------------------------------------------------

/** Slugs of portfolio projects that were removed. The seed deletes them from the database. */
export const RETIRED_PROJECT_SLUGS = ["spendflow-fintech-web-platform"];

export const PROJECTS = [
  {
    slug: "fintech-expense-dashboard",
    title: "Fintech Expense Dashboard: A Web Platform That Makes Money Simple",
    seoTitle: "Fintech Expense Dashboard Concept | Meta Web Studio",
    seoDesc:
      "A clean expense-tracking web platform with dashboards, secure login and fast performance for a fintech brand. Concept design by Meta Web Studio.",
    category: "Website Design",
    summary: "A clean expense-tracking web platform with dashboards, secure login and fast performance for a fintech brand.",
    description: `## The idea

Fintech users want to feel safe and understand their numbers quickly. The brand needed a platform that made money tracking simple instead of intimidating.

## Our approach

We designed a clear dashboard with simple charts, plain labels and a calm colour palette. We built secure login, category tracking and monthly summaries, with a fast front end and clean code.

## What the concept includes

- Brand-aligned UI design
- User dashboard with spending summaries
- Secure authentication
- Responsive layout for mobile and desktop
- Marketing pages with SEO structure

**Services:** Website design, web development`,
    technologies: ["Next.js", "Tailwind CSS", "PostgreSQL", "Secure authentication"],
    featured: true,
  },
  {
    slug: "luxecart-fashion-store",
    title: "LuxeCart: A Fashion Store Designed to Convert",
    seoTitle: "LuxeCart Fashion eCommerce Concept | Meta Web Studio",
    seoDesc:
      "A premium fashion online store with mobile-first design, smooth checkout and fast product browsing. Concept design by Meta Web Studio.",
    category: "Ecommerce",
    summary: "A premium fashion online store with mobile-first design, smooth checkout and fast product browsing.",
    description: `## The idea

Fashion shoppers decide visually and on their phones. The store needed to look premium while loading fast and making checkout effortless.

## Our approach

We created a clean, image-led layout with quick filters, large product photography, size guides and a short checkout with UPI and card payments. Images were compressed to keep pages fast.

## What the concept includes

- Image-led home and collection pages
- Filters by size, colour and price
- Wishlist and quick view
- One-page mobile checkout
- Payment and shipping integration

**Services:** eCommerce design and development`,
    technologies: ["WooCommerce", "Razorpay", "UPI", "Shipping integration"],
    featured: true,
  },
  {
    slug: "medcore-diagnostics-portal",
    title: "MedCore Diagnostics: A Portal Patients Can Trust",
    seoTitle: "MedCore Diagnostics Portal Concept | Meta Web Studio",
    seoDesc:
      "A diagnostics centre website and patient portal for test booking, report access and clear service information. Concept design by Meta Web Studio.",
    category: "WordPress",
    summary: "A diagnostics centre website and patient portal for test booking, report access and clear service information.",
    description: `## The idea

Patients wanted to book tests and download reports without calling or visiting. The centre also needed a website that felt professional and trustworthy.

## Our approach

We built a calm, accessible design with clear test listings, online booking and a secure report download area. Large text, simple steps and a strong contact section made it easy for all ages.

## What the concept includes

- Test and package listing pages
- Online booking form with confirmation
- Secure patient login and report access
- Location and timing pages for each branch
- Local SEO setup

**Services:** Web design, web development`,
    technologies: ["WordPress", "PHP", "Schema.org", "Local SEO"],
    featured: true,
  },
  {
    slug: "swiftride-mobility-app",
    title: "SwiftRide: A Mobility App Built for Speed and Simplicity",
    seoTitle: "SwiftRide Mobility App Concept | Meta Web Studio",
    seoDesc:
      "A ride-booking mobile app with live tracking, simple booking and secure payments for a mobility startup. Concept design by Meta Web Studio.",
    category: "Mobile Apps",
    summary: "A ride-booking mobile app with live tracking, simple booking and secure payments for a mobility startup.",
    description: `## The idea

Ride booking must be quick and reliable. Users abandon an app that takes more than a few taps to book or that feels uncertain about the driver's arrival.

## Our approach

We designed a three-step booking flow, live map tracking and clear fare display. The backend supports driver and rider accounts, notifications and payments.

## What the concept includes

- Rider and driver app interfaces
- Live location tracking
- Fare estimate and secure payments
- Push notifications
- Admin dashboard for trips and users

**Services:** Mobile app design and development`,
    technologies: ["React Native", "Node.js", "Firebase", "Google Maps"],
    featured: true,
  },
  {
    slug: "veloce-ev-brand-identity",
    title: "Veloce: A Brand Identity for an Electric Future",
    seoTitle: "Veloce EV Brand Identity Concept | Meta Web Studio",
    seoDesc:
      "A modern brand identity for an electric vehicle company: logo, colour system, typography and marketing materials. Concept design by Meta Web Studio.",
    category: "Branding",
    summary: "A modern brand identity for an electric vehicle company: logo, colour system, typography and marketing materials.",
    description: `## The idea

The EV space is crowded. Veloce needed an identity that felt modern, trustworthy and distinct from other vehicle brands.

## Our approach

We developed a logo with a sense of motion, a clean colour system built around energy and technology, and a type style that works from vehicle badges to digital screens.

## What the concept includes

- Logo suite and usage rules
- Colour palette and typography
- Brochure and presentation templates
- Social media design kit
- Brand guideline PDF

**Services:** Logo design, brand identity, graphic design`,
    technologies: ["Illustrator", "InDesign", "Figma"],
    featured: true,
  },
  {
    slug: "scalepulse-b2b-growth-engine",
    title: "ScalePulse: Building a B2B Lead Pipeline",
    seoTitle: "ScalePulse B2B Lead Generation Concept | Meta Web Studio",
    seoDesc:
      "A combined website, SEO and Google Ads setup that built a steady pipeline of B2B enquiries. Concept design by Meta Web Studio.",
    category: "Digital Marketing",
    summary: "A combined website, SEO and Google Ads setup that built a steady pipeline of B2B enquiries.",
    description: `## The idea

B2B buyers research for a long time before enquiring. ScalePulse needed a website and marketing system that earned trust and captured serious leads.

## Our approach

We built a focused website with service and industry pages, added in-depth content for search, and ran Google Ads on high-intent keywords with proper conversion tracking and a lead follow-up routine.

## What the concept includes

- Service and industry landing pages
- Technical SEO and content plan
- Google Ads search campaigns
- Lead form and call tracking
- Monthly performance reporting

**Services:** Website, SEO, Google Ads, lead tracking`,
    technologies: ["Next.js", "Google Ads", "GA4", "Search Console"],
    featured: true,
  },
];

// Concept projects: designs created by Meta Web Studio to show the approach for common industries.
// They are always labelled "Concept design" on the site and never name a client or claim results.
export const CONCEPT_PROJECTS = [
  {
    slug: "brightsmile-dental-clinic-website",
    title: "BrightSmile Dental: A Clinic Website With Online Booking",
    seoTitle: "Dental Clinic Website Design Concept | Meta Web Studio",
    seoDesc:
      "A concept website for a dental clinic with online appointment booking, treatment pages, doctor profiles and WhatsApp enquiries. Designed by Meta Web Studio.",
    category: "Website Design",
    summary: "A calm, trustworthy clinic website where patients can see treatments, meet the doctors and book an appointment in under a minute.",
    description: `## The idea

Most patients choose a dentist on their phone, often after searching "dentist near me". They want to know three things quickly: is this clinic trustworthy, what does a treatment cost, and how do I book.

## Our approach

We designed a light, clean layout with soft blues and real-feeling photography. The booking button stays visible on every page, and the booking form asks only for name, phone, treatment and a preferred time. Each treatment has its own page so it can rank on Google for searches like "root canal near me".

## What the design includes

- Home page with clinic highlights, doctors and patient-friendly FAQs
- Separate pages for each treatment, with process and price range
- Online appointment form with WhatsApp and call options
- Doctor profiles with qualifications and experience
- Google Maps, clinic hours and Google Business Profile links
- Local SEO structure and schema for a medical clinic

**Services:** Website design, web development, local SEO`,
    technologies: ["Next.js", "Tailwind CSS", "Booking form", "Local SEO"],
  },
  {
    slug: "greenaxis-real-estate-microsite",
    title: "GreenAxis Residences: A Real Estate Microsite for Site-Visit Leads",
    seoTitle: "Real Estate Project Website Design Concept | Meta Web Studio",
    seoDesc:
      "A concept real estate microsite with floor plans, price list requests, amenities, location map and site-visit booking. Designed by Meta Web Studio.",
    category: "Website Design",
    summary: "A fast project microsite that shows floor plans, amenities and location, and turns visitors into site-visit bookings.",
    description: `## The idea

Home buyers compare many projects online before they visit one. A project website has a few seconds to show the lifestyle, the location and the price range, and then make it easy to ask for details.

## Our approach

We designed a full-screen hero with the project render, a sticky "Book a site visit" button and a short enquiry form that works well with Google and Meta ad campaigns. Floor plans, amenities and connectivity are shown in simple tabs so visitors find answers without scrolling forever.

## What the design includes

- Hero with project highlights and RERA number placeholder
- Floor plans and configuration tabs (2 BHK, 3 BHK, 4 BHK)
- Amenities gallery and location advantages with map
- Price list and brochure download behind a short form
- Site-visit booking with WhatsApp follow-up
- Lead tracking ready for Google Ads and Meta Ads

**Services:** Landing page design, development, lead tracking`,
    technologies: ["Next.js", "Tailwind CSS", "Lead forms", "GA4"],
  },
  {
    slug: "spice-trail-restaurant-ordering",
    title: "Spice Trail Kitchen: A Restaurant Website With Direct Online Ordering",
    seoTitle: "Restaurant Ordering Website Concept | Meta Web Studio",
    seoDesc:
      "A concept restaurant website with a mobile menu, direct online ordering, table reservations and UPI payments. Designed by Meta Web Studio.",
    category: "Ecommerce",
    summary: "A mouth-watering restaurant website with a mobile menu, direct online ordering and table booking, without heavy app commissions.",
    description: `## The idea

Restaurants pay high commissions on delivery apps. A good website lets regular customers order directly, see the full menu and book a table, while the restaurant keeps more of every order.

## Our approach

We designed a warm, photo-led layout that works best on phones. The menu loads fast with categories and veg/non-veg filters, the cart stays one tap away, and checkout supports UPI, cards and cash on delivery.

## What the design includes

- Mobile-first menu with categories, filters and dish photos
- Cart and checkout with UPI, card and COD options
- Table reservation form with date, time and guests
- Offers banner and combo deals section
- Order notifications on WhatsApp and email
- Google Business Profile and Maps integration

**Services:** eCommerce design and development`,
    technologies: ["Next.js", "Razorpay", "UPI", "WhatsApp alerts"],
  },
  {
    slug: "scholarpath-coaching-institute",
    title: "ScholarPath Academy: A Coaching Institute Website That Fills Batches",
    seoTitle: "Coaching Institute Website Design Concept | Meta Web Studio",
    seoDesc:
      "A concept website for a coaching institute with course pages, batch timings, faculty profiles, results and demo-class enquiries. Designed by Meta Web Studio.",
    category: "WordPress",
    summary: "An easy-to-update institute website with course pages, batch timings and demo-class enquiries that parents and students trust.",
    description: `## The idea

Parents and students compare institutes on courses, faculty, batch timings and fees. The institute team also needs to update batches and announcements themselves, without calling a developer.

## Our approach

We designed the site on WordPress with a simple admin, so new batches, notices and blog posts can be added in minutes. Every course page ends with a clear "Book a free demo class" form, and the design uses bold colours that feel energetic but professional.

## What the design includes

- Course pages with syllabus, duration, batch timings and fees
- Faculty profiles and a results section the team can update
- Free demo-class booking form with WhatsApp follow-up
- Notice board and blog for exam updates
- Easy WordPress admin for batches and announcements
- SEO setup for searches like "coaching classes near me"

**Services:** WordPress design and development, SEO`,
    technologies: ["WordPress", "Elementor", "Contact forms", "Yoast SEO"],
  },
  {
    slug: "ledgerwise-ca-firm-website",
    title: "LedgerWise & Co.: A Professional Website for a CA Firm",
    seoTitle: "CA Firm Website Design Concept | Meta Web Studio",
    seoDesc:
      "A concept website for a chartered accountancy firm with service pages for GST, income tax, audit and company registration. Designed by Meta Web Studio.",
    category: "Website Design",
    summary: "A clean, credible website for a chartered accountancy firm with clear service pages for GST, tax, audit and company registration.",
    description: `## The idea

Business owners looking for a CA want someone reliable and easy to reach. They search for specific needs like "GST registration" or "company registration online", so each service needs a clear page of its own.

## Our approach

We designed a calm navy and white layout with plenty of white space, clear service icons and short answers to common questions. A "Book a consultation" button and WhatsApp link stay visible, and a simple document checklist on each service page reduces back-and-forth with clients.

## What the design includes

- Service pages for GST, income tax, audit, payroll and company registration
- Document checklist on each service page
- Consultation booking form and WhatsApp contact
- Team profiles with qualifications
- Knowledge blog for tax deadlines and updates
- Professional-service schema and local SEO

**Services:** Website design, web development, SEO content`,
    technologies: ["Next.js", "Tailwind CSS", "Schema markup", "Local SEO"],
  },
  {
    slug: "fitforge-gym-app",
    title: "FitForge: A Gym Membership and Class Booking App",
    seoTitle: "Gym App Design Concept for Android and iOS | Meta Web Studio",
    seoDesc:
      "A concept Android and iOS app for gyms with memberships, class booking, workout plans, progress tracking and payments. Designed by Meta Web Studio.",
    category: "Mobile Apps",
    summary: "A bold, motivating gym app for memberships, class booking, workout plans and progress tracking on Android and iOS.",
    description: `## The idea

Gym members want to book classes, renew memberships and follow their workout plan from their phone. Gym owners want fewer calls at the front desk and better member retention.

## Our approach

We designed a dark, energetic interface with large touch targets and clear progress visuals. The home screen shows today's workout and upcoming classes, booking takes two taps, and membership renewal works with UPI. A simple admin panel lets the gym manage classes and trainers.

## What the design includes

- Member home with today's workout and upcoming classes
- Class schedule and two-tap booking
- Membership plans and renewal with UPI and cards
- Workout plans, streaks and progress charts
- Push notifications for classes and renewals
- Admin panel for classes, trainers and members

**Services:** Mobile app design and development (Android and iOS)`,
    technologies: ["React Native", "Firebase", "Razorpay", "Push notifications"],
  },
];

// -----------------------------------------------------------------------------
// Blog
// -----------------------------------------------------------------------------

export const BLOG_POSTS = [
  {
    slug: "ai-seo-geo-optimization-guide",
    seoTitle: "AI SEO and GEO Guide: Get Recommended by AI Tools",
    seoDesc:
      "Learn what GEO is, how it differs from SEO and the 7 steps to make your business visible in ChatGPT, Google AI Overviews and Perplexity.",
    title: "AI SEO and GEO: How to Get Your Business Recommended by AI Search",
    category: "Digital Marketing",
    excerpt: "What Generative Engine Optimisation is and a practical 7-step plan to appear in AI answers.",
    readTime: "6 min read",
    sections: [
      {
        heading: "",
        body: "Search is changing. Instead of scrolling ten blue links, many people now ask ChatGPT, Google AI Overviews or Perplexity a question and read one combined answer. If your business is not part of that answer, you are invisible to a growing group of buyers. This guide explains what to do about it.",
      },
      {
        heading: "What is GEO?",
        body: "Generative Engine Optimisation (GEO) is the practice of structuring your website and online presence so that AI tools can understand your business, trust it and mention it in their answers. Traditional SEO tries to rank a page in a list. GEO tries to get your brand named inside an answer.",
      },
      {
        heading: "GEO vs SEO: the difference in one minute",
        body: `| | SEO | GEO |
|---|---|---|
| Goal | Rank pages in search results | Be quoted or recommended in AI answers |
| Output | A list of links | One written answer, sometimes with sources |
| Key signals | Keywords, links, speed | Clarity, structure, trust, consistent facts |

The two work together. A site that is fast, well-structured and trusted does well in both.`,
      },
      {
        heading: "7 steps to improve your AI search visibility",
        body: `1. **Say clearly what you do.** Put a plain sentence on your home page such as "We are a web design studio that builds websites for clinics and local businesses." AI tools prefer clear statements over clever slogans.
2. **Answer real questions.** Write pages and FAQs that answer what customers ask, in short direct paragraphs. Put the answer first, then the detail.
3. **Use headings and lists.** Structured content is easier for machines to extract. One topic per page and meaningful H2 and H3 headings help.
4. **Add schema markup.** Organization, LocalBusiness, Service and FAQPage schema give AI and search engines facts in a format they can read directly.
5. **Keep your facts consistent.** Business name, address, phone, services and profile links should match everywhere: website, Google Business Profile, LinkedIn and directories.
6. **Earn mentions from trusted places.** Reviews, directory listings, guest articles and press mentions all help AI tools see you as a real, credible business.
7. **Show real expertise.** Case studies, named authors, original examples and honest comparisons build the trust that AI tools look for.`,
      },
      {
        heading: "How to check where you stand",
        body: 'Ask ChatGPT, Gemini and Perplexity the questions your customers would ask, such as "best web design company for clinics". Note whether you appear, what is said about you and which competitors are named. Repeat monthly.',
      },
      {
        heading: "Common mistakes",
        body: `- Hiding key information inside images or sliders
- Thin pages with vague marketing language
- Different business details on different websites
- Ignoring basic SEO while chasing AI trends`,
      },
      {
        heading: "Final thought",
        body: "GEO is not a trick. It rewards businesses that explain themselves clearly and are genuinely trusted. If you want an honest review of how your website looks to AI tools, I can run a visibility check for you.\n\n[Get an AI search visibility check](/services/digital-marketing/ai-seo-geo-optimization)",
      },
    ],
  },
  {
    slug: "high-converting-website-design-checklist",
    seoTitle: "High-Converting Website Design Checklist (12 Points)",
    seoDesc:
      "A practical 12-point checklist to turn website visitors into enquiries, covering headline, speed, mobile, trust, forms and calls to action.",
    title: "High-Converting Website Design: A 12-Point Checklist",
    category: "Website Designing",
    excerpt: "Twelve checks to find why your website gets visitors but few enquiries.",
    readTime: "5 min read",
    sections: [
      {
        heading: "",
        body: "A website can look beautiful and still bring no business. The difference between a nice website and a working one is conversion: the share of visitors who call, message or buy. Use this checklist to find what is holding yours back.",
      },
      {
        heading: "Message and clarity",
        body: `1. **A clear headline.** A new visitor should understand what you offer and who it is for within five seconds.
2. **One main action per page.** Decide whether the page wants a call, a form fill or a purchase, and make that the most visible button.
3. **Benefits before features.** Explain how you solve the customer's problem first, then list what is included.`,
      },
      {
        heading: "Speed and usability",
        body: `4. **Fast loading.** Compress images, limit plugins and use good hosting. Slow pages lose visitors before they read a word.
5. **Mobile first.** Check every page on a real phone. Buttons should be easy to tap and text easy to read without zooming.
6. **Simple navigation.** Five to seven menu items are enough. Make services and contact easy to find.`,
      },
      {
        heading: "Trust",
        body: `7. **Real testimonials.** Use names, photos or company names where possible. Specific comments beat generic praise.
8. **Proof of work.** Show case studies with the problem, your solution and the result.
9. **Visible contact details.** Phone number, address and email should appear in the header or footer. A WhatsApp button helps in India.`,
      },
      {
        heading: "Conversion elements",
        body: `10. **Short forms.** Ask only for what you need. Every extra field reduces submissions.
11. **Strong calls to action.** Replace "Submit" with specific words like "Get My Free Quote".
12. **Tracking.** Set up Google Analytics and conversion tracking so you can see which pages and sources bring enquiries.`,
      },
      {
        heading: "How to use this checklist",
        body: "Score your site out of 12. Fix the lowest-scoring areas first, starting with clarity and mobile experience because they affect every visitor. Then test one change at a time so you know what worked.\n\nWant a second opinion? We offer a free website review that covers these points and tells you what to fix first. See our [website designing services](/services/website-designing) or [get a free website review](/contact).",
      },
    ],
  },
  {
    slug: "wordpress-vs-nextjs-for-business",
    seoTitle: "WordPress vs Next.js for Business Websites: Which to Pick",
    seoDesc:
      "WordPress or Next.js? Compare cost, speed, SEO, editing ease and scalability to choose the right technology for your business website.",
    title: "WordPress vs Next.js: Which Is Right for Your Business Website?",
    category: "Website Development",
    excerpt: "A plain-language comparison to help you choose between WordPress and Next.js.",
    readTime: "5 min read",
    sections: [
      {
        heading: "",
        body: "This is one of the most common questions we hear. The honest answer is that both are good, and the right choice depends on what you need. Here is a simple way to decide.",
      },
      {
        heading: "WordPress in short",
        body: "WordPress is a content management system. You log in, edit pages and publish posts without writing code. It has thousands of plugins for forms, SEO, bookings and online stores.",
      },
      {
        heading: "Next.js in short",
        body: "Next.js is a framework for building custom web applications with React. Developers write the code, which gives full control over design, speed and features.",
      },
      {
        heading: "Side-by-side comparison",
        body: `| Factor | WordPress | Next.js |
|---|---|---|
| Typical cost | Lower | Higher |
| Build time | Faster | Longer |
| Editing content | Very easy for non-technical teams | Needs a CMS or developer set up |
| Speed | Good when well built and cached | Excellent by default |
| SEO | Strong with good setup | Strong, needs developer care |
| Custom features | Plugins or custom plugins | Fully custom |
| Ongoing maintenance | Updates and security needed | Fewer updates, developer needed for changes |`,
      },
      {
        heading: "Choose WordPress if...",
        body: `- You want a business website, blog or online store live quickly
- Your team will update content regularly
- You want to keep costs predictable
- You need common features like forms, bookings or WooCommerce`,
      },
      {
        heading: "Choose Next.js if...",
        body: `- You are building a web application, dashboard or SaaS product
- You need very custom features or complex user logins
- Performance at scale is critical
- You have developer support for ongoing changes`,
      },
      {
        heading: "A middle path",
        body: "Some businesses use WordPress as the content manager and Next.js for the front end. This gives easy editing and fast pages, but costs more and needs more skill to maintain. It makes sense for larger content sites, not for most small businesses.",
      },
      {
        heading: "Our recommendation",
        body: "For most small and mid-sized businesses, a well-built WordPress site is the best balance of cost, speed and ease. For products and platforms with unique logic, Next.js is a better foundation. If you are unsure, describe your project to us and we will tell you honestly which fits.\n\nSee our [WordPress website development service](/services/website-development/wordpress-website-development) or [talk to us about your project](/contact).",
      },
    ],
  },
  {
    slug: "ecommerce-website-development-cost-india",
    seoTitle: "eCommerce Website Cost in India (2026) | Meta Web Studio",
    seoDesc:
      "What does an eCommerce website cost in India? See what sets the price, what is included and how to get a clear quote. Stores from ₹30,000.",
    title: "eCommerce Website Development Cost in India (2026 Guide)",
    category: "Website Development",
    excerpt: "What decides the price of an online store in India, what a typical project includes and how to get an accurate quote.",
    readTime: "5 min read",
    sections: [
      {
        heading: "",
        body: "Planning an online store and wondering what it will cost? The honest answer is that the price depends on what you need the store to do. At Meta Web Studio, online stores start from around ₹30,000, and the final quote depends on the factors below.",
      },
      {
        heading: "What decides the cost of an eCommerce website in India",
        body: `- **Platform:** WooCommerce on WordPress, Shopify or a custom build.
- **Design:** a ready theme with your branding versus a fully custom design.
- **Number of products and categories,** and whether products have variations like size and color.
- **Payments and shipping:** Indian payment gateways, UPI, cash on delivery and shipping partner integrations.
- **Custom features:** discount rules, subscriptions, multi-language, customer dashboards or a CRM.
- **Content and SEO:** product descriptions, images and on-page SEO setup.
- **Support after launch:** maintenance, updates and security.`,
      },
      {
        heading: "What a typical store project includes",
        body: "Store design, product and category setup, cart and checkout, payment gateway and shipping setup, mobile-friendly layouts, basic SEO, testing and launch. Anything beyond this scope is listed separately in your quote, so there are no surprises.",
      },
      {
        heading: "Cost ranges",
        body: `| Project type | What it covers | Starting price |
|---|---|---|
| Business website (no online payments) | 6 to 8 pages, custom design, enquiry forms and WhatsApp | from around ₹18,000 |
| Online store | Product catalogue, payment gateway (UPI, cards, COD), order management, shipping and GST settings | from around ₹30,000 |
| Custom store | Custom features, integrations, admin and reporting tools | Fixed quote after a discovery call |

Most online stores take 6 to 12 weeks, depending on catalogue size, integrations and how quickly content is ready.`,
      },
      {
        heading: "How to get an accurate quote",
        body: "Share your product count, the platform you prefer, must-have features and a rough timeline. We reply with a fixed quote and scope. Ready to start? See our [eCommerce website development service](/services/website-development/ecommerce-website-development), the [design side](/services/website-designing/ecommerce-website-designing), or [contact us](/contact) for a free quote. See [pricing](/pricing) for other websites.",
      },
      {
        heading: "Frequently asked questions",
        body: `### Why do eCommerce websites cost more than business websites?

Stores need product catalogs, cart, checkout, payments, shipping and order management, which adds design and development work. Business websites start from around ₹18,000.

### Are there monthly costs after launch?

Usually hosting, domain, payment gateway fees and optional maintenance or marketing. We list these clearly in your quote so you know the running cost before you start.

### Can I start small and add features later?

Yes. We can launch with essentials and add features as sales grow.`,
      },
    ],
  },
];
