export const INQUIRY_STATUSES = ["NEW", "CONTACTED", "QUALIFIED", "WON", "LOST"] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

/**
 * Budget choices on the contact form, named after the plans on /pricing. No amounts here: prices are shown only
 * on the pricing page. Enquiries sent before this change keep the old text.
 */
export const BUDGET_OPTIONS = [
  "Not sure yet",
  "Starter plan",
  "Business Website plan",
  "eCommerce Website plan",
  "Monthly SEO or ads plan",
  "Custom project (app, CRM or larger build)",
];
