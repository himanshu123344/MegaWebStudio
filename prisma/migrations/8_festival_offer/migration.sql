-- Festival / limited-time offer, edited in Admin > Settings. JSON, "{}" means no offer.
ALTER TABLE "SiteSettings" ADD COLUMN "offer" TEXT NOT NULL DEFAULT '{}';
