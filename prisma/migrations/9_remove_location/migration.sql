-- The site no longer shows any address or city: titles, descriptions and copy say India, or no place at all.

UPDATE "SiteSettings" SET "address" = '';

UPDATE "SiteSettings" SET
  "tagline" = REPLACE("tagline", 'digital marketing in Noida.', 'digital marketing for growing businesses.'),
  "footerAbout" = REPLACE("footerAbout", 'development studio in Noida, run by', 'development studio run by');

UPDATE "SiteSettings" SET
  "tagline" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("tagline", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "tagline" LIKE '%Noida%';

UPDATE "SiteSettings" SET
  "footerAbout" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("footerAbout", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "footerAbout" LIKE '%Noida%';

UPDATE "ServiceCategory" SET
  "title" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("title", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "title" LIKE '%Noida%';

UPDATE "ServiceCategory" SET
  "shortDesc" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("shortDesc", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "shortDesc" LIKE '%Noida%';

UPDATE "ServiceCategory" SET
  "seoTitle" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("seoTitle", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "seoTitle" LIKE '%Noida%';

UPDATE "ServiceCategory" SET
  "seoDesc" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("seoDesc", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "seoDesc" LIKE '%Noida%';

UPDATE "Service" SET
  "title" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("title", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "title" LIKE '%Noida%';

UPDATE "Service" SET
  "heroTitle" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("heroTitle", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "heroTitle" LIKE '%Noida%';

UPDATE "Service" SET
  "heroDesc" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("heroDesc", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "heroDesc" LIKE '%Noida%';

UPDATE "Service" SET
  "introContent" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("introContent", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "introContent" LIKE '%Noida%';

UPDATE "Service" SET
  "features" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("features", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "features" LIKE '%Noida%';

UPDATE "Service" SET
  "benefits" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("benefits", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "benefits" LIKE '%Noida%';

UPDATE "Service" SET
  "processSteps" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("processSteps", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "processSteps" LIKE '%Noida%';

UPDATE "Service" SET
  "technologies" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("technologies", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "technologies" LIKE '%Noida%';

UPDATE "Service" SET
  "faqs" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("faqs", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "faqs" LIKE '%Noida%';

UPDATE "Service" SET
  "seoTitle" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("seoTitle", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "seoTitle" LIKE '%Noida%';

UPDATE "Service" SET
  "seoDesc" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("seoDesc", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "seoDesc" LIKE '%Noida%';

UPDATE "BlogPost" SET
  "title" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("title", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "title" LIKE '%Noida%';

UPDATE "BlogPost" SET
  "excerpt" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("excerpt", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "excerpt" LIKE '%Noida%';

UPDATE "BlogPost" SET
  "sections" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("sections", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "sections" LIKE '%Noida%';

UPDATE "BlogPost" SET
  "category" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("category", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "category" LIKE '%Noida%';

UPDATE "BlogPost" SET
  "author" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("author", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "author" LIKE '%Noida%';

UPDATE "BlogPost" SET
  "authorRole" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("authorRole", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "authorRole" LIKE '%Noida%';

UPDATE "BlogPost" SET
  "readTime" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("readTime", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "readTime" LIKE '%Noida%';

UPDATE "BlogPost" SET
  "seoTitle" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("seoTitle", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "seoTitle" LIKE '%Noida%';

UPDATE "BlogPost" SET
  "seoDesc" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("seoDesc", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "seoDesc" LIKE '%Noida%';

UPDATE "Project" SET
  "title" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("title", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "title" LIKE '%Noida%';

UPDATE "Project" SET
  "category" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("category", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "category" LIKE '%Noida%';

UPDATE "Project" SET
  "clientName" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("clientName", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "clientName" LIKE '%Noida%';

UPDATE "Project" SET
  "summary" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("summary", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "summary" LIKE '%Noida%';

UPDATE "Project" SET
  "description" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("description", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "description" LIKE '%Noida%';

UPDATE "Project" SET
  "technologies" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("technologies", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "technologies" LIKE '%Noida%';

UPDATE "Project" SET
  "problem" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("problem", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "problem" LIKE '%Noida%';

UPDATE "Project" SET
  "solution" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("solution", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "solution" LIKE '%Noida%';

UPDATE "Project" SET
  "results" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("results", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "results" LIKE '%Noida%';

UPDATE "Project" SET
  "seoTitle" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("seoTitle", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "seoTitle" LIKE '%Noida%';

UPDATE "Project" SET
  "seoDesc" = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE("seoDesc", ' from our Noida studio', ''), ' from our Noida team', ''), 'root canal in Noida', 'root canal near me'), 'company registration in Noida', 'company registration online'), 'web design agency in Noida that', 'web design studio that'), 'best web design company in Noida', 'best web design company for clinics'), ' in Noida and Delhi NCR', ' in India'), ' in Noida, Uttar Pradesh', ' in India'), ' built in Noida', ''), ' in Noida', ' in India'), ' from Noida', ''), ', Noida', ''), ' Noida', '')
WHERE "seoDesc" LIKE '%Noida%';
