import { PageHero } from "@/app/components/ui";
import type { LegalContent } from "@/lib/cms/docs/pages";

/** Shared layout for long-form legal pages (privacy policy, terms). {siteName} and {email} are filled in from Settings. */
export default function LegalPage({
  content,
  values,
  extra,
}: {
  content: LegalContent;
  values: { siteName: string; email: string };
  /** Sections that depend on site setup (e.g. the chat assistant), placed after the section with this anchor. */
  extra?: { after: string; section: { heading: string; anchor: string; paragraphs: string[] } };
}) {
  const fill = (s: string) => s.replaceAll("{siteName}", values.siteName).replaceAll("{email}", values.email);
  const sections = [...content.sections];
  if (extra) {
    const at = sections.findIndex((s) => s.anchor === extra.after);
    sections.splice(at < 0 ? sections.length : at + 1, 0, extra.section);
  }
  return (
    <>
      <PageHero kicker="Legal" title={content.title} desc={`Last updated: ${content.updated}`} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-700">
        <p className="text-lg leading-relaxed">{fill(content.intro)}</p>
        <div className="mt-12 space-y-10">
          {sections.map((s, i) => (
            <section key={i} id={s.anchor || undefined} className="scroll-mt-28">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                {i + 1}. {s.heading}
              </h2>
              <div className="space-y-3 leading-relaxed">
                {s.paragraphs.filter(Boolean).map((p, j) => (
                  <p key={j}>{fill(p)}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
