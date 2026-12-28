-- Rich text blog editor. New columns only: existing posts keep their sections and look the same until saved again.
ALTER TABLE "BlogPost" ADD COLUMN "contentHtml" TEXT;
ALTER TABLE "BlogPost" ADD COLUMN "tags" TEXT NOT NULL DEFAULT '';
ALTER TABLE "BlogPost" ADD COLUMN "coverAlt" TEXT;
