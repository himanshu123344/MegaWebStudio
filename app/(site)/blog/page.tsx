import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { toBlogPost } from "@/lib/blog";
import BlogCard from "@/app/components/BlogCard";
import { container, PageHero } from "@/app/components/ui";

export const metadata: Metadata = {
  title: "Blog & Digital Growth Insights",
  description:
    "Practical guides on web development, UI/UX design, SEO, AI SEO & GEO optimization, and performance marketing from the MegaWebStudio team.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = (await prisma.blogPost.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } })).map(toBlogPost);

  return (
    <>
      <PageHero
        kicker="Insights & Resources"
        title="Growth Playbooks & Guides"
        desc="Actionable advice on websites, apps, SEO, AI search and paid advertising — written by our team."
      />
      <section className="py-16">
        <div className={container}>
          {posts.length === 0 ? (
            <p className="p-10 rounded-2xl border border-slate-200 bg-slate-50 text-center text-slate-500">New articles are on the way. Check back soon.</p>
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
