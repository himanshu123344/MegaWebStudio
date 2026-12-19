# Deploy guide — Netlify + Turso + your domain

Live setup:

- **Hosting:** Netlify (Next.js runtime, free SSL, CDN)
- **Database:** Turso (hosted SQLite / libSQL)
- **Email:** Gmail SMTP (App Password)

Locally nothing changes: `npm run dev` keeps using `dev.db`.

---

## 0. Before going live — content check

Open `/admin` → **Settings** and confirm everything is real:

- [ ] Service area text ("Serving Noida, Delhi NCR and all India"; there is no office address)
- [ ] Phone, WhatsApp, email
- [ ] Social links (currently placeholders like `https://linkedin.com`)
- [ ] Homepage statistics (150+ projects, etc.)

Also replace sample content with real work where you can:

- Portfolio projects (Admin → Portfolio)
- Testimonials (`app/components/home-data.ts`)
- Footer payment badges (`app/components/Footer.tsx`)

---

## 1. Push the code to GitHub

1. Create an **empty private repository** on GitHub, e.g. `megawebstudio` (no README).
2. In the project folder (PowerShell):

```powershell
git add -A
git status          # make sure .env and dev.db are NOT listed
git commit -m "MegaWebStudio website"
git branch -M main
git remote add origin https://github.com/<your-username>/megawebstudio.git
git push -u origin main
```

`.env` (passwords) and `*.db` (local database) are in `.gitignore`, so they are never uploaded.

---

## 2. Create the Turso database

1. Sign up at **turso.tech** (free plan).
2. **Create Database** → name `megawebstudio`. Choose the region closest to your visitors (e.g. Mumbai/Singapore if offered).
3. Copy the **Database URL**. It looks like `libsql://megawebstudio-<you>.turso.io`.
4. Create a **database token** (Read & Write) and copy it.

## 3. Create the tables and base data in Turso (one time, from your PC)

Use a **new PowerShell window**, so these values don't stay in your normal terminal:

```powershell
cd d:\project\megawebstudio
$env:DATABASE_URL        = "libsql://megawebstudio-<you>.turso.io"
$env:DATABASE_AUTH_TOKEN = "<turso-token>"
$env:ADMIN_EMAIL         = "admin@megawebstudio.com"   # your admin login
$env:ADMIN_PASSWORD      = "<a NEW strong password>"   # min 8 chars, use 12+

npm run db:migrate:remote   # creates all tables
npm run db:seed             # services, pricing, sample blog/portfolio, settings, admin user
```

Close that window afterwards.

Re-running both commands is safe:

- Migrations that already ran are skipped.
- The seed refreshes service and pricing content.
- The seed never touches your blog posts, portfolio edits, inquiries or settings.

---

## 4. Create the site on Netlify

1. Sign up at **netlify.com** with your GitHub account.
2. **Add new site → Import an existing project → GitHub →** select `megawebstudio`.
3. Build settings are read from `netlify.toml` automatically. Don't change them.
4. **Before clicking Deploy**, open **Environment variables** and add:

| Key                    | Value                                                                      |
| ---------------------- | -------------------------------------------------------------------------- |
| `DATABASE_URL`         | `libsql://megawebstudio-<you>.turso.io`                                    |
| `DATABASE_AUTH_TOKEN`  | Turso token                                                                |
| `NEXT_PUBLIC_SITE_URL` | `https://www.yourdomain.com` (your final domain, https, no `/` at the end) |
| `ADMIN_SECRET`         | a new random string of 32+ characters (command below)                      |
| `NOTIFY_EMAIL`         | `himanshusoni8013@gmail.com`                                               |
| `SMTP_HOST`            | `smtp.gmail.com`                                                           |
| `SMTP_PORT`            | `465`                                                                      |
| `SMTP_USER`            | the Gmail address that sends the mail                                      |
| `SMTP_PASS`            | Gmail App Password (16 letters, no spaces)                                 |

Generate `ADMIN_SECRET`:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

Mark `DATABASE_AUTH_TOKEN`, `ADMIN_SECRET` and `SMTP_PASS` as **secret**. `ADMIN_EMAIL` / `ADMIN_PASSWORD` are **not** needed on Netlify. The admin user already lives in Turso.

5. Click **Deploy**.

If a required variable is missing or wrong, the build stops with a clear **"Deployment configuration error"** message, so a half-configured site never goes live.

---

## 5. Test on the Netlify address

Open `https://<random-name>.netlify.app` and check:

- [ ] Home, Services, a service page, Portfolio, Pricing, Blog, Contact all open
- [ ] Contact form submits, and the email arrives (check Spam the first time)
- [ ] `/admin` login works; the inquiry shows up; publishing a blog post appears on `/blog`

---

## 6. Connect your domain

Netlify → **Domain management → Add a domain** → enter your domain. Then choose one of these:

- **Option A — Netlify DNS (simplest).** Netlify shows 4 nameservers; replace the nameservers at your domain provider with them.
  If you use email on this domain (e.g. Google Workspace or Zoho), copy your existing **MX/TXT records** into Netlify DNS first, otherwise email stops.
- **Option B — keep your provider's DNS.** Add the records Netlify shows you:
  - `www` → **CNAME** → `<your-site>.netlify.app`
  - `@` (root) → **A record** → the IP Netlify displays

  Always copy the exact values from the Netlify dashboard.

Then:

1. Set your preferred version (e.g. `www.yourdomain.com`) as **Primary domain**. The other version redirects to it automatically.
2. HTTPS is issued automatically once DNS is active. This takes a few minutes, up to 48 hours.
3. If `NEXT_PUBLIC_SITE_URL` was different from the final domain, fix it and run **Deploys → Trigger deploy → Clear cache and deploy site**.

---

## 7. SEO after launch

1. **Google Search Console** → add a _Domain_ property → verify with the DNS TXT record → **Sitemaps** → submit `sitemap.xml`.
2. **Bing Webmaster Tools** → import from Search Console.
3. **Google Business Profile** with the same name, address and phone as the website.
4. Check speed at **pagespeed.web.dev** with your live URL.
5. Test structured data at **search.google.com/test/rich-results**.

---

## Everyday updates

- **Code or design change:** `git add -A; git commit -m "…"; git push`. Netlify rebuilds automatically.
- **Content (blog, portfolio, settings, inquiries):** use `/admin`. Changes appear on the live site within seconds. No deploy is needed.
- **Service, category and pricing text:** edit `lib/content/services.ts` (service and category pages) or `prisma/content.ts` (pricing), then push. Service and category pages update with the deploy. Pricing, and the service titles and descriptions on cards and menus, are stored in the database, so also run the seed against Turso. Set the Turso variables as in step 3, then run `npm run db:seed`.
- **Replace blog posts, case studies and site name/footer text with the versions in `prisma/content.ts`:** run `npm run db:seed:overwrite` with the Turso variables. This **overwrites** any edits made to those posts and projects in `/admin`.
- **Database schema change:**
  1. Edit `prisma/schema.prisma`.
  2. Run `npm run db:migrate:dev -- --name <change>` locally.
  3. Run `npm run db:migrate:remote` with the Turso variables, as in step 3.
  4. Push the code.

## Good to know

- Login and contact-form rate limits are stored in memory. On Netlify, each server instance keeps its own count. That is fine for a business site.
- Free-plan limits (build minutes, bandwidth, Turso storage) change over time. Check each provider's current free plan.
