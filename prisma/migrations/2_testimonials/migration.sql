-- CreateTable
CREATE TABLE "Testimonial" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT '',
    "company" TEXT NOT NULL DEFAULT '',
    "quote" TEXT NOT NULL,
    "rating" INTEGER NOT NULL DEFAULT 5,
    "source" TEXT NOT NULL DEFAULT 'DIRECT',
    "sourceUrl" TEXT,
    "highlight" TEXT NOT NULL DEFAULT '',
    "avatarUrl" TEXT,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE INDEX "Testimonial_published_order_idx" ON "Testimonial"("published", "order");

-- Draft reviews to edit in Admin > Reviews. They stay hidden (published = false)
-- until a real client's name and feedback replace the placeholders.
INSERT INTO "Testimonial" ("id", "name", "role", "company", "quote", "rating", "source", "highlight", "featured", "published", "order", "createdAt", "updatedAt") VALUES
('draft_review_1', '[Client name]', 'Owner', '[Business name]', 'Our old website looked outdated and hardly brought any enquiries. MetaWebStudio redesigned it from scratch, made it fast on mobile and set up WhatsApp and call buttons on every page. Within a few weeks we started getting enquiries directly from Google. The team explained every step and delivered on the date they promised.', 5, 'GOOGLE', 'Business website + local SEO', true, false, 1, strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'), strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now')),
('draft_review_2', '[Client name]', 'Founder', '[Brand name]', 'They built our online store with Razorpay, COD and shipping all connected. Adding products is simple and checkout works smoothly on phones. Support after launch has been quick every time we needed help.', 5, 'GOOGLE', 'eCommerce store', false, false, 2, strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'), strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now')),
('draft_review_3', '[Client name]', 'Director', '[Company name]', 'Clear monthly reports, honest advice and steady growth. Our Google Business Profile and service pages now show up for the searches our customers actually make in Noida and Delhi NCR.', 5, 'GOOGLE', 'SEO & Google Business Profile', false, false, 3, strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'), strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now')),
('draft_review_4', '[Client name]', 'Co-founder', '[Startup name]', 'From wireframes to the Play Store and App Store, the process was organised and transparent. We saw working builds every week, so there were no surprises at launch.', 5, 'LINKEDIN', 'Android & iOS app', false, false, 4, strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'), strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now')),
('draft_review_5', '[Client name]', 'Managing Partner', '[Firm name]', 'They gave our firm a logo, brand colours and a website that finally look as professional as our work. Two rounds of revisions were included and they listened to every comment.', 5, 'DIRECT', 'Branding + website', false, false, 5, strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'), strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now')),
('draft_review_6', '[Client name]', 'Marketing Head', '[Company name]', 'Our Google Ads were spending money without results. MetaWebStudio rebuilt the campaigns and landing pages, set up proper lead tracking and now we know exactly which ads bring customers. Communication on WhatsApp is fast and to the point.', 5, 'GOOGLE', 'Google Ads + landing pages', true, false, 6, strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'), strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'));
