import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import Link from "next/link";
import { getContactContent } from "@/lib/cms/docs/pages";
import { Clock, Mail, Phone } from "lucide-react";
import WhatsAppIcon from "@/app/components/WhatsAppIcon";
import { getCategories, getSiteSettings, whatsappHref } from "@/lib/site";
import { container, PageHero } from "@/app/components/ui";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import ContactForm from "./ContactForm";

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({
    title: "Contact Meta Web Studio | Get a Free Quote",
    description:
      "Talk to Meta Web Studio about your website, app or marketing project. Call, WhatsApp or send a message and get a reply within 24 hours.",
    path: "/contact",
  });
}

// Static page (served straight from the CDN). A pre-selected service is read in the browser by ContactForm.
export default async function ContactPage() {
  const [c, settings, categories] = await Promise.all([getContactContent(), getSiteSettings(), getCategories()]);
  const services = categories.flatMap((c) => c.services.map((s) => s.title));
  const wa = whatsappHref(settings.whatsappNumber);

  const items = [
    { Icon: Phone, label: "Call Us", value: settings.contactPhone, href: `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`, color: "text-violet-600 bg-violet-50" },
    ...(wa ? [{ Icon: WhatsAppIcon, label: "WhatsApp", value: c.whatsappText, href: wa, external: true, color: "text-emerald-600 bg-emerald-50" }] : []),
    { Icon: Mail, label: "Email Us", value: settings.contactEmail, href: `mailto:${settings.contactEmail}`, color: "text-violet-600 bg-violet-50" },
  ];

  return (
    <>
      <PageHero
        breadcrumb={<Breadcrumbs dark items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />}
        kicker={c.hero.kicker}
        title={c.hero.title}
        desc={c.hero.intro}
      />
      <section className="py-16">
        <div className={`${container} grid lg:grid-cols-12 gap-10`}>
          <div className="lg:col-span-5 space-y-4">
            {items.map(({ Icon, label, value, href, color, ...rest }) => (
              <a
                key={label}
                href={href}
                {...("external" in rest ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-300 hover:shadow-md transition"
              >
                <span className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
                  <Icon className="w-5 h-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm text-slate-500">{label}</span>
                  <span className="block font-semibold text-slate-900">{value}</span>
                </span>
              </a>
            ))}
            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-slate-600 bg-white border border-slate-200">
                <Clock className="w-5 h-5" aria-hidden />
              </span>
              <span>
                <span className="block text-sm text-slate-500">{c.hoursLabel}</span>
                <span className="block font-semibold text-slate-900">{c.hours}</span>
              </span>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-bold text-slate-900">{c.nextTitle}</h2>
              <ol className="mt-4 space-y-3">
                {c.nextSteps.filter(Boolean).map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-900 text-xs font-bold text-white">{i + 1}</span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-5 border-t border-slate-100 pt-4 text-sm text-slate-600">
                Running a clinic or a real estate business? See what our{" "}
                <Link href="/industries/clinic-website-design" className="font-semibold text-violet-600 underline decoration-violet-200 underline-offset-4 hover:decoration-violet-600">
                  clinic websites
                </Link>{" "}
                and{" "}
                <Link href="/industries/real-estate-website-design" className="font-semibold text-violet-600 underline decoration-violet-200 underline-offset-4 hover:decoration-violet-600">
                  real estate websites
                </Link>{" "}
                include and what they cost.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-xl shadow-slate-200/60">
              <ContactForm services={services} preselect />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
