import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "@/app/components/WhatsAppIcon";
import { getCategories, getSiteSettings, SERVICE_AREA, whatsappHref } from "@/lib/site";
import { container, PageHero } from "@/app/components/ui";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import ContactForm from "./ContactForm";

export const metadata: Metadata = pageMetadata({
  title: "Contact Meta Web Studio | Get a Free Quote",
  description:
    "Talk to Meta Web Studio about your website, app or marketing project. Call, WhatsApp or send a message and get a reply within 24 hours.",
  path: "/contact",
});

// Static page (served straight from the CDN). A ?service= preselect is read in the browser by ContactForm.
export default async function ContactPage() {
  const [settings, categories] = await Promise.all([getSiteSettings(), getCategories()]);
  const services = categories.flatMap((c) => c.services.map((s) => s.title));
  const wa = whatsappHref(settings.whatsappNumber);

  const items = [
    { Icon: Phone, label: "Call Us", value: settings.contactPhone, href: `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`, color: "text-violet-600 bg-violet-50" },
    ...(wa ? [{ Icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with us directly", href: wa, external: true, color: "text-emerald-600 bg-emerald-50" }] : []),
    { Icon: Mail, label: "Email Us", value: settings.contactEmail, href: `mailto:${settings.contactEmail}`, color: "text-violet-600 bg-violet-50" },
  ];

  return (
    <>
      <PageHero
        breadcrumb={<Breadcrumbs dark items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />}
        kicker="Get in Touch"
        title={`Contact ${settings.siteName}`}
        desc="Share a little about your project. Within 24 hours we come back with questions, ideas and a clear price. No pressure and no jargon."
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
                <span className="block text-sm text-slate-500">Working Hours</span>
                <span className="block font-semibold text-slate-900">Monday to Saturday, 10:00 AM to 7:00 PM IST</span>
              </span>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-slate-600 bg-white border border-slate-200">
                <MapPin className="w-5 h-5" aria-hidden />
              </span>
              <span>
                <span className="block text-sm text-slate-500">Service Area</span>
                <span className="block font-semibold text-slate-900">{SERVICE_AREA}</span>
              </span>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-bold text-slate-900">What happens next</h2>
              <ol className="mt-4 space-y-3">
                {["We read your message carefully.", "We call or message to understand your goal.", "You get a fixed price and timeline in writing."].map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-900 text-xs font-bold text-white">{i + 1}</span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-xl shadow-slate-200/60">
              <ContactForm services={services} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
