import localFont from "next/font/local";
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

const orbitron = localFont({
  src: "./fonts/orbitron.woff2",
  weight: "400 900",
  variable: "--orbitron",
});

export default function Home() {
  return (
    <div className={`frame ${orbitron.variable}`}>
      <header className="edge mono">
        <div>
          <span>Anzar.sh</span>
          <span>Origin: Kerala</span>
        </div>
        <div className="desktop-only">
          <span>Node.js · TypeScript</span>
          <span>PostgreSQL · Prisma</span>
        </div>
        <div className="mobile-only">
          <span>
            Node.js <small>- API</small>
          </span>
          <span>
            TypeScript <small>- TS</small>
          </span>
        </div>
      </header>
      <main>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="edge mono">
        <div>
          <span>Local Time</span>
          <span className="desktop-only">India / IST</span>
          <span className="mobile-only">India · IST</span>
        </div>
        <Navigation>
          <SocialLinks />
        </Navigation>
        <div className="desktop-only">
          <span>Status: Available</span>
          <span>Mode: Build</span>
        </div>
        <div className="mobile-only">
          <span>
            Status <small>- Open</small>
          </span>
          <span>
            Mode <small>- Build</small>
          </span>
        </div>
      </footer>
    </div>
  );
}
