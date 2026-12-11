-- Case study structure (results are real, measured numbers only; empty until filled in).
ALTER TABLE "Project" ADD COLUMN "problem" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Project" ADD COLUMN "solution" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Project" ADD COLUMN "results" TEXT NOT NULL DEFAULT '[]';

-- Reviewer country.
ALTER TABLE "Testimonial" ADD COLUMN "country" TEXT NOT NULL DEFAULT '';

-- Shared rate-limit counters for the public forms.
CREATE TABLE "RateLimit" (
    "key" TEXT NOT NULL PRIMARY KEY,
    "count" INTEGER NOT NULL DEFAULT 0,
    "windowStart" INTEGER NOT NULL
);

-- Remove the starter review drafts (written as examples, never published). Only real reviews belong here.
DELETE FROM "Testimonial" WHERE "id" LIKE 'draft_review_%' AND "published" = false;

-- The homepage lists 8 industries, so the stat says 8 instead of 12+.
UPDATE "SiteSettings" SET "homeStats" = REPLACE("homeStats", '{"label":"Industries Served","value":"12+"}', '{"label":"Industries Served","value":"8"}');
