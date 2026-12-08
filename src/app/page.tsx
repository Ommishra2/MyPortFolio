import { Header } from '@/components/layout/header';
import { ScrollyHero } from '@/components/sections/scrolly-hero';
import { AboutMeCode } from '@/components/sections/about-me-code';
import { ProjectsSection } from '@/components/sections/projects-section';
import { TopoSection } from '@/components/sections/topo-section';
import { SkillsSection } from '@/components/sections/skills-section';
import { ContactSection } from '@/components/sections/contact-section';
import { Footer } from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0c0c0b]">
      <Header />
      <main className="w-full flex-grow">
        <ScrollyHero />
        <AboutMeCode />
        <ProjectsSection />
        <TopoSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
