import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import Link from "next/link";
import { CheckCircle2, Handshake, UserRound, Video, Wrench } from "lucide-react";
import { getCategories, getSiteSettings, whatsappHref } from "@/lib/site";
import { OWNER } from "@/lib/owner";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import CtaBanner from "@/app/components/CtaBanner";
import { SOCIAL, SocialIcon, shownSocials } from "@/app/components/social";
import { brandGradient, card, container, eyebrow, gradientText, h2, SectionHeading } from "@/app/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({
    title: "About Meta Web Studio | Independent Web Studio",
    description:
      "Meta Web Studio is an independent web studio with a small team. WordPress, WooCommerce, Figma to WordPress, custom plugins and SEO, with no middleman.",
    path: "/about",
  });
}

const BELIEFS = [
  "Your website should earn its keep, not just look nice.",
  "Fast pages, plain language and visible proof turn visitors into buyers.",
  "Straight answers about time and cost beat big promises every time.",
];

const PILLS = ["Design", "Development", "SEO", "Support"];

const STEPS = [
  { title: "Planning", desc: "Understanding your business and deciding the pages." },
  { title: "Design", desc: "Clean, mobile-friendly layouts that match your brand." },
  { title: "Build", desc: "WordPress, WooCommerce or Next.js, set up to load fast." },
  { title: "Support", desc: "SEO basics, fixes and help after launch." },
];

const TEAM = [
  { name: "Jyoti", role: "HR Manager", desc: "Looks after our people and keeps the team working well together." },
  { name: "Kamini", role: "Management & Support", desc: "Keeps projects organised and helps clients when they need support." },
  { name: "Akriti", role: "Web Developer", desc: "Builds websites that look right and work well on every screen." },
  { name: "Prince", role: "PHP Developer", desc: "Develops the PHP side of websites, from forms to custom features." },
  { name: "Mansi", role: "SEO Executive", desc: "Works on SEO so the right people can find your website on Google." },
];

