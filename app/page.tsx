import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  AboutSection,
  BlogPreviewSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  Hero,
  ProjectsSection,
  SkillsSection
} from "@/components/home";
import { BackgroundShell } from "@/components/three/background-shell";

export default function HomePage() {
  return (
    <main className="relative">
      <BackgroundShell />
      <Navbar />
      <div className="section-grid relative z-10">
        <Hero />
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <BlogPreviewSection />
        <ContactSection />
      </div>
      <Footer />
    </main>
  );
}
