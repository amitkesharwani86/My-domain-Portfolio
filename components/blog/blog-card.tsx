import Link from "next/link";
import type { BlogPost } from "@/lib/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="glass-panel rounded-[1.75rem] p-6">
      <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.28em] text-cyan-200/70">
        <span>{post.date}</span>
        <span className="h-1 w-1 rounded-full bg-cyan-300/70" />
        <span>{post.readTime}</span>
      </div>
      <h2 className="display-font mt-5 text-2xl text-white">{post.title}</h2>
      <p className="mt-4 text-sm leading-7 text-slate-300">{post.excerpt}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-cyan-400/15 bg-white/5 px-3 py-1 text-xs text-cyan-100">
            {tag}
          </span>
        ))}
      </div>
      <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex text-sm text-cyan-300 transition hover:text-cyan-200">
        Read post
      </Link>
    </article>
  );
}