export default async function AboutPage() {
  const [settings, categories] = await Promise.all([getSiteSettings(), getCategories()]);
  const socials = shownSocials(settings.socialLinks);

  return (
    <>
      {/* Founder */}
      <section className="pt-10 sm:pt-14">
        <div className={container}>
          <div className="mb-6">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]} />
          </div>
          <div className="grid items-center gap-10 rounded-3xl border border-slate-200 bg-aurora p-7 shadow-sm sm:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:p-16">
            <div className="flex flex-col items-center">
              <span
                className={`flex h-48 w-48 items-center justify-center rounded-full font-display text-8xl font-extrabold text-white shadow-xl shadow-violet-600/25 sm:h-64 sm:w-64 sm:text-9xl ${brandGradient}`}
                aria-hidden
              >
                H
              </span>
              <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
                {PILLS.map((p) => (
                  <li key={p} className="rounded-full border border-violet-200 bg-white px-4 py-1.5 text-sm font-semibold text-violet-700">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={eyebrow}>Founder &amp; Developer</p>
              <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">Himanshu Verma</h1>
              <p className="mt-6 text-lg text-slate-700 leading-relaxed">
                I&apos;m the developer behind Meta Web Studio. I have 6+ years of experience and have delivered 40+ client websites for
                businesses in the US, UK and Europe, using WordPress, WooCommerce and Next.js.
              </p>
              <p className="mt-4 text-lg text-slate-700 leading-relaxed">
                You deal directly with our team, from the first call to launch. We agree the price upfront, keep you updated, and stay
                available after go-live.
              </p>
              {socials.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {socials.map(([key, url]) => (
                    <li key={key}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 transition hover:border-violet-300"
                      >
                        <SocialIcon name={key} className="h-4 w-4" /> {SOCIAL[key].label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* How I help */}
      <section className="pt-20">
        <div className={container}>
          <SectionHeading
            center
            kicker="How We Help"
            title={
              <>
                Clear Help at <span className={gradientText}>Every Step</span>
              </>
            }
            desc="From the first plan to support after your website is live."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div key={s.title} className={`${card} p-7 text-center`}>
                <span
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full font-display text-2xl font-extrabold text-white ${brandGradient}`}
                  aria-hidden
                >
                  {s.title[0]}
                </span>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="pt-20">
        <div className={container}>
          <SectionHeading
            center
            kicker="Our People"
            title={
              <>
                Meet Our <span className={gradientText}>Experts</span>
              </>
            }
            desc="The people behind your website, from the first plan to support after launch."
          />
          <ul className="flex flex-wrap justify-center gap-6">
            {TEAM.map((m) => (
              <li key={m.name} className="w-full rounded-3xl border border-slate-200 bg-white px-7 py-10 text-center shadow-sm sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(20%-1.2rem)] xl:px-5">
                <span
                  className={`mx-auto flex h-28 w-28 items-center justify-center rounded-full font-display text-4xl font-extrabold text-white ${brandGradient}`}
                  aria-hidden
                >
                  {m.name[0]}
                </span>
                <h3 className="mt-6 text-xl font-bold text-slate-900">{m.name}</h3>
                <p className="mt-1 font-semibold text-violet-600">{m.role}</p>
                <p className="mt-4 text-slate-600 leading-relaxed">{m.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Skills and working style */}
      <section className="py-20">
        <div className={container}>
          <div className={`${card} p-7`}>
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-xl flex items-center justify-center text-white bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500">
                <Wrench className="w-5 h-5" aria-hidden />
              </span>
              <h2 className="text-lg font-bold text-slate-900">Skills we work with</h2>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {OWNER.skills.map((s) => (
                <li key={s} className="rounded-full bg-violet-50 px-3.5 py-1.5 text-sm font-semibold text-violet-700 ring-1 ring-violet-100">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`${container} mt-6`}>
          <div className="grid md:grid-cols-3 gap-6">
            <div className={`${card} p-8`}>
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-violet-600 bg-violet-50">
                <CheckCircle2 className="w-6 h-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">What we stand for</h2>
              <ul className="mt-4 space-y-3 text-slate-600 leading-relaxed">
                {BELIEFS.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-600" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${card} p-8`}>
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-violet-600 bg-violet-50">
                <Handshake className="w-6 h-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">Working with us</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                You deal with us directly on WhatsApp, phone and email. Scope and price are fixed in writing before we start, and at handover
                you get full ownership of your website, domain and data.
              </p>
            </div>
            <div className={`${card} p-8`}>
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-emerald-600 bg-emerald-50">
                <UserRound className="w-6 h-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">Who we work with</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Small and growing businesses that want a website which brings in customers, and owners who prefer a small, reliable team over
                a large agency.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <span className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-amber-600 bg-white border border-slate-200">
              <Video className="w-6 h-6" aria-hidden />
            </span>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Clients across India</h2>
              <p className="mt-1.5 text-slate-600 leading-relaxed">We work remotely by phone, WhatsApp and video call, so it does not matter which city you are in.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-aurora-soft">
        <div className={container}>
          <p className={eyebrow}>Services</p>
          <h2 className={`${h2} mt-3 mb-10`}>What We Can Build for You</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {categories.map((c) => (
              <Link key={c.id} href={`/services/${c.slug}`} className={`${card} p-6 hover:border-violet-300 hover:shadow-md transition`}>
                <h3 className="font-bold text-slate-900">{c.title}</h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-3">{c.shortDesc}</p>
                <p className="mt-4 text-sm font-semibold text-violet-600">Explore {c.services.length} services →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Wondering if we are a good match?"
        desc="Grab a free 20-minute call. We will hear your goals, share what we would do and give you an honest idea of the cost."
        cta="Schedule a Call"
        whatsapp={whatsappHref(settings.whatsappNumber)}
      />
    </>
  );
}
