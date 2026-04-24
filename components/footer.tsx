import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-cyan-400/10 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="max-w-2xl text-sm leading-7">
          &copy; {new Date().getFullYear()} {siteConfig.name}. Built with Next.js, Three.js, GSAP, and Tailwind.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link
            href={siteConfig.links.github}
            target="_blank"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/15 bg-white/5 px-4 py-2.5 text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200"
          >
            <Github size={16} /> GitHub
          </Link>
          <Link
            href={siteConfig.links.linkedin}
            target="_blank"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/15 bg-white/5 px-4 py-2.5 text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200"
          >
            <Linkedin size={16} /> LinkedIn
          </Link>
          <Link
            href={siteConfig.links.leetcode}
            target="_blank"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/15 bg-white/5 px-4 py-2.5 text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200"
          >
            <span className="display-font text-[11px] uppercase tracking-[0.3em]">LC</span> LeetCode
          </Link>
        </div>
      </div>
    </footer>
  );
}
