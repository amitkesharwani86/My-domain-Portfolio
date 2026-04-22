import { ShieldCheck, Code2, Cpu } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { AnimatedSection } from "@/components/animated-section";

const cards = [
  {
    title: "Engineering Mindset",
    text: "Focused on scalable interfaces, backend logic, and efficient problem solving with a strong DSA foundation.",
    icon: Code2
  },
  {
    title: "Security-Oriented Thinking",
    text: "Research and project work in Cyber Security and Ethical Hacking help shape a more defensive product mindset.",
    icon: ShieldCheck
  },
  {
    title: "Hands-On Builder",
    text: "Internship experience across frontend and backend teams has sharpened delivery, debugging, and collaboration skills.",
    icon: Cpu
  }
];

export function AboutSection() {
  return (
    <AnimatedSection id="about" className="px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        <SectionHeading
          eyebrow="About"
          title="Crafting performant, secure, and visually rich digital experiences."
          description="Amit blends software engineering fundamentals with curiosity for product design, cybersecurity, and algorithmic thinking. The result is a profile built for both technical depth and polished execution."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="glass-panel rounded-[1.75rem] p-6">
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                  <Icon />
                </div>
                <h3 className="display-font text-xl text-white">{card.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{card.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
