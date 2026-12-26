/**
 * Self-initiated website design concepts for fictional brands. These are our own design
 * samples, not client work: no testimonials, results or live demo links belong here.
 * Images live in public/concepts as <slug>-800.webp and <slug>-1600.webp (4:3).
 */
export type DesignConcept = {
  slug: string;
  name: string;
  industry: string;
  description: string;
  alt: string;
};

export const DESIGN_CONCEPTS: DesignConcept[] = [
  {
    slug: "lumera",
    name: "Lumera",
    industry: "Aesthetic Clinic",
    description: "A calm, editorial site with a treatment menu, photo gallery and booking.",
    alt: "Aesthetic clinic website design concept",
  },
  {
    slug: "dental",
    name: "BrightArc",
    industry: "Dental Clinic",
    description: "Treatment cards, clinic timings and an appointment request form.",
    alt: "Dental clinic website design concept",
  },
  {
    slug: "education",
    name: "NorthStar",
    industry: "Coaching Academy",
    description: "Course cards, a weekly schedule and an admission enquiry form.",
    alt: "Coaching academy website design concept",
  },
  {
    slug: "fashion",
    name: "Maison Olive",
    industry: "Fashion Store",
    description: "An editorial hero, product grid and newsletter signup.",
    alt: "Fashion store website design concept",
  },
  {
    slug: "fintech",
    name: "PaisaPilot",
    industry: "Fintech App",
    description: "A feature dashboard, plan cards and a waitlist form.",
    alt: "Fintech app website design concept",
  },
  {
    slug: "gym",
    name: "Forge Athletics",
    industry: "Gym & Fitness",
    description: "Program panels, a class timetable and a free trial form.",
    alt: "Gym and fitness website design concept",
  },
  {
    slug: "logistics",
    name: "SwiftLane",
    industry: "Freight & Logistics",
    description: "A clear service breakdown and a quote request form.",
    alt: "Freight and logistics website design concept",
  },
  {
    slug: "realestate",
    name: "Stonehaven",
    industry: "Real Estate",
    description: "Property search, featured homes and a site visit form.",
    alt: "Real estate website design concept",
  },
  {
    slug: "restaurant",
    name: "Saffron Table",
    industry: "Restaurant",
    description: "A menu, food gallery and table booking form.",
    alt: "Restaurant website design concept",
  },
  {
    slug: "travel",
    name: "Wanderpeak",
    industry: "Travel Company",
    description: "Trip cards, a day-wise itinerary and an enquiry form.",
    alt: "Travel company website design concept",
  },
];

/** Shown on the home page, in this order. */
export const HOME_CONCEPT_SLUGS = ["lumera", "dental", "realestate", "restaurant"];

export const conceptImage = (slug: string, width: 800 | 1600) => `/concepts/${slug}-${width}.webp`;
