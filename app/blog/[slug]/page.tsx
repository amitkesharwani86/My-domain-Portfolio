import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { ChevronLeft } from "lucide-react";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug
  }));
}

export async function generateMetadata({
  params
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: `${post.title} | Amit Kumar Kesharwani`,
    description: post.excerpt,
    keywords: [...post.tags, ...post.keywords],
    openGraph: {
      title: `${post.title} | Amit Kumar Kesharwani`,
      description: post.excerpt,
      url: `${siteConfig.url}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      tags: post.tags
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Amit Kumar Kesharwani`,
      description: post.excerpt
    },
    alternates: {
      canonical: `${siteConfig.url}/blog/${post.slug}`
    }
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <article className="mx-auto max-w-4xl px-6 pb-20 pt-32 md:px-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-cyan-300 transition hover:text-cyan-200">
          <ChevronLeft size={16} /> Back to blog
        </Link>
        <header className="mt-10 rounded-[2rem] border border-cyan-400/10 bg-white/5 p-8">
          <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.28em] text-cyan-200/80">
            <span>{post.date}</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="display-font mt-5 text-4xl text-white md:text-6xl">{post.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">{post.excerpt}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-cyan-400/15 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-100">
                {tag}
              </span>
            ))}
          </div>
          {post.keywords.length ? (
            <p className="mt-5 text-sm leading-7 text-slate-400">
              SEO focus: {post.keywords.join(", ")}
            </p>
          ) : null}
        </header>

        <div className="markdown mt-10 rounded-[2rem] border border-cyan-400/10 bg-[#07101f]/70 p-8 md:p-10">
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </article>
      <Footer />
    </main>
  );
}
