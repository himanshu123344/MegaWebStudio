-- The owner's personal name is no longer shown on the site.
UPDATE "SiteSettings" SET "footerAbout" = REPLACE(REPLACE("footerAbout", ' run by Himanshu Verma', ''), 'Himanshu Verma', 'Meta Web Studio')
WHERE "footerAbout" LIKE '%Himanshu%';

UPDATE "BlogPost" SET "author" = 'Meta Web Studio', "authorRole" = 'Independent web studio'
WHERE "author" LIKE '%Himanshu%';

-- "Website development company" is now the home page's keyword; this page targets the services wording.
UPDATE "ServiceCategory" SET "seoTitle" = 'Website Development Services in India | Meta Web Studio'
WHERE "slug" = 'website-development' AND "seoTitle" = 'Website Development Company in India | Meta Web Studio';
