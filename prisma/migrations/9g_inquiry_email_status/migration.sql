-- Records whether the email about each enquiry was sent, and the page it came from.
-- New empty columns only: existing enquiries keep their data (their email status shows as unknown).
ALTER TABLE "Inquiry" ADD COLUMN "emailStatus" TEXT;
ALTER TABLE "Inquiry" ADD COLUMN "emailError" TEXT;
ALTER TABLE "Inquiry" ADD COLUMN "pageUrl" TEXT;
