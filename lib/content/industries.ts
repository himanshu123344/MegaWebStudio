/** Copy for the industry landing pages at /industries/<slug>. Prices come from the /pricing list. */
import type { ServiceContent } from "./services";

/** `title` is the short name used in menus, breadcrumbs and links. */
export type IndustryPage = ServiceContent & {
  slug: string;
  /** Small label above the heading. */
  tag: string;
  image: string;
  imageAlt: string;
};


export const INDUSTRY_PAGES: IndustryPage[] = [
  {
    slug: "clinic-website-design",
    title: "Clinic Website Design",
    tag: "Aesthetic, Dental & Physiotherapy",
    image: "/images/projects/brightsmile-dental-clinic-website.jpg",
    imageAlt: "Concept clinic website design by Meta Web Studio for a dental clinic",
    seoTitle: "Aesthetic Clinic Website Design in India | Meta Web Studio",
    seoDesc:
      "Aesthetic clinic website design in India with treatment pages, before-and-after galleries, online booking and WhatsApp. Get a free website review.",
    h1: "Aesthetic Clinic Website Design That Makes Booking Easy",
    intro:
      "Good aesthetic clinic website design answers three questions quickly: what do you treat, who will treat me and how do I book? We design clinic websites around those questions, for aesthetic, skin, dental and physiotherapy clinics across India.\n\nSend us your current website, or tell us about your clinic, and we will reply with a free review and a clear quote.",
    sections: [
      {
        heading: "What your aesthetic clinic website includes",
        body: "Every clinic website we build is planned around how patients choose a clinic: they read about the treatment, look at results and reviews, then book in the easiest way they can.",
        items: [
          { title: "Online booking", desc: "An appointment request form and WhatsApp booking on every page. A live calendar with open slots and reminders can be added." },
          { title: "Treatment pages", desc: "One page for each main treatment, such as laser hair removal, chemical peels, HydraFacial, PRP or anti-ageing injectables, covering who it suits, sessions, downtime and aftercare." },
          { title: "Before-and-after gallery", desc: "Results grouped by treatment, using only real photos with written patient consent." },
          { title: "Google reviews", desc: "Your Google rating and recent reviews shown on the website and linked to your Google Business Profile." },
          { title: "WhatsApp and call buttons", desc: "Buttons that stay within reach on a phone, because many patients prefer to ask a quick question first." },
          { title: "Fast loading", desc: "Compressed images and light pages that open quickly on mobile data, which also helps your Google ranking." },
          { title: "Doctor profiles", desc: "Photo, qualifications, registration details and areas of work, so patients know who will treat them." },
          { title: "Clinic details", desc: "Timings, map, parking and how to reach you, on every page." },
        ],
      },
      {
        heading: "Aesthetic and skin clinics",
        body: "People considering a skin, hair or laser treatment usually read a lot before they enquire. They want to know how a treatment works, who it suits, how many sessions it may take and what the recovery is like. We give each treatment its own page with room for these answers and a clear way to book a consultation.\n\nIf you want to show before-and-after photos, use only real ones with written consent from the patient. We do not use stock photos as results, and we do not write promises such as \"guaranteed results\".",
      },
      {
        heading: "Aesthetic clinic website cost in India",
        body: "Most clinic websites fit one of two plans on our [pricing page](/pricing): **Starter** from {price:Starter}, a simple 5-page website, or **Business Website** from {price:Business Website}, a 6 to 8 page website with custom design, made for service businesses and clinics. These are starting prices.\n\nA live booking calendar, online payments or patient login are quoted separately. After a free review of your needs, you get a fixed quote in writing before any work starts. The cost mainly depends on:",
        items: [
          { title: "Number of pages", desc: "Each treatment, doctor or location page adds design and writing work." },
          { title: "Design", desc: "A layout made for your brand takes longer than adapting a ready structure." },
          { title: "Booking system", desc: "A request form or WhatsApp button costs less than a live calendar with slots, reminders and staff logins." },
          { title: "Gallery and photos", desc: "Before-and-after galleries, photo editing and video add work." },
          { title: "Content writing", desc: "You can share the treatment details, or we can write the pages for an additional fee." },
          { title: "Extra features", desc: "Online payments, several branches, more than one language or a patient login." },
        ],
      },
      {
        heading: "Dental clinic website design",
        body: "Dental patients are often in pain, nervous or comparing clinics nearby. A dental clinic website design should put the phone number, timings and location first, then explain treatments such as root canals, braces, implants and cleaning in simple language.",
      },
      {
        heading: "Physiotherapy clinic website design",
        body: "Many patients search for their problem, not for a treatment name. A physiotherapy clinic website design works better with pages for back pain, neck pain, sports injuries or recovery after surgery. If you offer home visits, they need their own page with the areas you cover and how to book.",
      },
      {
        heading: "Sample clinic designs",
        body: "Our [BrightSmile Dental concept](/portfolio/brightsmile-dental-clinic-website) shows treatment pages, doctor profiles and appointment booking for a clinic. Our [MedCore Diagnostics concept](/portfolio/medcore-diagnostics-portal) shows online test booking and a patient portal. Both are sample designs we made, not client websites. See more in our [portfolio](/portfolio).",
      },
      {
        heading: "Help patients nearby find you",
        body: "Clear treatment pages, correct clinic details and a complete Google Business Profile all help local patients find you. Basic on-page SEO is part of every website plan. For ongoing work, see our [SEO services](/services/digital-marketing/search-engine-optimization), or bring in enquiries with [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation).",
      },
      {
        heading: "Patient details need care",
        body: "We keep enquiry forms short and ask only for what you need to call back. Medical reports and private details should not be sent through a normal contact form. If you need online reports or patient login, we plan that as a separate, secure feature.",
      },
      {
        heading: "Pages we usually suggest",
        body: "A small clinic can start with five pages: home, treatments, doctors, about and contact. Clinics with several treatments usually need more. We often build these websites on [WordPress](/services/website-development/wordpress-website-development), so your team can update timings and treatments. If you already have a website, a [redesign](/services/website-designing/website-redesigning) may be enough.\n\nOur [guide to website development cost in India](/blog/website-development-cost-india) explains what changes the price of any website.",
      },
    ],
    benefits: [
      "Patients find treatments, timings and location quickly",
      "Booking by call, WhatsApp or form from every page",
      "Doctor profiles that help patients feel comfortable",
      "Pages your team can update without code",
    ],
    faqs: [
      {
        question: "How much does an aesthetic clinic website cost in India?",
        answer:
          "A clinic website starts from {price:Starter} for a simple 5-page site and from {price:Business Website} for a 6 to 8 page website with custom design. A live booking calendar, online payments or patient login are quoted separately. See our [pricing page](/pricing) for what each plan includes.",
      },
      {
        question: "How long does a clinic website take?",
        answer:
          "Usually 2 to 4 weeks. It is faster when your treatment list, doctor details and photos are ready. A live booking calendar or patient login adds time, and we confirm the timeline in writing before we start.",
      },
      {
        question: "Can patients book appointments on the website?",
        answer:
          "Yes. The simplest option is an appointment request form or WhatsApp button, and your staff confirm the time. A live calendar that shows open slots and sends reminders is also possible and is quoted separately.",
      },
      {
        question: "Will my clinic website rank on Google?",
        answer:
          "Every website includes basic on-page SEO: a page for each treatment, page titles and descriptions, fast loading and correct clinic details. Ranking for searches such as \"laser hair removal near me\" also depends on your Google Business Profile, reviews and ongoing work, which our [SEO services](/services/digital-marketing/search-engine-optimization) cover. No one can honestly guarantee a ranking.",
      },
      {
        question: "Will the website work well on mobile?",
        answer:
          "Yes. We design for phones first, because most patients search and book on a phone. Buttons are easy to tap, WhatsApp and call stay within reach, and pages load quickly on mobile data.",
      },
      {
        question: "Can we show before-and-after photos?",
        answer:
          "Yes, if the photos are real, the patient has agreed in writing and the advertising rules for your profession allow it. Please check those rules before we publish.",
      },
    ],
    cta: "Get a Free Website Review",
    ctaTitle: "Get a free review of your clinic website",
    ctaDesc:
      "Send us your current website, or tell us about your clinic if you do not have one yet. We reply within 24 hours with what to improve and a clear quote. Call or WhatsApp {phone}.",
  },
  {
    slug: "real-estate-website-design",
    title: "Real Estate Website Design",
    tag: "Builders, Agents & Projects",
    image: "/images/projects/greenaxis-real-estate-microsite.jpg",
    imageAlt: "Concept real estate website design by Meta Web Studio for a residential project",
    seoTitle: "Real Estate Website Design in India | Meta Web Studio",
    seoDesc:
      "Real estate website design in India for builders, agents and new projects: floor plans, maps, site-visit booking and WhatsApp. Get a free website review.",
    h1: "Real Estate Website Design for Builders, Agents and Projects",
    intro:
      "Property buyers compare many options online before they visit one. Our real estate website design helps them see the location, layout and price details quickly, and then makes it easy to call you or ask for a site visit.\n\nSend us your current website or your project details, and we will reply with a free review and a clear quote.",
    sections: [
      {
        heading: "Which type of property website do you need?",
        items: [
          { title: "Project website", desc: "One residential or commercial project, built to bring in site-visit enquiries." },
          { title: "Builder or developer website", desc: "Your company, with current, upcoming and completed projects." },
          { title: "Agent or broker website", desc: "Your areas, services and selected properties." },
          { title: "Property listing website", desc: "Many listings with search and filters. This is custom work." },
        ],
      },
      {
        heading: "What your real estate website includes",
        body: "Buyers decide whether to visit from what they see on a phone, often while comparing several projects. Every property website we build gives them the answers they look for and an easy way to reach you.",
        items: [
          { title: "Project and property pages", desc: "Configuration, unit sizes, project status and highlights for each project or listing." },
          { title: "Floor plans", desc: "Clear plans for every unit type that open well on a phone." },
          { title: "Location and map", desc: "A map with nearby schools, hospitals, roads, metro and markets." },
          { title: "Photo and video gallery", desc: "Project photos, construction updates and a walkthrough video if you have one." },
          { title: "Site-visit booking", desc: "A short form to pick a day for a visit, on every project page." },
          { title: "WhatsApp and call buttons", desc: "Buttons that stay within reach on a phone, because many buyers want a quick answer first." },
          { title: "Brochure and price list", desc: "A brochure download, and a clear way to ask for the current price list." },
          { title: "RERA details", desc: "Space for your RERA registration number and approval documents." },
          { title: "Fast loading", desc: "Compressed photos and light pages that open quickly on mobile data, even with large galleries." },
        ],
      },
      {
        heading: "Enquiries your sales team can use",
        body: "A long form puts people off. We ask for a name, a phone number and one useful detail, such as the unit size or budget. Each enquiry can go to your email, and to a [custom CRM](/services/website-development/crm-software-development) if your team needs to share leads and follow up.",
      },
      {
        heading: "Real estate website cost in India",
        body: "Most project and agent websites fit one of two plans on our [pricing page](/pricing): **Starter** from {price:Starter}, a simple 5-page website, or **Business Website** from {price:Business Website}, a 6 to 8 page website with custom design, which suits a builder with a few projects. A property listing website with search, filters or user accounts needs a custom quote. These are starting prices.\n\nAfter a free review of your needs, you get a fixed quote in writing before any work starts. The cost mainly depends on:",
        items: [
          { title: "Number of projects and pages", desc: "Each project, unit type or location page adds design and content work." },
          { title: "Design", desc: "A layout made for your brand takes longer than adapting a ready structure." },
          { title: "Listings and search", desc: "A few fixed projects cost less than many listings with search, filters and an admin to manage them." },
          { title: "Gallery and media", desc: "Large photo galleries, construction updates, videos and virtual tours add work." },
          { title: "Lead handling", desc: "Sending enquiries to email is simple; routing them to a CRM or several sales staff takes more setup." },
          { title: "Extra features", desc: "More than one language, user accounts for buyers or brokers, or a brochure designed with the website." },
        ],
      },
      {
        heading: "Pages ready for ad campaigns",
        body: "Many projects are promoted with [Google Ads](/services/digital-marketing/google-adwords-ppc) and [Meta Ads](/services/digital-marketing/meta-ads-lead-generation). We plan the page so that the ad and the page say the same thing, and set up tracking so you can see which campaign brought the enquiry. A matching [project brochure](/services/graphics-designing/pdf-brochure-design) can be designed at the same time.",
      },
      {
        heading: "See a sample project page",
        body: "Our [GreenAxis Residences concept project](/portfolio/greenaxis-real-estate-microsite) shows floor plans, amenities, a map and site-visit booking on one page. It is a sample design, not a client website. See more in our [portfolio](/portfolio).",
      },
      {
        heading: "How to compare real estate website design companies",
        body: "When you compare real estate website design companies, ask each one the same questions:",
        items: [
          "Can our team add or remove a property without a developer?",
          "Where do enquiries go, and can we track their source?",
          "How fast does the page open on a phone with all the photos?",
          "Who owns the website, domain and enquiry data?",
          "Which costs are extra, such as hosting, maps or listing tools?",
          "Is a portfolio example a real client or a sample design?",
        ],
      },
      {
        heading: "Choosing the platform",
        body: "Most project and builder websites work well on [WordPress](/services/website-development/wordpress-website-development), where your team can update photos, prices and status. Large listing websites may need [PHP development](/services/website-development/php-website-development). Our guide to [website development cost in India](/blog/website-development-cost-india) explains what changes the price of any website.",
      },
    ],
    benefits: [
      "Location, floor plans and price details in one place",
      "Short forms that make site visits easy to request",
      "Pages that work with Google and Meta campaigns",
      "Listings and project status your team can update",
    ],
    faqs: [
      {
        question: "How much does a real estate website cost in India?",
        answer:
          "A project or agent website starts from {price:Starter} for a simple 5-page site and from {price:Business Website} for a 6 to 8 page website with custom design. A property listing website with search, filters or user accounts needs a custom quote. See our [pricing page](/pricing) for what each plan includes.",
      },
      {
        question: "How long does a real estate website take?",
        answer:
          "A project or builder website usually takes 2 to 4 weeks. It is faster when floor plans, photos and project details are ready. A listing website with search and filters takes longer, and we confirm the timeline in writing before we start.",
      },
      {
        question: "Can we update properties ourselves?",
        answer:
          "Yes. We set up the website so your team can add photos, change prices and mark a property as sold. We show you how at handover.",
      },
      {
        question: "Can enquiries go to our CRM or WhatsApp?",
        answer:
          "Yes. Visitors can message you on WhatsApp, and form enquiries can go to email or to a CRM that allows connections. Site-visit requests can include the preferred day, so your team can call back with a time.",
      },
      {
        question: "Will our property website rank on Google?",
        answer:
          "Every website includes basic on-page SEO: a page for each project, page titles and descriptions, fast loading and correct location details. Ranking for searches such as \"2 BHK flats in [your area]\" also depends on your Google Business Profile, reviews and ongoing work, which our [SEO services](/services/digital-marketing/search-engine-optimization) cover. For quick enquiries at launch, most projects also run ads. No one can honestly guarantee a ranking.",
      },
      {
        question: "Will the website work well on mobile?",
        answer:
          "Yes. We design for phones first, because most buyers browse projects on a phone. Floor plans and galleries open quickly, and WhatsApp, call and site-visit buttons stay within reach.",
      },
    ],
    cta: "Get a Free Website Review",
    ctaTitle: "Get a free review of your property website",
    ctaDesc:
      "Send us your current website or your project details. We reply within 24 hours with what to improve and a clear quote. Call or WhatsApp {phone}.",
  },
];

/** Links for the menu, footer and sitemap. */
export const INDUSTRY_LINKS = INDUSTRY_PAGES.map(({ slug, title }) => ({ href: `/industries/${slug}`, label: title }));
