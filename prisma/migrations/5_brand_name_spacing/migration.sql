-- Brand name is written with spaces: "MetaWebStudio" -> "Meta Web Studio".
-- REPLACE is case-sensitive, so lowercase domains and emails (metawebstudio.in) are left alone.
UPDATE "SiteSettings" SET
  "siteName" = REPLACE("siteName", 'MetaWebStudio', 'Meta Web Studio'),
  "tagline" = REPLACE("tagline", 'MetaWebStudio', 'Meta Web Studio'),
  "footerAbout" = REPLACE("footerAbout", 'MetaWebStudio', 'Meta Web Studio');

UPDATE "BlogPost" SET
  "title" = REPLACE("title", 'MetaWebStudio', 'Meta Web Studio'),
  "excerpt" = REPLACE("excerpt", 'MetaWebStudio', 'Meta Web Studio'),
  "sections" = REPLACE("sections", 'MetaWebStudio', 'Meta Web Studio'),
  "author" = REPLACE("author", 'MetaWebStudio', 'Meta Web Studio'),
  "seoTitle" = REPLACE("seoTitle", 'MetaWebStudio', 'Meta Web Studio'),
  "seoDesc" = REPLACE("seoDesc", 'MetaWebStudio', 'Meta Web Studio');

UPDATE "Project" SET
  "title" = REPLACE("title", 'MetaWebStudio', 'Meta Web Studio'),
  "summary" = REPLACE("summary", 'MetaWebStudio', 'Meta Web Studio'),
  "description" = REPLACE("description", 'MetaWebStudio', 'Meta Web Studio'),
  "seoTitle" = REPLACE("seoTitle", 'MetaWebStudio', 'Meta Web Studio'),
  "seoDesc" = REPLACE("seoDesc", 'MetaWebStudio', 'Meta Web Studio');

UPDATE "ServiceCategory" SET
  "shortDesc" = REPLACE("shortDesc", 'MetaWebStudio', 'Meta Web Studio'),
  "seoTitle" = REPLACE("seoTitle", 'MetaWebStudio', 'Meta Web Studio'),
  "seoDesc" = REPLACE("seoDesc", 'MetaWebStudio', 'Meta Web Studio');

UPDATE "Service" SET
  "heroTitle" = REPLACE("heroTitle", 'MetaWebStudio', 'Meta Web Studio'),
  "heroDesc" = REPLACE("heroDesc", 'MetaWebStudio', 'Meta Web Studio'),
  "introContent" = REPLACE("introContent", 'MetaWebStudio', 'Meta Web Studio'),
  "faqs" = REPLACE("faqs", 'MetaWebStudio', 'Meta Web Studio'),
  "seoTitle" = REPLACE("seoTitle", 'MetaWebStudio', 'Meta Web Studio'),
  "seoDesc" = REPLACE("seoDesc", 'MetaWebStudio', 'Meta Web Studio');

UPDATE "Testimonial" SET "quote" = REPLACE("quote", 'MetaWebStudio', 'Meta Web Studio');

UPDATE "AdminUser" SET "name" = REPLACE("name", 'MetaWebStudio', 'Meta Web Studio');

-- Keep these titles within 60 characters now that the name is longer.
UPDATE "Project" SET "seoTitle" = 'LuxeCart Fashion eCommerce Case Study | Meta Web Studio' WHERE "seoTitle" = 'LuxeCart Fashion eCommerce Store Case Study | Meta Web Studio';
UPDATE "Project" SET "seoTitle" = 'Restaurant Ordering Website Concept | Meta Web Studio' WHERE "seoTitle" = 'Restaurant Website & Online Ordering Concept | Meta Web Studio';
UPDATE "BlogPost" SET "seoTitle" = 'eCommerce Website Cost in India (2026) | Meta Web Studio' WHERE "seoTitle" = 'eCommerce Website Development Cost in India | Meta Web Studio';
