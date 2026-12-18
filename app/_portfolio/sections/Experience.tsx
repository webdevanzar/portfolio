import { Tags } from "@/app/_components/Tags";
import { experience, mobileExperience } from "@/app/_data/profile";
import { Scene } from "../Scene";
import { WorkHistory } from "../desktop/Profile";

export function Experience() {
  return (
    <Scene id="experience" desktop={<WorkHistory />}>
      <h2 className="statement">
        Full Stack{" "}
        <span>Engineer</span>
      </h2>
      <article className="employment">
        <div className="employment-period mono">
          <span>Experience</span>
          <span><time dateTime="2025-04">Apr 2025</time> — Present</span>
        </div>
        <header>
          <h3>Origa Networks</h3>
          <p>Full-time · On-site</p>
          <span>Malappuram, Kerala, India</span>
        </header>
        <p>
          I work on business management systems, e-commerce platforms and
          WhatsApp Business tools, from design through deployment.
        </p>
        <p>
          I build interfaces and APIs, design databases, connect third-party
          services and automate workflows. I also maintain production
          infrastructure to keep applications fast and reliable as they grow.
        </p>
        <Tags items={experience} compact={mobileExperience} />
      </article>
    </Scene>
  );
}
