/**
 * Real, live websites shown in the "Live website projects" section of /portfolio.
 *
 * Add a project only when `role` is confirmed by the site owner. Keep it factual: no results,
 * numbers, testimonials or "our client" wording. `image` is a real screenshot of the live site.
 */
export type LiveProject = {
  name: string;
  url: string;
  category: string;
  platform: string[];
  description: string;
  role: string;
  image: string;
};

export const LIVE_PROJECTS: LiveProject[] = [
  {
    name: "Intactfin & Insurance Marketing",
    url: "https://intactmywealth.com/",
    category: "Finance and insurance",
    platform: ["WordPress"],
    description:
      "Website for a financial services firm, presenting financial planning, insurance, mutual funds and loans, with quote and WhatsApp contact options.",
    role: "Elementor page design",
    image: "/images/projects/live/intactfin.jpg",
  },
  {
    name: "Atya Hotels",
    url: "https://atyahotels.com/",
    category: "Hotels and hospitality",
    platform: ["WordPress", "Elementor"],
    description: "Website for a hotel group, with hotel pages, a gallery, a blog and booking and enquiry forms.",
    role: "WordPress development with an agency",
    image: "/images/projects/live/atya-hotels.jpg",
  },
  {
    name: "TAAL+ Complete Healthcare",
    url: "https://taalhealthcare.com/",
    category: "Healthcare",
    platform: ["WordPress", "Elementor"],
    description:
      "Website for a healthcare provider in Pune, with service pages, appointment booking, online medicine ordering and a blog.",
    role: "Speed and bug fixes",
    image: "/images/projects/live/taal-healthcare.jpg",
  },
  {
    name: "SwiftAssist",
    url: "https://swiftassistusa.com/",
    category: "Concierge and delivery (USA)",
    platform: ["WordPress", "Elementor"],
    description: "Website for a Houston concierge and delivery company, with service pages and a service request form.",
    role: "Full design and development with an agency",
    image: "/images/projects/live/swiftassist.jpg",
  },
  {
    name: "Sarveshwari Engineers",
    url: "https://sarveshwari.com/",
    category: "Manufacturing and export",
    platform: ["WordPress", "Elementor"],
    description:
      "Website for a maker of tyre service tools, with product categories, quote request forms and a downloadable catalogue.",
    role: "WordPress development with an agency",
    image: "/images/projects/live/sarveshwari.jpg",
  },
];
