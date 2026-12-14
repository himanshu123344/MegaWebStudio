/**
 * Public copy that replaces what the database holds, matched by slug. It goes live with a deploy and needs no
 * database change. Text set here cannot be changed from /admin: remove the entry first.
 */
type ProjectCopy = { summary?: string; description?: string; seoTitle?: string; seoDesc?: string };

export const PROJECT_SEO: Record<string, ProjectCopy> = {
  "luxecart-fashion-store": {
    seoTitle: "LuxeCart Fashion eCommerce Concept | Meta Web Studio",
    seoDesc: "A fashion online store with mobile-first design, smooth checkout and fast product browsing. Concept project by Meta Web Studio.",
  },
  "medcore-diagnostics-portal": {
    seoTitle: "MedCore Diagnostics Portal Concept | Meta Web Studio",
    seoDesc: "A diagnostics centre website and patient portal for test booking, reports and service information. Concept project by Meta Web Studio.",
  },
  "swiftride-mobility-app": {
    seoTitle: "SwiftRide Mobility App Concept | Meta Web Studio",
    seoDesc: "A ride-booking mobile app with live tracking, simple booking and secure payments. Concept project by Meta Web Studio.",
  },
  "veloce-ev-brand-identity": {
    seoTitle: "Veloce EV Brand Identity Concept | Meta Web Studio",
    seoDesc: "A brand identity for an electric vehicle company: logo, colours, typography and marketing materials. Concept project by Meta Web Studio.",
  },
  "fintech-expense-dashboard": {
    seoTitle: "Fintech Expense Dashboard Concept | Meta Web Studio",
    seoDesc: "An expense-tracking web platform with clear dashboards, secure login and fast pages. Concept project by Meta Web Studio.",
  },
  "brightsmile-dental-clinic-website": {
    seoTitle: "Dental Clinic Website Design Concept | Meta Web Studio",
    seoDesc: "A dental clinic website with appointment booking, treatment pages and doctor profiles. Concept project by Meta Web Studio.",
  },
  "greenaxis-real-estate-microsite": {
    seoTitle: "Real Estate Microsite Design Concept | Meta Web Studio",
    seoDesc: "A real estate microsite with floor plans, amenities, location map and site-visit booking. Concept project by Meta Web Studio.",
  },
  "spice-trail-restaurant-ordering": {
    seoTitle: "Restaurant Ordering Website Concept | Meta Web Studio",
    seoDesc: "A restaurant website with a mobile menu, online ordering, table booking and UPI payments. Concept project by Meta Web Studio.",
  },
  "scholarpath-coaching-institute": {
    seoTitle: "Coaching Institute Website Concept | Meta Web Studio",
    seoDesc: "A coaching institute website with course pages, batch timings, faculty profiles and demo-class enquiries. Concept project by Meta Web Studio.",
  },
  "ledgerwise-ca-firm-website": {
    seoTitle: "CA Firm Website Design Concept | Meta Web Studio",
    seoDesc: "A chartered accountancy firm website with pages for GST, income tax, audit and company registration. Concept project by Meta Web Studio.",
  },
  "fitforge-gym-app": {
    seoTitle: "Gym App Design Concept | Meta Web Studio",
    seoDesc: "A gym app for Android and iOS with memberships, class booking, workout plans and progress tracking. Concept project by Meta Web Studio.",
  },
  "scalepulse-b2b-growth-engine": {
    summary: "A concept for a B2B lead generation setup that combines a website, SEO and Google Ads.",
    seoDesc: "A concept for a B2B lead generation setup that combines a website, SEO and Google Ads. Concept project by Meta Web Studio.",
    description: `## The idea

B2B buyers research for a long time before enquiring. ScalePulse is an imagined B2B company that needs a website and marketing system to earn trust and capture serious leads.

## Our approach

We planned a focused website with service and industry pages, in-depth content for search, and Google Ads on high-intent keywords, with conversion tracking and a lead follow-up routine.

## What the concept includes

- Service and industry landing pages
- Technical SEO and content plan
- Google Ads search campaigns
- Lead form and call tracking
- Monthly performance reporting

**Services:** Website, SEO, Google Ads, lead tracking`,
  },
};
