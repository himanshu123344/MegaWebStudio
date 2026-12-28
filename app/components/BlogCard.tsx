import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate, type BlogPost } from "@/lib/blog";
import { FullImage } from "./CardImage";

export default function BlogCard({ post }: { post: BlogPost }) {
  const href = `/blog/${post.slug}`;
  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm transition hover:shadow-xl hover:shadow-slate-200/80 hover:-translate-y-0.5">
      {/* The whole picture at its own shape: nothing is cropped and there are no empty bands. */}
      {post.coverImage ? (
        <div className="overflow-hidden bg-slate-100">
          <FullImage src={post.coverImage} alt={post.title} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="transition duration-500 group-hover:scale-105" />
        </div>
      ) : (
        <div className="aspect-[16/9] bg-gradient-to-br from-violet-100 to-indigo-100" />
      )}
      <div className="flex-1 p-6">
        <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600">
          {post.category} · {post.readTime}
        </p>
        <h3 className="mt-2.5 text-lg font-bold text-slate-900 leading-snug">
          <Link href={href} className="hover:text-violet-600 transition">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
      </div>
      <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 text-sm">
        <time dateTime={post.createdAt} className="text-slate-500">
          {formatDate(post.createdAt)}
        </time>
        <Link href={href} className="inline-flex items-center gap-1 font-semibold text-violet-600 hover:text-violet-700" aria-label={`Read: ${post.title}`}>
          Read <ArrowRight className="w-3.5 h-3.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
