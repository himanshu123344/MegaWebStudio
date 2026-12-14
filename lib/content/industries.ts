/** Copy for the industry landing pages at /industries/<slug>. Prices come from the /pricing list. */
import { planPrice } from "./pricing";
import type { ServiceContent } from "./services";

/** `title` is the short name used in menus, breadcrumbs and links. */
export type IndustryPage = ServiceContent & {
  slug: string;
  /** Small label above the heading. */
  tag: string;
  image: string;
  imageAlt: string;
};

const STARTER = planPrice("Starter");
const BUSINESS = planPrice("Business Website");

export const INDUSTRY_PAGES: IndustryPage[] = [
  {
    slug: "clinic-website-design",
    title: "Clinic Website Design",
    tag: "Aesthetic, Dental & Physiotherapy",
    image: "/images/projects/brightsmile-dental-clinic-website.jpg",
    imageAlt: "Concept clinic website design by Meta Web Studio for a dental clinic",
    seoTitle: "Aesthetic Clinic Website Design | Meta Web Studio",
    seoDesc: `Aesthetic clinic website design with treatment pages, doctor profiles and easy booking. Also for dental and physiotherapy clinics. From ${STARTER}.`,
    h1: "Aesthetic Clinic Website Design That Makes Booking Easy",
    intro:
      "Good aesthetic clinic website design answers three questions quickly: what do you treat, who will treat me and how do I book? We design clinic websites around those questions, for aesthetic, dental and physiotherapy clinics across India.",
    sections: [
      {
        heading: "What a clinic website needs",
        items: [
          { title: "Treatment pages", desc: "One page for each main treatment, written in plain words." },
          { title: "Doctor profiles", desc: "Photo, qualifications, registration details and areas of work." },
          { title: "Easy booking", desc: "Call, WhatsApp and an appointment request form on every page." },
          { title: "Clinic details", desc: "Timings, map, parking and how to reach you." },
          { title: "Answers before the visit", desc: "Preparation, number of sessions, aftercare and common worries." },
          { title: "Fast mobile pages", desc: "Patients often search on a phone, so we plan for small screens first." },
        ],
      },
      {
        heading: "Aesthetic and skin clinics",
        body: "People considering a skin, hair or laser treatment usually read a lot before they enquire. They want to know how a treatment works, who it suits, how many sessions it may take and what the recovery is like. We give each treatment its own page with room for these answers and a clear way to book a consultation.\n\nIf you want to show before-and-after photos, use only real ones with written consent from the patient. We do not use stock photos as results, and we do not write promises such as \"guaranteed results\".",
      },
      {
        heading: "Dental clinic website design",
        body: "Dental patients are often in pain, nervous or comparing clinics nearby. A dental clinic website design should put the phone number, timings and location first, then explain treatments such as root canals, braces, implants and cleaning in simple language.\n\nOur [BrightSmile Dental concept project](/portfolio/brightsmile-dental-clinic-website) shows how this can look. It is a sample design, not a client website.",
      },
      {
        heading: "Physiotherapy clinic website design",
        body: "Many patients search for their problem, not for a treatment name. A physiotherapy clinic website design works better with pages for back pain, neck pain, sports injuries or recovery after surgery. If you offer home visits, they need their own page with the areas you cover and how to book.",
      },
      {
        heading: "Help patients nearby find you",
        body: "Clear treatment pages, correct clinic details and a complete Google Business Profile all help local patients find you. Basic on-page SEO is part of our website plans. For ongoing work, see our [SEO services](/services/digital-marketing/search-engine-optimization), or bring in enquiries with [Meta Ads lead generation](/services/digital-marketing/meta-ads-lead-generation).",
      },
      {
        heading: "Patient details need care",
        body: "We keep enquiry forms short and ask only for what you need to call back. Medical reports and private details should not be sent through a normal contact form. If you need online reports or patient login, we plan that as a separate, secure feature.",
      },
      {
        heading: "Pages we usually suggest",
        body: "A small clinic can start with five pages: home, treatments, doctors, about and contact. Clinics with several treatments usually need more. We often build these websites on [WordPress](/services/website-development/wordpress-website-development), so your team can update timings and treatments. If you already have a website, a [redesign](/services/website-designing/website-redesigning) may be enough.\n\nOur [guide to website development cost in India](/blog/website-development-cost-india) explains what changes the price.",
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
        question: "How much does a clinic website cost?",
        answer: `A 5-page clinic website starts from ${STARTER}, and a 6 to 8 page website with custom design starts from ${BUSINESS}. Online payments, patient login and other special features are quoted separately. See our [pricing](/pricing).`,
      },
      {
        question: "Can patients book appointments on the website?",
        answer:
          "Yes. The simplest option is a request form or WhatsApp button, and your staff confirm the time. A live calendar with open slots is also possible and is quoted separately.",
      },
      {
        question: "Can we show before-and-after photos?",
        answer:
          "Yes, if the photos are real, the patient has agreed in writing and the advertising rules for your profession allow it. Please check those rules before we publish.",
      },
      {
        question: "Who writes the treatment information?",
        answer:
          "You share the medical facts and we arrange them in simple language. We can write the pages for an additional fee. A doctor from your clinic should always check the final text.",
      },
      {
        question: "How long does a clinic website take?",
        answer: "Usually 2 to 4 weeks for a business website. It is faster when photos, doctor details and the treatment list are ready.",
      },
    ],
    cta: "Plan My Clinic Website",
  },
  {
    slug: "real-estate-website-design",
    title: "Real Estate Website Design",
    tag: "Builders, Agents & Projects",
    image: "/images/projects/greenaxis-real-estate-microsite.jpg",
    imageAlt: "Concept real estate website design by Meta Web Studio for a residential project",
    seoTitle: "Real Estate Website Design | Meta Web Studio",
    seoDesc: `Real estate website design for builders, agents and property projects: listings, floor plans and site-visit enquiries. Websites from ${STARTER}.`,
    h1: "Real Estate Website Design for Builders, Agents and Projects",
    intro:
      "Property buyers compare many options online before they visit one. Our real estate website design helps them see the location, layout and price details quickly, and then makes it easy to call you or ask for a site visit.",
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
        heading: "What buyers look for on the page",
        items: [
          "Location with map and nearby schools, roads and transport",
          "Floor plans and unit sizes",
          "Price, or a clear way to ask for the price list",
          "Amenities and project photos",
          "Current project status",
          "Space for your RERA registration number and documents",
          "Brochure download",
          "Call, WhatsApp and site-visit buttons",
        ],
      },
      {
        heading: "Enquiries your sales team can use",
        body: "A long form puts people off. We ask for a name, a phone number and one useful detail, such as the unit size or budget. Each enquiry can go to your email, and to a [custom CRM](/services/website-development/crm-software-development) if your team needs to share leads and follow up.",
      },
      {
        heading: "Pages ready for ad campaigns",
        body: "Many projects are promoted with [Google Ads](/services/digital-marketing/google-adwords-ppc) and [Meta Ads](/services/digital-marketing/meta-ads-lead-generation). We plan the page so that the ad and the page say the same thing, and set up tracking so you can see which campaign brought the enquiry. A matching [project brochure](/services/graphics-designing/pdf-brochure-design) can be designed at the same time.",
      },
      {
        heading: "See a sample project page",
        body: "Our [GreenAxis Residences concept project](/portfolio/greenaxis-real-estate-microsite) shows floor plans, amenities, a map and site-visit booking on one page. It is a sample design, not a client website.",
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
        heading: "Platform and price",
        body: "Most project and builder websites work well on [WordPress](/services/website-development/wordpress-website-development), where your team can update photos, prices and status. Large listing websites may need [PHP development](/services/website-development/php-website-development). Read our guide to [website development cost in India](/blog/website-development-cost-india) to see what changes the price.",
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
        question: "How much does a real estate website cost?",
        answer: `A 5-page website starts from ${STARTER}, and a 6 to 8 page website with custom design starts from ${BUSINESS}. A property listing website with search, filters or user accounts needs a custom quote. See our [pricing](/pricing).`,
      },
      {
        question: "Can we update properties ourselves?",
        answer:
          "Yes. We set up the website so your team can add photos, change prices and mark a property as sold. We show you how at handover.",
      },
      {
        question: "Can you build a website for a single project?",
        answer: "Yes. A single-project website works well for a new launch, with floor plans, amenities, location and a site-visit form.",
      },
      {
        question: "Can enquiries go to our CRM or WhatsApp?",
        answer:
          "Yes. Visitors can message you on WhatsApp, and form enquiries can go to email or to a CRM that allows connections.",
      },
      {
        question: "Do you work with real estate businesses outside Noida?",
        answer: "Yes. We serve Noida, Delhi NCR and all India. Calls, reviews and updates happen online.",
      },
    ],
    cta: "Plan My Property Website",
  },
];

/** Links for the menu, footer and sitemap. */
export const INDUSTRY_LINKS = INDUSTRY_PAGES.map(({ slug, title }) => ({ href: `/industries/${slug}`, label: title }));
