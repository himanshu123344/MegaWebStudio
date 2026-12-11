-- Honest, solo-freelancer content: no unproven stats, team claims, office address or overseas claims.

-- Site settings: footer text, address (no office claim) and stats that are facts, not unproven numbers.
UPDATE "SiteSettings" SET
  "footerAbout" = 'Meta Web Studio is a one-person web design and development studio in Noida, run by Himanshu Verma. I build fast websites, apps and SEO systems that bring in real leads for businesses across India.',
  "address" = 'Noida, Uttar Pradesh, India',
  "homeStats" = '[{"label":"Industries Served","value":"8"},{"label":"Reply Time","value":"24h"},{"label":"Direct Contact, No Middleman","value":"1:1"},{"label":"Websites From","value":"₹25k"}]';

-- The six featured portfolio pieces are concept designs, not client work.
UPDATE "Project" SET
  "concept" = true,
  "clientName" = NULL,
  "seoTitle" = REPLACE("seoTitle", ' Case Study |', ' Concept |'),
  "seoDesc" = "summary" || ' Concept design by Meta Web Studio.',
  "description" = REPLACE(REPLACE(REPLACE("description",
      '## The challenge', '## The idea'),
      '## Our solution', '## Our approach'),
      '## What we delivered', '## What the concept includes')
WHERE "slug" IN (
  'fintech-expense-dashboard',
  'luxecart-fashion-store',
  'medcore-diagnostics-portal',
  'swiftride-mobility-app',
  'veloce-ev-brand-identity',
  'scalepulse-b2b-growth-engine'
);

-- Blog posts are written by Himanshu, not a team.
UPDATE "BlogPost" SET
  "author" = 'Himanshu Verma',
  "authorRole" = 'Web developer & founder, Meta Web Studio'
WHERE "author" IN ('Meta Web Studio Team', 'MegaWebStudio Team');

UPDATE "BlogPost" SET "sections" = REPLACE("sections", 'our team can run a visibility check for you.', 'I can run a visibility check for you.');

-- Service SEO descriptions that mentioned a team.
UPDATE "Service" SET "seoDesc" = REPLACE("seoDesc", 'Talk to our team today.', 'Talk to me today.');
UPDATE "Service" SET "seoDesc" = REPLACE("seoDesc", 'Talk to our team about your iOS app idea today.', 'Talk to me about your iOS app idea today.');
UPDATE "Service" SET "seoDesc" = REPLACE("seoDesc", 'local SEO from a Noida team.', 'local SEO from Noida.');
UPDATE "ServiceCategory" SET "seoDesc" = REPLACE("seoDesc", 'business web apps built by our Noida team.', 'business web apps built in Noida.');
UPDATE "ServiceCategory" SET "seoDesc" = REPLACE("seoDesc", 'Fast delivery from our Noida design team.', 'Fast delivery from Noida.');
