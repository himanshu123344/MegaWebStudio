import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { blogLinks } from "@/lib/related-links";
import RelatedServices from "@/app/components/RelatedServices";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDate, toBlogPost } from "@/lib/blog";
import { getSiteSettings, SITE_URL, whatsappLink } from "@/lib/site";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import JsonLd from "@/app/components/JsonLd";
import CardImage from "@/app/components/CardImage";
import BlogCard from "@/app/components/BlogCard";
import CtaBanner from "@/app/components/CtaBanner";
import RichText from "@/app/components/RichText";
import { DarkBanner } from "@/app/components/ui";

type Props = { params: Promise<{ slug: string }> };

const getPost = cache(async (slug: string) => {
  const row = await prisma.blogPost.findUnique({ where: { slug } });
  return row && row.published ? toBlogPost(row) : null;
});

export async function generateStaticParams() {
  const posts = await prisma.blogPost.findMany({ where: { published: true }, select: { slug: true } });
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const title = post.seoTitle || post.title;
  const description = post.seoDesc || post.excerpt;
  return pageMetadata({
    // Skip the " | Meta Web Studio" suffix when it would push the title past ~60 characters.
    title: title.includes("|") || `${title} | Meta Web Studio`.length > 60 ? title : `${title} | Meta Web Studio`,
    description,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
    type: "article",
    article: { publishedTime: post.createdAt, modifiedTime: post.updatedAt, authors: [post.author] },
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [post, settings] = await Promise.all([getPost(slug), getSiteSettings()]);
  if (!post) notFound();

  const related = (
    await prisma.blogPost.findMany({ where: { published: true, id: { not: post.id } }, orderBy: { createdAt: "desc" }, take: 3 })
  ).map(toBlogPost);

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
          author: /team/i.test(post.author)
            ? { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: post.author }
            : { "@type": "Person", name: post.author, jobTitle: post.authorRole },
          publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: settings.siteName, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` } },
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
          ...(post.coverImage ? { image: post.coverImage.startsWith("/") ? `${SITE_URL}${post.coverImage}` : post.coverImage } : {}),
        }}
      />

      <article>
        <DarkBanner as="header">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <Breadcrumbs
            dark
              items={[
                { name: "Home", href: "/" },
                { name: "Blog", href: "/blog" },
                { name: post.title, href: `/blog/${post.slug}` },
              ]}
            />
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-violet-300">{post.category}</p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">{post.title}</h1>
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">{post.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
              <span>
                <span className="font-semibold text-white">{post.author}</span> · {post.authorRole}
              </span>
              <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
              {Date.parse(post.updatedAt) - Date.parse(post.createdAt) > 864e5 && (
                <span>
                  Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                </span>
              )}
              <span>{post.readTime}</span>
            </div>
          </div>
        </DarkBanner>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {post.coverImage && (
            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 mb-12">
              <CardImage src={post.coverImage} alt={post.title} sizes="(min-width: 896px) 896px, 100vw" priority />
            </div>
          )}
          <div className="max-w-3xl mx-auto space-y-10">
            {post.sections.map((s, i) => (
              <section key={i}>
                {s.heading && <h2 className="mb-4 font-display text-2xl sm:text-3xl font-bold text-slate-900">{s.heading}</h2>}
                <RichText text={s.body} className="text-lg text-slate-700 leading-relaxed" />
              </section>
            ))}
            <RelatedServices links={blogLinks(post.slug, post.category)} topic="this" />
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-violet-600">
              <ArrowLeft className="w-4 h-4" aria-hidden /> All articles
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 mb-10">Keep Reading</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((r) => (
                <BlogCard key={r.id} post={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner title="Want results like these for your business?" whatsapp={whatsappLink(settings.whatsappNumber)} />
    </>
  );
}
