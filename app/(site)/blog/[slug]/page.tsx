import type { Metadata } from "next";
import { plainText } from "@/lib/seo";
import { seoMetadata } from "@/lib/seo-override";
import { blogLinks } from "@/lib/related-links";
import RelatedServices from "@/app/components/RelatedServices";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import { blogFaqs, formatDate } from "@/lib/blog";
import { htmlFaqs, htmlSections } from "@/lib/blog-html";
import { sanitizeBlogHtml } from "@/lib/blog-sanitize";
import { getPublicPost, getPublicPosts } from "@/lib/public-posts";
import { BUSINESS_ID, getSiteSettings, SITE_URL, whatsappHref } from "@/lib/site";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import JsonLd from "@/app/components/JsonLd";
import CardImage from "@/app/components/CardImage";
import CtaBanner from "@/app/components/CtaBanner";
import RichText from "@/app/components/RichText";
import { container } from "@/app/components/ui";
import { SOCIAL, SocialIcon, shownSocials } from "@/app/components/social";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPublicPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicPost(slug);
  if (!post) return {};
  const title = post.seoTitle || post.title;
  const description = post.seoDesc || post.excerpt;
  return seoMetadata({
    // Skip the " | Meta Web Studio" suffix when it would push the title past ~60 characters.
    title: title.includes("|") || `${title} | Meta Web Studio`.length > 60 ? title : `${title} | Meta Web Studio`,
    description,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
    type: "article",
    article: { publishedTime: post.createdAt, modifiedTime: post.updatedAt, authors: [post.author] },
  });
}

const INLINE_CTAS = [
  {
    title: "Want an expert look at your current website?",
    desc: "Send us the link. We check speed, SEO and enquiry flow and tell you what to fix, free of charge.",
    cta: "Get a Free Website Review",
  },
  {
    title: "Need a website that brings in enquiries?",
    desc: "Tell us about your business and goals. You get a clear plan, timeline and fixed price within 24 hours.",
    cta: "Get a Free Quote",
  },
];

const SOCIAL_BG: Record<string, string> = {
  facebook: "bg-[#1877F2]",
  linkedin: "bg-[#0A66C2]",
  instagram: "bg-gradient-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5]",
  twitter: "bg-black",
  youtube: "bg-[#FF0000]",
};

