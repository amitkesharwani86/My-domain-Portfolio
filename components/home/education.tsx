import { GraduationCap } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

const education = [
  {
    title: "B.Tech CSE",
    institution: "United University",
    period: "2023 - Present"
  },
  {
    title: "Intermediate",
    institution: "Bhavans Mehta Vidya Asharam",
    period: "2022"
  },
  {
    title: "High School",
    institution: "M.V Convent School",
    period: "2020"
  }
];

export function EducationSection() {
  return (
    <AnimatedSection className="px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        <SectionHeading
          eyebrow="Education"
          title="A learning journey grounded in core computer science and continuous growth."
          description="From academic foundations to real-world problem solving, Amit’s path reflects curiosity, consistency, and a strong technical trajectory."
        />
        <div className="relative pl-6 md:pl-10">
          <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-cyan-400 via-cyan-300/40 to-transparent" />
          <div className="space-y-8">
            {education.map((item) => (
              <div key={item.title} className="relative rounded-[1.75rem] border border-cyan-400/10 bg-white/5 p-6">
                <div className="absolute -left-[2.05rem] top-8 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/40 bg-[#081121] text-cyan-300 md:-left-[3rem]">
                  <GraduationCap size={18} />
                </div>
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="display-font text-xl text-white">{item.title}</h3>
                    <p className="mt-2 text-slate-300">{item.institution}</p>
                  </div>
                  <span className="rounded-full border border-cyan-400/15 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-200">
                    {item.period}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
