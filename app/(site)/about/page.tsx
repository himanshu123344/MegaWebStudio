import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BadgeCheck, CheckCircle2, Handshake, UserRound, Video, Wrench } from "lucide-react";
import { getCategories, getSiteSettings, whatsappLink } from "@/lib/site";
import { OWNER } from "@/lib/owner";
import CtaBanner from "@/app/components/CtaBanner";
import { SOCIAL, SocialIcon, shownSocials } from "@/app/components/social";
import { btnLight, card, container, DarkBanner, eyebrow, eyebrowDark, h2 } from "@/app/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "About Meta Web Studio | Himanshu Verma, Web Developer",
  description:
    "Meta Web Studio is run by Himanshu Verma, a freelance web developer. WordPress, WooCommerce, Figma to WordPress, custom plugins and SEO, with no middleman.",
  path: "/about",
});

const BELIEFS = [
  "Your website should earn its keep, not just look nice.",
  "Fast pages, plain language and visible proof turn visitors into buyers.",
  "Straight answers about time and cost beat big promises every time.",
];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default async function AboutPage() {
  const [settings, categories] = await Promise.all([getSiteSettings(), getCategories()]);
  const socials = shownSocials(settings.socialLinks);

  return (
    <>
      <DarkBanner>
        <div className={`${container} py-16 sm:py-20 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center`}>
          <div>
            <p className={eyebrowDark}>Who I Am</p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
              About {settings.siteName}
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              {settings.siteName} is a one-person web studio run by {OWNER.name}. I design and build websites, online stores and
              web apps, and take care of their SEO, so every page is made to be found and to bring in enquiries. When you work with{" "}
              {settings.siteName}, you work directly with me.
            </p>
            <Link href="/contact" className={`${btnLight} mt-8`}>
              Book a Free 20-Minute Call <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </div>

          {/* Personal card */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur">
            <div className="flex items-center gap-5">
              {OWNER.photo ? (
                <Image
                  src={OWNER.photo}
                  alt={`${OWNER.name}, ${OWNER.role}`}
                  width={96}
                  height={96}
                  className="h-24 w-24 rounded-2xl object-cover ring-2 ring-white/20"
                  preload
                />
              ) : (
                <span
                  className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 font-display text-3xl font-extrabold text-white"
                  aria-hidden
                >
                  {initials(OWNER.name)}
                </span>
              )}
              <div>
                <p className="font-display text-2xl font-bold text-white">{OWNER.name}</p>
                <p className="mt-1 text-sm text-slate-300">{OWNER.role}</p>
              </div>
            </div>
            <p className="mt-6 flex items-start gap-3 rounded-2xl bg-white/[0.06] p-4 text-[15px] leading-relaxed text-slate-200">
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden />
              <span>
                <strong className="text-white">Direct work, only with me.</strong> No middleman, no account manager and no outsourcing. You talk to
                the person who designs and builds your site.
              </span>
            </p>
            {socials.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {socials.map(([key, url]) => (
                  <li key={key}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20"
                    >
                      <SocialIcon name={key} className="h-4 w-4" /> {SOCIAL[key].label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </DarkBanner>

      {/* Background + skills */}
      <section className="py-20">
        <div className={`${container} grid gap-10 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <p className={eyebrow}>Meet {OWNER.name.split(" ")[0]}</p>
            <h2 className={`${h2} mt-3`}>The Person Behind {settings.siteName}</h2>
            {OWNER.background && <p className="mt-5 text-lg text-slate-600 leading-relaxed whitespace-pre-line">{OWNER.background}</p>}
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              Every project is planned, designed, built and launched by me. That keeps communication simple, decisions quick and
              responsibility clear: if something needs fixing, you know exactly who will fix it.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className={`${card} p-7`}>
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl flex items-center justify-center text-white bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500">
                  <Wrench className="w-5 h-5" aria-hidden />
                </span>
                <h3 className="text-lg font-bold text-slate-900">Skills I work with</h3>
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
        </div>

        <div className={`${container} mt-10`}>
          <div className="grid md:grid-cols-3 gap-6">
            <div className={`${card} p-8`}>
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-violet-600 bg-violet-50">
                <CheckCircle2 className="w-6 h-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">What I stand for</h2>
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
              <h2 className="mt-5 text-xl font-bold text-slate-900">Working with me</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                You deal with me directly on WhatsApp, phone and email. Scope and price are fixed in writing before I start, and at handover
                you get full ownership of your website, domain and data.
              </p>
            </div>
            <div className={`${card} p-8`}>
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-emerald-600 bg-emerald-50">
                <UserRound className="w-6 h-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">Who I work with</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Small and growing businesses that want a website which brings in customers, and owners who prefer one reliable person over a
                large agency.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <span className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-amber-600 bg-white border border-slate-200">
              <Video className="w-6 h-6" aria-hidden />
            </span>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Clients across India</h2>
              <p className="mt-1.5 text-slate-600 leading-relaxed">I work remotely by phone, WhatsApp and video call, so it does not matter which city you are in.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-aurora-soft">
        <div className={container}>
          <p className={eyebrow}>Services</p>
          <h2 className={`${h2} mt-3 mb-10`}>What I Can Build for You</h2>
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
        desc="Grab a free 20-minute call. I will hear your goals, share what I would do and give you an honest idea of the cost."
        cta="Schedule a Call"
        whatsapp={whatsappLink(settings.whatsappNumber)}
      />
    </>
  );
}
