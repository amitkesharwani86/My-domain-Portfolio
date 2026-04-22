import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { BlogListClient } from "@/components/blog/blog-list-client";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getAllPosts, getAllTags } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "DSA Learning Blog | Amit Kumar Kesharwani",
  description:
    "Explore a structured DSA learning blog based on topic theory, patterns, interview notes, and LeetCode practice inspired by the Striver A2Z roadmap.",
  keywords: [
    "DSA blog",
    "Striver A2Z Sheet",
    "LeetCode preparation",
    "Data Structures and Algorithms",
    "Amit Kumar Kesharwani"
  ],
  openGraph: {
    title: "DSA Learning Blog | Amit Kumar Kesharwani",
    description:
      "Explore a structured DSA learning blog based on topic theory, patterns, interview notes, and LeetCode practice inspired by the Striver A2Z roadmap.",
    url: `${siteConfig.url}/blog`,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "DSA Learning Blog | Amit Kumar Kesharwani",
    description:
      "Explore a structured DSA learning blog based on topic theory, patterns, interview notes, and LeetCode practice inspired by the Striver A2Z roadmap."
  },
  alternates: {
    canonical: `${siteConfig.url}/blog`
  }
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-32 md:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-cyan-300 transition hover:text-cyan-200">
          <ChevronLeft size={16} /> Back to portfolio
        </Link>
        <div className="mt-10 mb-12 max-w-3xl space-y-4">
          <p className="display-font text-xs uppercase tracking-[0.45em] text-cyan-300/80">Striver A2Z DSA Blog</p>
          <h1 className="display-font text-4xl text-white md:text-6xl">A structured DSA learning platform built topic by topic.</h1>
          <p className="text-base leading-8 text-slate-300 md:text-lg">
            Each page follows a simple flow: understand the theory, learn the patterns, study the complexity, and then practice curated LeetCode problems in a smart order.
          </p>
        </div>
        <BlogListClient posts={posts} tags={tags} />
      </div>
      <Footer />
    </main>
  );
}
