"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

const skills = [
  "C",
  "C++",
  "Java",
  "Python",
  "JavaScript",
  "SQL",
  "Git",
  "GitHub",
  "VS Code",
  "IntelliJ"
];

export function SkillsSection() {
  const orbitRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!orbitRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to("[data-skill-chip]", {
        rotate: 360,
        duration: 20,
        repeat: -1,
        ease: "none",
        transformOrigin: "center center",
        stagger: 0.1
      });
    }, orbitRef);

    return () => ctx.revert();
  }, []);

  return (
    <AnimatedSection id="skills" className="px-6 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <SectionHeading
          eyebrow="Skills"
          title="A toolkit built around software fundamentals, development velocity, and problem solving."
          description="The stack spans language fluency, practical tooling, and the ability to ship clean work under real project constraints."
        />
        <div className="w-full">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:hidden">
            {skills.map((skill) => (
              <div
                key={skill}
                className="glass-panel flex min-h-14 items-center justify-center rounded-2xl px-4 py-3 text-center text-sm text-slate-100"
              >
                {skill}
              </div>
            ))}
          </div>
          <div ref={orbitRef} className="relative mx-auto hidden h-[420px] w-[420px] items-center justify-center md:flex">
            <div className="absolute h-44 w-44 rounded-full border border-cyan-400/20 bg-cyan-400/10 blur-xl" />
            <div className="glass-panel display-font z-10 flex h-32 w-32 items-center justify-center rounded-full text-center text-sm uppercase tracking-[0.35em] text-cyan-100">
              Core
              <br />
              Stack
            </div>
            {skills.map((skill, index) => {
              const angle = (index / skills.length) * Math.PI * 2;
              const radius = 160;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <div
                  key={skill}
                  data-skill-chip
                  className="glass-panel absolute flex h-16 w-32 items-center justify-center rounded-full text-sm text-slate-100"
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                >
                  {skill}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
