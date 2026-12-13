-- New prices (INR). Pricing has no admin editor, so plans are matched by category and tier.

-- Websites: new Starter plan, lower prices, redesign is quoted per project.
UPDATE "PricingPlan" SET "order" = 1, "priceINR" = '₹18,000', "priceUSD" = 'On request', "description" = 'A 6 to 8 page website for service businesses, clinics, consultants and startups.'
WHERE "category" = 'Websites' AND "tier" = 'Business Website';
UPDATE "PricingPlan" SET "order" = 2, "priceINR" = '₹30,000', "priceUSD" = 'On request'
WHERE "category" = 'Websites' AND "tier" = 'eCommerce Website';
UPDATE "PricingPlan" SET "order" = 3, "priceINR" = 'Custom quote', "priceUSD" = 'Custom quote'
WHERE "category" = 'Websites' AND "tier" = 'Website Redesign';

-- Ads and social media keep their prices and move to their own tab.
UPDATE "PricingPlan" SET "category" = 'Ads & Social', "order" = 40
WHERE "category" = 'Digital Marketing' AND "tier" = 'Google or Meta Ads Management';
UPDATE "PricingPlan" SET "category" = 'Ads & Social', "order" = 41
WHERE "category" = 'Digital Marketing' AND "tier" = 'Social Media Management';

-- The single SEO plan becomes three.
DELETE FROM "PricingPlan" WHERE "category" = 'Digital Marketing' AND "tier" = 'SEO';

INSERT OR IGNORE INTO "PricingPlan" ("id", "category", "tier", "priceINR", "priceUSD", "description", "features", "isPopular", "order") VALUES
('plan_web_starter', 'Websites', 'Starter', '₹8,000', 'On request', 'A simple 5-page website to get your business online.', '["5-page responsive website","Contact form","Basic SEO","Google Analytics","30 days support"]', 0, 0),
('plan_seo_starter', 'Digital Marketing', 'SEO Starter', '₹8,000/mo', 'On request', 'The basics done properly, for a small website starting with SEO.', '["SEO audit","On-page SEO","Monthly report"]', 0, 30),
('plan_seo_growth', 'Digital Marketing', 'Growth', '₹18,000/mo', 'On request', 'Regular content and link building, for businesses that want to build visibility on Google.', '["Everything in SEO Starter","Content plan","Link building","Local SEO"]', 1, 31),
('plan_seo_enterprise', 'Digital Marketing', 'Enterprise', '₹35,000/mo', 'On request', 'Wider SEO work for larger websites and online stores.', '["Everything in Growth","Technical SEO fixes","eCommerce SEO","AI SEO and GEO"]', 0, 32);

-- Home page: "Websites From" (hero badge and stats strip).
UPDATE "SiteSettings" SET "homeStats" = (
  SELECT json_group_array(json(CASE WHEN json_extract(s.value, '$.label') = 'Websites From' THEN json_set(s.value, '$.value', '₹8,000') ELSE s.value END))
  FROM json_each("SiteSettings"."homeStats") AS s
)
WHERE json_valid("homeStats") AND "homeStats" LIKE '%Websites From%';

-- Offer banner: show the dates the offer is valid (15 to 31 December), while the banner itself stays visible before that.
UPDATE "SiteSettings" SET "offer" = json_set("offer", '$.validFrom', '2026-12-15')
WHERE json_valid("offer") AND json_extract("offer", '$.endDate') = '2026-12-31';

-- Blog guide: our own starting prices.
UPDATE "BlogPost" SET
  "sections" = REPLACE(REPLACE(REPLACE("sections", '₹60,000', '₹30,000'), '₹25,000', '₹18,000'), '5 to 8 pages', '6 to 8 pages'),
  "seoDesc" = REPLACE("seoDesc", '₹60,000', '₹30,000')
WHERE "slug" = 'ecommerce-website-development-cost-india';

-- Fallback FAQs stored with the services (the pages read lib/content/services.ts first).
UPDATE "Service" SET "faqs" = REPLACE("faqs", 'Redesigns start from around ₹20,000. You get a fixed quote', 'Every redesign is different, so you get a custom quote') WHERE "slug" = 'website-redesigning';
UPDATE "Service" SET "faqs" = REPLACE("faqs", '₹60,000', '₹30,000') WHERE "slug" = 'ecommerce-website-development';
UPDATE "Service" SET "faqs" = REPLACE("faqs", '₹15,000, covering audit, on-page work, a content plan, link building and a monthly report', '₹8,000, covering an audit, on-page work and a monthly report') WHERE "slug" = 'search-engine-optimization';
