-- AlterTable
ALTER TABLE "Project" ADD COLUMN "concept" BOOLEAN NOT NULL DEFAULT false;

-- Concept projects: our own sample designs, labelled "Concept design" on the site.
-- INSERT OR IGNORE keeps any project that already uses the same slug.
INSERT OR IGNORE INTO "Project" ("id", "slug", "title", "category", "clientName", "summary", "description", "technologies", "imageUrl", "liveUrl", "featured", "concept", "order", "seoTitle", "seoDesc", "createdAt", "updatedAt") VALUES
('concept_1', 'brightsmile-dental-clinic-website', 'BrightSmile Dental: A Clinic Website With Online Booking', 'Website Design', NULL, 'A calm, trustworthy clinic website where patients can see treatments, meet the doctors and book an appointment in under a minute.', '## The idea

Most patients choose a dentist on their phone, often after searching "dentist near me". They want to know three things quickly: is this clinic trustworthy, what does a treatment cost, and how do I book.

## Our approach

We designed a light, clean layout with soft blues and real-feeling photography. The booking button stays visible on every page, and the booking form asks only for name, phone, treatment and a preferred time. Each treatment has its own page so it can rank on Google for searches like "root canal in Noida".

## What the design includes

- Home page with clinic highlights, doctors and patient-friendly FAQs
- Separate pages for each treatment, with process and price range
- Online appointment form with WhatsApp and call options
- Doctor profiles with qualifications and experience
- Google Maps, clinic hours and Google Business Profile links
- Local SEO structure and schema for a medical clinic

**Services:** Website design, web development, local SEO', '["Next.js","Tailwind CSS","Booking form","Local SEO"]', '/images/projects/brightsmile-dental-clinic-website.jpg', NULL, false, true, 20, 'Dental Clinic Website Design Concept | MetaWebStudio', 'A concept website for a dental clinic with online appointment booking, treatment pages, doctor profiles and WhatsApp enquiries. Designed by MetaWebStudio.', strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'), strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now')),
('concept_2', 'greenaxis-real-estate-microsite', 'GreenAxis Residences: A Real Estate Microsite for Site-Visit Leads', 'Website Design', NULL, 'A fast project microsite that shows floor plans, amenities and location, and turns visitors into site-visit bookings.', '## The idea

Home buyers compare many projects online before they visit one. A project website has a few seconds to show the lifestyle, the location and the price range, and then make it easy to ask for details.

## Our approach

We designed a full-screen hero with the project render, a sticky "Book a site visit" button and a short enquiry form that works well with Google and Meta ad campaigns. Floor plans, amenities and connectivity are shown in simple tabs so visitors find answers without scrolling forever.

## What the design includes

- Hero with project highlights and RERA number placeholder
- Floor plans and configuration tabs (2 BHK, 3 BHK, 4 BHK)
- Amenities gallery and location advantages with map
- Price list and brochure download behind a short form
- Site-visit booking with WhatsApp follow-up
- Lead tracking ready for Google Ads and Meta Ads

**Services:** Landing page design, development, lead tracking', '["Next.js","Tailwind CSS","Lead forms","GA4"]', '/images/projects/greenaxis-real-estate-microsite.jpg', NULL, false, true, 21, 'Real Estate Project Website Design Concept | MetaWebStudio', 'A concept real estate microsite with floor plans, price list requests, amenities, location map and site-visit booking. Designed by MetaWebStudio.', strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'), strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now')),
('concept_3', 'spice-trail-restaurant-ordering', 'Spice Trail Kitchen: A Restaurant Website With Direct Online Ordering', 'Ecommerce', NULL, 'A mouth-watering restaurant website with a mobile menu, direct online ordering and table booking, without heavy app commissions.', '## The idea

Restaurants pay high commissions on delivery apps. A good website lets regular customers order directly, see the full menu and book a table, while the restaurant keeps more of every order.

## Our approach

We designed a warm, photo-led layout that works best on phones. The menu loads fast with categories and veg/non-veg filters, the cart stays one tap away, and checkout supports UPI, cards and cash on delivery.

## What the design includes

- Mobile-first menu with categories, filters and dish photos
- Cart and checkout with UPI, card and COD options
- Table reservation form with date, time and guests
- Offers banner and combo deals section
- Order notifications on WhatsApp and email
- Google Business Profile and Maps integration

**Services:** eCommerce design and development', '["Next.js","Razorpay","UPI","WhatsApp alerts"]', '/images/projects/spice-trail-restaurant-ordering.jpg', NULL, false, true, 22, 'Restaurant Website and Online Ordering Concept | MetaWebStudio', 'A concept restaurant website with a mobile menu, direct online ordering, table reservations and UPI payments. Designed by MetaWebStudio.', strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'), strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now')),
('concept_4', 'scholarpath-coaching-institute', 'ScholarPath Academy: A Coaching Institute Website That Fills Batches', 'WordPress', NULL, 'An easy-to-update institute website with course pages, batch timings and demo-class enquiries that parents and students trust.', '## The idea

Parents and students compare institutes on courses, faculty, batch timings and fees. The institute team also needs to update batches and announcements themselves, without calling a developer.

## Our approach

We designed the site on WordPress with a simple admin, so new batches, notices and blog posts can be added in minutes. Every course page ends with a clear "Book a free demo class" form, and the design uses bold colours that feel energetic but professional.

## What the design includes

- Course pages with syllabus, duration, batch timings and fees
- Faculty profiles and a results section the team can update
- Free demo-class booking form with WhatsApp follow-up
- Notice board and blog for exam updates
- Easy WordPress admin for batches and announcements
- SEO setup for searches like "coaching classes near me"

**Services:** WordPress design and development, SEO', '["WordPress","Elementor","Contact forms","Yoast SEO"]', '/images/projects/scholarpath-coaching-institute.jpg', NULL, false, true, 23, 'Coaching Institute Website Design Concept | MetaWebStudio', 'A concept website for a coaching institute with course pages, batch timings, faculty profiles, results and demo-class enquiries. Designed by MetaWebStudio.', strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'), strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now')),
('concept_5', 'ledgerwise-ca-firm-website', 'LedgerWise & Co.: A Professional Website for a CA Firm', 'Website Design', NULL, 'A clean, credible website for a chartered accountancy firm with clear service pages for GST, tax, audit and company registration.', '## The idea

Business owners looking for a CA want someone reliable and easy to reach. They search for specific needs like "GST registration" or "company registration in Noida", so each service needs a clear page of its own.

## Our approach

We designed a calm navy and white layout with plenty of white space, clear service icons and short answers to common questions. A "Book a consultation" button and WhatsApp link stay visible, and a simple document checklist on each service page reduces back-and-forth with clients.

## What the design includes

- Service pages for GST, income tax, audit, payroll and company registration
- Document checklist on each service page
- Consultation booking form and WhatsApp contact
- Team profiles with qualifications
- Knowledge blog for tax deadlines and updates
- Professional-service schema and local SEO

**Services:** Website design, web development, SEO content', '["Next.js","Tailwind CSS","Schema markup","Local SEO"]', '/images/projects/ledgerwise-ca-firm-website.jpg', NULL, false, true, 24, 'CA Firm Website Design Concept | MetaWebStudio', 'A concept website for a chartered accountancy firm with service pages for GST, income tax, audit and company registration. Designed by MetaWebStudio.', strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'), strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now')),
('concept_6', 'fitforge-gym-app', 'FitForge: A Gym Membership and Class Booking App', 'Mobile Apps', NULL, 'A bold, motivating gym app for memberships, class booking, workout plans and progress tracking on Android and iOS.', '## The idea

Gym members want to book classes, renew memberships and follow their workout plan from their phone. Gym owners want fewer calls at the front desk and better member retention.

## Our approach

We designed a dark, energetic interface with large touch targets and clear progress visuals. The home screen shows today''s workout and upcoming classes, booking takes two taps, and membership renewal works with UPI. A simple admin panel lets the gym manage classes and trainers.

## What the design includes

- Member home with today''s workout and upcoming classes
- Class schedule and two-tap booking
- Membership plans and renewal with UPI and cards
- Workout plans, streaks and progress charts
- Push notifications for classes and renewals
- Admin panel for classes, trainers and members

**Services:** Mobile app design and development (Android and iOS)', '["React Native","Firebase","Razorpay","Push notifications"]', '/images/projects/fitforge-gym-app.jpg', NULL, false, true, 25, 'Gym App Design Concept for Android and iOS | MetaWebStudio', 'A concept Android and iOS app for gyms with memberships, class booking, workout plans, progress tracking and payments. Designed by MetaWebStudio.', strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'), strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now'));
