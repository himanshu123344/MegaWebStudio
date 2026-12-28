-- Adds a role to each admin login: ADMIN (full access) or HR (only the HR tab and HR APIs).
-- A new column with a default only: existing logins keep their data and become ADMIN.
ALTER TABLE "AdminUser" ADD COLUMN "role" TEXT NOT NULL DEFAULT 'ADMIN';
