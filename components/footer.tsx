import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-cyan-400/10 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} {siteConfig.name}. Built with Next.js, Three.js, GSAP, and Tailwind.</p>
        <div className="flex gap-5">
          <Link href={siteConfig.links.github} target="_blank">GitHub</Link>
          <Link href={siteConfig.links.linkedin} target="_blank">LinkedIn</Link>
          <Link href={siteConfig.links.leetcode} target="_blank">LeetCode</Link>
        </div>
      </div>
    </footer>
  );
}
