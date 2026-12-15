import { Tags } from "@/app/_components/Tags";
import { experience, mobileExperience } from "@/app/_data/profile";
import { Scene } from "../Scene";

export function Experience() {
  return (
    <Scene id="experience">
      <div className="statement">
        <h2>
          Backend first.
          <br />
          <span>Full-stack when needed.</span>
        </h2>
        <p className="lead desktop-only">
          I focus on designing reliable APIs, databases, authentication systems,
          business logic and integrations — while still being comfortable
          building the complete product experience.
        </p>
      </div>
      <h2 className="desktop-only">Experience</h2>
      <div className="timeline">
        <article>
          <header>
            <div>
              <span className="mono mobile-only">
                Experience · May 2025 — Present
              </span>
              <h3>Origa Networks</h3>
              <p>
                Full Stack Developer
                <span className="mobile-only"> · Ernakulam, India</span>
              </p>
            </div>
            <div className="desktop-only">
              <span className="mono">May 2025 — Present</span>
              <span>Ernakulam, India</span>
            </div>
          </header>
          <p>
            Working across backend and full-stack development for production
            SaaS applications, with primary responsibility around backend
            architecture, APIs, databases and business workflows.
          </p>
          <Tags items={experience} compact={mobileExperience} />
        </article>
      </div>
    </Scene>
  );
}
