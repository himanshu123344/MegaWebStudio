import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import { getBlogPageContent } from "@/lib/cms/docs/pages";
import { getPublicPosts } from "@/lib/public-posts";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import BlogCard from "@/app/components/BlogCard";
import { container, PageHero } from "@/app/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({
    title: "Web Design, SEO & AI Search Guides | Meta Web Studio Blog",
    description:
      "Practical guides on website design, SEO, AI search optimisation and choosing the right technology for your business, from Meta Web Studio.",
    path: "/blog",
  });
}

export default async function BlogPage() {
  const [c, posts] = await Promise.all([getBlogPageContent(), getPublicPosts()]);

  return (
    <>
      <PageHero
        breadcrumb={<Breadcrumbs dark items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }]} />}
        kicker={c.hero.kicker}
        title={c.hero.title}
        desc={c.hero.intro}
      />
      <section className="py-16">
        <div className={container}>
          {posts.length === 0 ? (
            <p className="p-10 rounded-2xl border border-slate-200 bg-slate-50 text-center text-slate-500">Fresh articles are coming soon.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
