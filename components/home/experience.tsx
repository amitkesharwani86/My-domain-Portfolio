import { BriefcaseBusiness } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { TiltCard } from "@/components/tilt-card";

const experiences = [
  {
    company: "Nadcab Labs",
    role: "Frontend Developer Intern",
    summary: "Worked on interactive user interfaces with a focus on responsive design, clean UI delivery, and implementation quality."
  },
  {
    company: "Prodesk IT",
    role: "Backend Developer Intern",
    summary: "Contributed to backend development tasks around application logic, data handling, and structured problem solving."
  }
];

export function ExperienceSection() {
  return (
    <AnimatedSection className="px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        <SectionHeading
          eyebrow="Experience"
          title="Internship exposure across the frontend and backend stack."
          description="Amit has worked in both interface-focused and server-side roles, building the kind of versatility recruiters look for in fast-growing engineering talent."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {experiences.map((experience) => (
            <TiltCard key={experience.company}>
              <div className="glass-panel rounded-[1.75rem] p-7">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                  <BriefcaseBusiness size={20} />
                </div>
                <div className="space-y-2">
                  <h3 className="display-font text-2xl text-white">{experience.company}</h3>
                  <p className="text-cyan-200">{experience.role}</p>
                  <p className="pt-3 text-sm leading-7 text-slate-300">{experience.summary}</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
