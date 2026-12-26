import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import Link from "next/link";
import { inline } from "@/app/components/RichText";
import { CheckCircle2, Handshake, UserRound, Video, Wrench } from "lucide-react";
import { getCategories, getSiteSettings, whatsappHref } from "@/lib/site";
import { getAboutContent } from "@/lib/cms/docs/pages";
import CardImage from "@/app/components/CardImage";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import CtaBanner from "@/app/components/CtaBanner";
import { SOCIAL, SocialIcon, shownSocials } from "@/app/components/social";
import { brandGradient, card, container, eyebrow, gradientText, h2, SectionHeading } from "@/app/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({
    title: "About Meta Web Studio | Web Design Studio in India",
    description:
      "Meta Web Studio is an Indian web design and digital growth studio with 50+ client websites across India, USA, UK and Europe. Get a free website review.",
    path: "/about",
  });
}

/** A heading whose last part is shown in the brand gradient. */
function Split({ start, highlight }: { start: string; highlight: string }) {
  return (
    <>
      {start} {highlight && <span className={gradientText}>{highlight}</span>}
    </>
  );
}

export default async function AboutPage() {
  const [c, settings, categories] = await Promise.all([getAboutContent(), getSiteSettings(), getCategories()]);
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
              {c.founder.photo ? (
                <span className="relative block h-48 w-48 overflow-hidden rounded-full shadow-xl shadow-violet-600/25 sm:h-64 sm:w-64">
                  <CardImage src={c.founder.photo} alt={c.founder.name} sizes="256px" priority />
                </span>
              ) : (
                <span
                  className={`flex h-48 w-48 items-center justify-center rounded-full font-display text-8xl font-extrabold text-white shadow-xl shadow-violet-600/25 sm:h-64 sm:w-64 sm:text-9xl ${brandGradient}`}
                  aria-hidden
                >
                  {c.founder.initial || c.founder.name.charAt(0)}
                </span>
              )}
              <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
                {c.founder.pills.filter(Boolean).map((p) => (
                  <li key={p} className="rounded-full border border-violet-200 bg-white px-4 py-1.5 text-sm font-semibold text-violet-700">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={eyebrow}>{c.founder.eyebrow}</p>
              <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">{c.founder.name}</h1>
              {c.founder.paragraphs.filter(Boolean).map((p, i) => (
                <p key={i} className={`${i ? "mt-4" : "mt-6"} text-lg text-slate-700 leading-relaxed`}>
                  {p}
                </p>
              ))}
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
            kicker={c.help.kicker}
            title={<Split start={c.help.titleStart} highlight={c.help.titleHighlight} />}
            desc={c.help.intro}
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {c.help.steps.map((s, i) => (
              <div key={i} className={`${card} p-7 text-center`}>
                <span
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full font-display text-2xl font-extrabold text-white ${brandGradient}`}
                  aria-hidden
                >
                  {s.title.charAt(0)}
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
            kicker={c.team.kicker}
            title={<Split start={c.team.titleStart} highlight={c.team.titleHighlight} />}
            desc={c.team.intro}
          />
          <ul className="flex flex-wrap justify-center gap-6">
            {c.team.members.map((m, i) => (
              <li key={i} className="w-full rounded-3xl border border-slate-200 bg-white px-7 py-10 text-center shadow-sm sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(20%-1.2rem)] xl:px-5">
                {m.photo ? (
                  <span className="relative mx-auto block h-28 w-28 overflow-hidden rounded-full">
                    <CardImage src={m.photo} alt={m.name} sizes="112px" />
                  </span>
                ) : (
                  <span
                    className={`mx-auto flex h-28 w-28 items-center justify-center rounded-full font-display text-4xl font-extrabold text-white ${brandGradient}`}
                    aria-hidden
                  >
                    {m.name.charAt(0)}
                  </span>
                )}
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
              <h2 className="text-lg font-bold text-slate-900">{c.skills.title}</h2>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {c.skills.items.filter(Boolean).map((s) => (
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
              <h2 className="mt-5 text-xl font-bold text-slate-900">{c.values.beliefsTitle}</h2>
              <ul className="mt-4 space-y-3 text-slate-600 leading-relaxed">
                {c.values.beliefs.filter(Boolean).map((b) => (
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
              <h2 className="mt-5 text-xl font-bold text-slate-900">{c.values.workingTitle}</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">{c.values.workingText}</p>
            </div>
            <div className={`${card} p-8`}>
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-emerald-600 bg-emerald-50">
                <UserRound className="w-6 h-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">{c.values.whoTitle}</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">{inline(c.values.whoText)}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <span className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-amber-600 bg-white border border-slate-200">
              <Video className="w-6 h-6" aria-hidden />
            </span>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{c.values.remoteTitle}</h2>
              <p className="mt-1.5 text-slate-600 leading-relaxed">{c.values.remoteText}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-aurora-soft">
        <div className={container}>
          <p className={eyebrow}>{c.services.kicker}</p>
          <h2 className={`${h2} mt-3 mb-10`}>{c.services.title}</h2>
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
        title={c.cta.title}
        desc={c.cta.desc}
        cta={c.cta.button}
        whatsapp={whatsappHref(settings.whatsappNumber)}
      />
    </>
  );
}
