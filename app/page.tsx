import { PortfolioFooter } from "./_components/PortfolioFrame";
import { SocialLinks } from "@/app/_components/SocialLinks";
import { Navigation } from "./_portfolio/Navigation";
import { Hero } from "./_portfolio/sections/Hero";
import { Projects } from "./_portfolio/sections/Projects";
import { About } from "./_portfolio/sections/About";
import { Experience } from "./_portfolio/sections/Experience";
import { Skills } from "./_portfolio/sections/Skills";
import { Contact } from "./_portfolio/sections/Contact";
import "./_portfolio/portfolio.css";
import "./_portfolio/mobile/mobile.css";
import "./_portfolio/sections/about.css";
import "./_portfolio/sections/experience.css";
import "./_portfolio/sections/skills.css";
import "./_portfolio/desktop/desktop.css";

export default function Home() {
  return (
    <>
      <main className="stages">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <PortfolioFooter>
        <Navigation>
          <SocialLinks />
        </Navigation>
      </PortfolioFooter>
    </>
  );
}
