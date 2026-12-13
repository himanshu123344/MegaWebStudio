export const INQUIRY_STATUSES = ["NEW", "CONTACTED", "QUALIFIED", "WON", "LOST"] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export const BUDGET_OPTIONS = [
  "Under ₹15,000",
  "₹15,000 - ₹25,000 / $200 - $300",
  "₹25,000 - ₹50,000 / $300 - $600",
  "₹50,000 - ₹1,50,000 / $600 - $1,800",
  "₹1,50,000+ / $1,800+",
  "Not sure yet",
];
