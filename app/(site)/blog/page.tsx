import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { prisma } from "@/lib/prisma";
import { toBlogPost } from "@/lib/blog";
import BlogCard from "@/app/components/BlogCard";
import { container, PageHero } from "@/app/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "Web Design, SEO & AI Search Guides | Meta Web Studio Blog",
  description:
    "Practical guides on website design, SEO, AI search optimisation and choosing the right technology for your business, written by Himanshu Verma of Meta Web Studio.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = (await prisma.blogPost.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } })).map(toBlogPost);

  return (
    <>
      <PageHero
        kicker="The Blog"
        title="Ideas and Guides to Grow Online"
        desc="Short, useful articles on web design, SEO and digital marketing, written for small and growing businesses. Only what actually works."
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
