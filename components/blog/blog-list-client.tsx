"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { BlogPost } from "@/lib/blog";
import { BlogCard } from "./blog-card";

const POSTS_PER_PAGE = 3;

type BlogListClientProps = {
  posts: BlogPost[];
  tags: string[];
};

export function BlogListClient({ posts, tags }: BlogListClientProps) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const [page, setPage] = useState(1);

  const filteredPosts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag = activeTag === "All" || post.tags.includes(activeTag);
      const matchesQuery =
        !normalized ||
        post.title.toLowerCase().includes(normalized) ||
        post.excerpt.toLowerCase().includes(normalized) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalized));
      return matchesTag && matchesQuery;
    });
  }, [activeTag, posts, query]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));

  const paginatedPosts = filteredPosts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  function updateTag(tag: string) {
    setActiveTag(tag);
    setPage(1);
  }

  function updateQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  return (
    <div className="space-y-10">
      <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
        <label className="flex items-center gap-3 rounded-full border border-cyan-400/10 bg-white/5 px-5 py-4 text-slate-300">
          <Search size={18} className="text-cyan-300" />
          <input
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Search by title, tag, or topic..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
          />
        </label>
        <div className="flex flex-wrap gap-3">
          {["All", ...tags].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => updateTag(tag)}
              className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.3em] transition ${
                activeTag === tag
                  ? "bg-cyan-400 text-slate-950"
                  : "border border-cyan-400/15 bg-white/5 text-cyan-100"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {paginatedPosts.length ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {paginatedPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-[1.75rem] p-8 text-slate-300">
          No posts matched your search. Try a different keyword or reset the active tag.
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-cyan-400/10 bg-white/5 px-5 py-4">
        <p className="text-sm text-slate-400">
          Showing {paginatedPosts.length} of {filteredPosts.length} matching posts
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            className="rounded-full border border-cyan-400/15 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Prev
          </button>
          <span className="text-sm text-slate-300">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
            className="rounded-full border border-cyan-400/15 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
