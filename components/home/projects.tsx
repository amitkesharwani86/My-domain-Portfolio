import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { TiltCard } from "@/components/tilt-card";

const projectLinks = [
  {
    title: "Steganography Tool",
    description: "A security-focused project designed to hide sensitive information inside media with a practical, user-oriented interface.",
    href: "https://github.com/amitkesharwani86/Stagnography-project",
    stack: ["Python", "Security", "UI"]
  },
  {
    title: "Voice Assistant Chatbot",
    description: "A conversational assistant project exploring voice-driven interactions, automation workflows, and Python-based logic.",
    href: "https://github.com/amitkesharwani86/Python-Chatbot-",
    stack: ["Python", "AI", "Voice"]
  }
];

const research = [
  "Springer Publications",
  "NIT Patna Conference",
  "Cybersecurity + Ethical Hacking"
];

export function ProjectsSection() {
  return (
    <AnimatedSection id="projects" className="px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        <SectionHeading
          eyebrow="Projects & Research"
          title="Applied work spanning secure systems, automation, and technical research."
          description="The portfolio combines project execution with research credibility, highlighting both implementation skill and curiosity-driven exploration."
        />
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-6">
            {projectLinks.map((project) => (
              <TiltCard key={project.title}>
                <div className="glass-panel rounded-[1.75rem] p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="display-font text-2xl text-white">{project.title}</h3>
                      <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">{project.description}</p>
                    </div>
                    <Link
                      href={project.href}
                      target="_blank"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-400/10 text-cyan-200 transition hover:bg-cyan-400 hover:text-slate-950"
                    >
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-cyan-400/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-100"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
          <div className="glass-panel rounded-[1.75rem] p-7">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
              <Award size={20} />
            </div>
            <h3 className="display-font text-2xl text-white">Research Highlights</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Amit’s research profile adds strong academic depth to the portfolio and shows continued engagement with cybersecurity-focused technical communities.
            </p>
            <div className="mt-8 space-y-4">
              {research.map((item) => (
                <div key={item} className="rounded-2xl border border-cyan-400/10 bg-white/5 px-5 py-4 text-slate-200">
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "https://drive.google.com/file/d/1U8EkXKeowOvidZv4rviELrqT1Ei2K3qk/view",
                "https://drive.google.com/file/d/1rHwcQHadQmhLsznW5HyFKzq1q09ADGuB/view",
                "https://drive.google.com/file/d/1kYZWiDH8KslZf6wGR0JDBIvRFvoBVUYS/view",
                "https://drive.google.com/file/d/1vIV3jrVmDeGUeKMTFOyQH5jymA8IXs1O/view",
                "https://drive.google.com/file/d/1oUKh8NPpLG_Y8gN2CwrhTYnRs6PHuMz6/view",
                "https://drive.google.com/file/d/1kVWeBaj1FPoFfA4c7qJE5yXWyjaLakqp/view",
                "https://drive.google.com/file/d/1cmtvMcxZmehgYJXPUAYcPdV_DNp5Xcs1/view"
              ].map((link, index) => (
                <Link
                  key={link}
                  href={link}
                  target="_blank"
                  className="rounded-full border border-purple-400/20 bg-purple-400/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-purple-100 transition hover:border-purple-300/45"
                >
                  Certificate {index + 1}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