function InlineCta({ title, desc, cta, phone }: { title: string; desc: string; cta: string; phone: string }) {
  return (
    <aside className="rounded-2xl border border-violet-100 bg-aurora-soft p-6 sm:p-7">
      <p className="font-display text-lg font-bold text-slate-900">{title}</p>
      <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{desc}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-600/20 hover:brightness-110 transition"
        >
          {cta}
        </Link>
        <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="text-sm font-bold text-violet-700 hover:text-violet-900">
          Call {phone} →
        </a>
      </div>
    </aside>
  );
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

const shortDate = (d: string) => new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "2-digit" });

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [post, settings] = await Promise.all([getPublicPost(slug), getSiteSettings()]);
  if (!post) notFound();

  const recent = (await getPublicPosts()).filter((p) => p.slug !== post.slug).slice(0, 4);
  // Posts saved in the rich text editor are HTML (cleaned again here); older posts keep their sections.
  const htmlParts = post.contentHtml ? htmlSections(sanitizeBlogHtml(post.contentHtml)) : null;
  const faqs = post.contentHtml ? htmlFaqs(post.contentHtml) : blogFaqs(post.sections);
  const socials = shownSocials(settings.socialLinks);
  const updated = Date.parse(post.updatedAt) - Date.parse(post.createdAt) > 864e5;
  // Inline call-to-action boxes: one after roughly the first third, a second after two thirds on longer posts.
  const n = htmlParts ? htmlParts.length : post.sections.length;
  const ctaAfter = new Set(n >= 5 ? [Math.floor(n / 3) - 1, Math.floor((2 * n) / 3) - 1] : n >= 3 ? [Math.floor(n / 2) - 1] : []);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.createdAt,
          dateModified: post.updatedAt,
          author: post.author === settings.siteName
            ? { "@type": "Organization", "@id": BUSINESS_ID, name: post.author }
            : { "@type": "Person", name: post.author, jobTitle: post.authorRole },
          publisher: { "@type": "Organization", "@id": BUSINESS_ID, name: settings.siteName, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` } },
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
          ...(post.coverImage ? { image: post.coverImage.startsWith("/") ? `${SITE_URL}${post.coverImage}` : post.coverImage } : {}),
        }}
      />
      {faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: plainText(f.answer) } })),
          }}
        />
      )}

      {/* Title band */}
      <header className="bg-aurora-soft border-b border-violet-100/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 leading-[1.15]">{post.title}</h1>
          <div className="mt-5">
            <Breadcrumbs
              center
              items={[
                { name: "Home", href: "/" },
                { name: "Blog", href: "/blog" },
                { name: post.title, href: `/blog/${post.slug}` },
              ]}
            />
          </div>
        </div>
      </header>

      <div className={`${container} py-12 lg:py-16 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] items-start`}>
        {/* Article card */}
        <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
          {post.coverImage && (
            <div className="relative aspect-[16/9] bg-slate-100">
              <CardImage src={post.coverImage} alt={post.coverAlt || post.title} sizes="(min-width: 1280px) 820px, (min-width: 1024px) 65vw, 100vw" priority />
            </div>
          )}

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-slate-100 pb-6 text-sm text-slate-500">
              <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700 ring-1 ring-violet-100">{post.category}</span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="w-4 h-4 text-violet-500" aria-hidden />
                <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
              </span>
              {updated && (
                <span>
                  Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-violet-500" aria-hidden />
                {post.readTime}
              </span>
            </div>

            {/* Quick answer */}
            <div className="mt-8 rounded-2xl border-l-4 border-violet-500 bg-violet-50/70 p-5 sm:p-6">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-violet-700">Quick answer</p>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{post.excerpt}</p>
            </div>

            <div className="mt-10 space-y-10">
              {htmlParts?.map((sec, i) => (
                <Fragment key={i}>
                  <section>
                    {sec.heading && <h2 className="mb-4 font-display text-2xl sm:text-[1.7rem] font-bold text-slate-900 leading-snug">{sec.heading}</h2>}
                    <div className="blog-html text-[17px] text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: sec.html }} />
                  </section>
                  {ctaAfter.has(i) && <InlineCta {...INLINE_CTAS[[...ctaAfter].indexOf(i)]} phone={settings.contactPhone} />}
                </Fragment>
              ))}
              {!htmlParts && post.sections.map((sec, i) => (
                <Fragment key={i}>
                  <section>
                    {sec.heading && <h2 className="mb-4 font-display text-2xl sm:text-[1.7rem] font-bold text-slate-900 leading-snug">{sec.heading}</h2>}
                    <RichText text={sec.body} className="text-[17px] text-slate-700 leading-relaxed" />
                  </section>
                  {ctaAfter.has(i) && <InlineCta {...INLINE_CTAS[[...ctaAfter].indexOf(i)]} phone={settings.contactPhone} />}
                </Fragment>
              ))}
            </div>

            <div className="mt-12">
              <RelatedServices links={blogLinks(post.slug, post.category)} topic="this" />
            </div>

            {/* Author */}
            <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">About the author</p>
              <div className="mt-3 flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 font-display text-sm font-bold text-white">
                  {initials(post.author)}
                </span>
                <p>
                  <span className="block font-bold text-slate-900">{post.author}</span>
                  <span className="block text-sm text-slate-500">{post.authorRole}</span>
                </p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">{settings.footerAbout}</p>
            </div>

            <Link href="/blog" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-violet-600">
              <ArrowLeft className="w-4 h-4" aria-hidden /> All articles
            </Link>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-28">
          {recent.length > 0 && (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-slate-900">Recent Articles</h2>
              <ul className="mt-5 space-y-5">
                {recent.map((r) => (
                  <li key={r.id} className="group flex gap-4">
                    <Link
                      href={`/blog/${r.slug}`}
                      className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-violet-100 to-fuchsia-100"
                      tabIndex={-1}
                      aria-hidden
                    >
                      {r.coverImage && <CardImage src={r.coverImage} alt="" sizes="96px" className="transition duration-500 group-hover:scale-105" />}
                    </Link>
                    <div className="min-w-0">
                      <Link href={`/blog/${r.slug}`} className="line-clamp-2 text-sm font-bold leading-snug text-slate-900 hover:text-violet-700">
                        {r.title}
                      </Link>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                        <CalendarDays className="w-3.5 h-3.5 text-violet-500" aria-hidden />
                        <time dateTime={r.createdAt}>{shortDate(r.createdAt)}</time>
                      </p>
                      <Link href={`/blog/${r.slug}`} className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-violet-700 hover:text-violet-900">
                        Read More <ArrowRight className="w-3 h-3" aria-hidden />
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {socials.length > 0 && (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-slate-900">Follow Us</h2>
              <ul className="mt-4 flex gap-3">
                {socials.map(([key, url]) => (
                  <li key={key}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={SOCIAL[key].label}
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:scale-110 ${SOCIAL_BG[key] ?? "bg-slate-800"}`}
                    >
                      <SocialIcon name={key} className="h-[18px] w-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="relative overflow-hidden rounded-3xl bg-night p-6 text-white">
            <p className="font-display text-lg font-bold leading-snug">Planning a website or campaign?</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">Share your goal and get a clear plan with a fixed price within 24 hours.</p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-5 py-3 text-sm font-bold text-white hover:brightness-110 transition"
            >
              Get a Free Quote <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </div>
        </aside>
      </div>

      <CtaBanner title="Want results like these for your business?" whatsapp={whatsappHref(settings.whatsappNumber)} />
    </>
  );
}
