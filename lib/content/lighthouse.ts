/**
 * Real Lighthouse 12 lab results for the live home page (https://metawebstudio.in/), shown in the
 * home page SEO section. Each set is the median of 3 runs (by Performance score) on the same day.
 * Re-run and update after the home page changes; never edit these numbers by hand.
 */
export type LighthouseRun = {
  scores: { performance: number; accessibility: number; bestPractices: number; seo: number };
  /** Largest Contentful Paint, seconds */
  lcp: number;
  /** Cumulative Layout Shift */
  cls: number;
  /** Total Blocking Time, milliseconds */
  tbt: number;
};

export const LIGHTHOUSE = {
  url: "metawebstudio.in",
  testedOn: "26 Dec 2026",
  runs: 3,
  desktop: { scores: { performance: 92, accessibility: 97, bestPractices: 100, seo: 92 }, lcp: 0.9, cls: 0.03, tbt: 160 },
  mobile: { scores: { performance: 68, accessibility: 97, bestPractices: 100, seo: 92 }, lcp: 2.9, cls: 0, tbt: 950 },
} satisfies { url: string; testedOn: string; runs: number; desktop: LighthouseRun; mobile: LighthouseRun };
