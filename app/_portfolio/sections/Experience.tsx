import { Tags } from "@/app/_components/Tags";
import { experience, mobileExperience } from "@/app/_data/profile";
import { Scene } from "../Scene";

export function Experience() {
  return (
    <Scene id="experience">
      <h2 className="statement">
        Backend first.
        <span>Full-stack when needed.</span>
      </h2>
      <article className="employment">
        <div className="employment-period mono">
          <span>Experience</span>
          <span><time dateTime="2025-05">May 2025</time> — Present</span>
        </div>
        <header>
          <h3>Origa Networks</h3>
          <p>Full Stack Developer <span>· Ernakulam, India</span></p>
        </header>
        <p>
          I build the APIs and databases behind our SaaS products. I also work
          on the interfaces people use to manage their day-to-day tasks.
        </p>
        <Tags items={experience} compact={mobileExperience} />
      </article>
    </Scene>
  );
}
