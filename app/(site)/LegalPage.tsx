import { PageHero } from "@/app/components/ui";

/** Shared layout for long-form legal pages (privacy policy, terms). */
export default function LegalPage({
  title,
  updated,
  sections,
  intro,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string[]; id?: string }[];
}) {
  return (
    <>
      <PageHero kicker="Legal" title={title} desc={`Last updated: ${updated}`} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-700">
        <p className="text-lg leading-relaxed">{intro}</p>
        <div className="mt-12 space-y-10">
          {sections.map((s, i) => (
            <section key={s.heading} id={s.id} className="scroll-mt-28">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                {i + 1}. {s.heading}
              </h2>
              <div className="space-y-3 leading-relaxed">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
