"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { TiltCard } from "@/components/tilt-card";
import { siteConfig } from "@/lib/site";

const SceneShell = dynamic(
  () => import("@/components/three/scene-shell").then((mod) => mod.SceneShell),
  { ssr: false }
);

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-5 pb-14 pt-28 md:px-8 md:pb-16 md:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="relative z-10 space-y-8">
          <div className="inline-flex max-w-full items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-cyan-200 sm:text-xs sm:tracking-[0.35em]">
            Available for internships and collaborations
          </div>
          <div className="space-y-5">
            <p className="display-font text-[11px] uppercase tracking-[0.38em] text-cyan-300/75 sm:text-sm sm:tracking-[0.55em]">
              Future-focused Software Engineer
            </p>
            <h1 className="display-font max-w-4xl text-4xl font-semibold leading-none sm:text-5xl md:text-7xl">
              Amit Kumar <span className="text-gradient">Kesharwani</span>
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-300 md:text-xl md:leading-8">
              Computer Science undergraduate skilled in DSA, Web Development, and Cyber Security.
              Experienced in building scalable applications, optimizing algorithms, and developing secure systems.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-medium text-slate-950 shadow-[0_0_40px_rgba(76,201,255,0.35)] transition hover:bg-cyan-300"
            >
              Explore Projects <ArrowRight size={16} />
            </Link>
            <Link
              href={siteConfig.links.resume}
              target="_blank"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/20 bg-white/5 px-6 py-3 text-sm font-medium text-slate-100 transition hover:border-cyan-300/45 hover:bg-cyan-400/10"
            >
              Download Resume <Download size={16} />
            </Link>
          </div>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Link
              href={siteConfig.links.github}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-300/35 hover:text-cyan-300"
            >
              <Github size={18} /> GitHub
            </Link>
            <Link
              href={siteConfig.links.linkedin}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-300/35 hover:text-cyan-300"
            >
              <Linkedin size={18} /> LinkedIn
            </Link>
            <Link
              href={siteConfig.links.leetcode}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-300/35 hover:text-cyan-300"
            >
              <span className="display-font text-xs tracking-[0.3em]">LC</span> LeetCode
            </Link>
          </div>
        </div>

        <div className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-[520px]">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400/10 via-transparent to-purple-500/10 blur-3xl" />
          <div className="absolute inset-0">
            <SceneShell />
          </div>
          <div className="relative z-10 flex h-full items-center justify-center">
            <TiltCard className="glass-panel neon-ring glow-border rounded-[2rem] p-3 sm:p-5">
              <div className="relative h-56 w-56 overflow-hidden rounded-full border border-cyan-200/20 bg-[#0b1327] sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(76,201,255,0.25),transparent_60%)]" />
                <Image
                  src="/profile.jpg"
                  alt="Amit Kumar Kesharwani"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 18rem, 20rem"
                  priority
                />
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
