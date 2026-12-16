import { Icon } from "@/app/_components/Icon";
import { SocialLinks } from "@/app/_components/SocialLinks";
import { Scene } from "../Scene";

export function Hero() {
  return (
    <Scene id="home">
      <div className="hero-title">
        <p className="intro">Hi, I’m</p>
        <h1 aria-label="Anzar Shah">
          {Array.from("Anzar Shah", (letter, index) => (
            <span
              aria-hidden="true"
              key={index}
              style={{ animationDelay: `${index * 38}ms` }}
            >
              {letter}
            </span>
          ))}
        </h1>
      </div>
      <p className="role">
        <span>Backend Developer</span>
        <span aria-hidden="true">·</span>
        <span>Full Stack Developer</span>
      </p>
      <p className="summary">
        I build scalable backend systems, SaaS platforms and full-stack products
        using Node.js, TypeScript and PostgreSQL.
      </p>
      <SocialLinks />
      <div className="actions">
        <a href="#projects" className="pill primary">
          View Projects
        </a>
        <a href="/Anzar-Shah-CV.pdf" download className="pill">
          <Icon name="download" />
          Download CV
        </a>
      </div>
    </Scene>
  );
}
