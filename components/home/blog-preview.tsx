import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { getAllPosts } from "@/lib/blog";

export function BlogPreviewSection() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <AnimatedSection className="px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Blog"
            title="C++ learning notes designed to sharpen fundamentals."
            description="A dedicated blog section focused on practical C++ and DSA concepts, with room to keep expanding into a long-term learning archive."
          />
          <Link href="/blog" className="inline-flex items-center gap-2 text-cyan-300 transition hover:text-cyan-200">
            View all posts <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.slug} className="glass-panel rounded-[1.75rem] p-6">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-cyan-200/70">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="display-font mt-6 text-2xl text-white">{post.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{post.excerpt}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-cyan-400/10 bg-white/5 px-3 py-1 text-xs text-cyan-100">
                    {tag}
                  </span>
                ))}
              </div>
              <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm text-cyan-300 transition hover:text-cyan-200">
                Read article <ArrowRight size={15} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
