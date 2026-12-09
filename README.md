# MetaWebStudio

Marketing website and admin panel for MetaWebStudio, a digital agency. Built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS 4** and **Prisma 7** on SQLite.

## Features

- **Public website** with a shared header and footer: home, about, services (5 categories / 18 service pages), portfolio and case studies, pricing (INR/USD), blog, contact, privacy policy and terms.
- **SEO**: per-page titles, descriptions and canonical URLs, Open Graph tags, JSON-LD (Organization, Service, FAQ, BlogPosting, Breadcrumbs), `sitemap.xml` and `robots.txt`.
- **Contact form** saved to the database, with validation, a spam honeypot and rate limiting.
- **Admin panel** at `/admin`:
  - Dashboard with counts and the latest inquiries
  - Inquiries: status pipeline (New → Contacted → Qualified → Won/Lost), internal notes, CSV export
  - Blog: create, edit, draft/publish, delete
  - Portfolio: create, edit, delete, choose what appears on the homepage
  - Settings: business details, social links, homepage statistics
- Saving in the admin panel refreshes the public pages automatically.

## Getting started

```bash
cp .env.example .env        # then fill in the values
npm install                 # also runs `prisma generate`
npm run db:migrate          # create/update the database tables
npm run db:seed             # services, pricing, sample content and the admin user
npm run dev
```

Open http://localhost:3000. The admin panel is at http://localhost:3000/admin. Sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env`.

> If your shell sets `NODE_ENV=production`, use `npm install --include=dev`, or npm will skip the build tools.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Local: `file:./dev.db` · Production: `libsql://<db>.turso.io` |
| `DATABASE_AUTH_TOKEN` | Turso token (production only) |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used for canonical links, sitemap and Open Graph tags |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Admin account created by the seed. Re-running the seed resets the password to this value. |
| `ADMIN_SECRET` | Random string of at least 32 characters that signs the admin session cookie |
| `NOTIFY_EMAIL` | Address that receives an email for every new contact-form inquiry |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Outgoing mail server. For Gmail use `smtp.gmail.com`, port `465`, and an [App Password](https://myaccount.google.com/apppasswords) as `SMTP_PASS`. If these are empty, inquiries are still saved, but no email is sent. |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript checks |
| `npm run db:migrate` | Apply migrations (`prisma migrate deploy`) |
| `npm run db:migrate:dev` | Create a new migration after editing `prisma/schema.prisma` |
| `npm run db:seed` | Seed or refresh base data |
| `npm run db:studio` | Browse the database in Prisma Studio |

## Project structure

```
app/
  (site)/            public pages, sharing one layout (Navbar + Footer)
  admin/             admin panel (login + dashboard tabs)
  api/               route handlers: inquiries, blogs, projects, admin auth & settings
  components/        shared UI (Navbar, Footer, cards, JSON-LD, ...)
lib/                 Prisma client, auth, validation and data helpers
prisma/              schema, migrations and seed
```

## Deployment

The app talks to the database through Prisma's **libSQL adapter**:

- Locally it uses the SQLite file `dev.db`.
- In production it uses a hosted **Turso** database.

Hosting is **Netlify**. See **[DEPLOY.md](DEPLOY.md)** for the step-by-step guide covering GitHub, Turso, Netlify environment variables, domain and Search Console.

- `npm run db:migrate:remote` applies migrations to Turso, because `prisma migrate` only works with local files.
- Hosted builds stop with a clear error if `NEXT_PUBLIC_SITE_URL`, `DATABASE_URL`, `DATABASE_AUTH_TOKEN` or `ADMIN_SECRET` are missing or wrong.
