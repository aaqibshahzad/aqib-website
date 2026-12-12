import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { TechMarquee } from "@/components/tech-marquee";
import { About, Education } from "@/components/sections";
import { SkillsBento } from "@/components/skills-bento";
import { Architecture } from "@/components/architecture";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { Projects } from "@/components/projects";
import { Contact, Footer } from "@/components/contact";
import { ScrollProgress } from "@/components/scroll-progress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <SkillsBento />
        <Architecture />
        <ExperienceTimeline />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
