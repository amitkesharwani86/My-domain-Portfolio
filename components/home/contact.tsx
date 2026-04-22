import Link from "next/link";
import { Mail, PhoneCall } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site";

export function ContactSection() {
  return (
    <AnimatedSection id="contact" className="px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="glass-panel rounded-[2rem] p-8 md:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <SectionHeading
              eyebrow="Contact"
              title="Open to impactful opportunities, research collaborations, and engineering conversations."
              description="If you’re hiring, building, or exploring a technical collaboration, Amit is ready to connect."
            />
            <div className="grid gap-4">
              <Link
                href={`mailto:${siteConfig.email}`}
                className="flex items-center justify-between rounded-[1.5rem] border border-cyan-400/10 bg-white/5 px-5 py-4 transition hover:border-cyan-300/35"
              >
                <span className="flex items-center gap-3 text-slate-100">
                  <Mail size={18} className="text-cyan-300" />
                  {siteConfig.email}
                </span>
                <span className="text-xs uppercase tracking-[0.3em] text-cyan-200">Email</span>
              </Link>
              <Link
                href={`tel:${siteConfig.phone}`}
                className="flex items-center justify-between rounded-[1.5rem] border border-cyan-400/10 bg-white/5 px-5 py-4 transition hover:border-cyan-300/35"
              >
                <span className="flex items-center gap-3 text-slate-100">
                  <PhoneCall size={18} className="text-cyan-300" />
                  {siteConfig.phone}
                </span>
                <span className="text-xs uppercase tracking-[0.3em] text-cyan-200">Phone</span>
              </Link>
              <div className="rounded-[1.5rem] border border-purple-400/10 bg-purple-400/10 p-5 text-sm leading-7 text-slate-200">
                Strong fit for frontend engineering, backend development, portfolio-ready project work, and technical content around C++, DSA, and cybersecurity.
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
