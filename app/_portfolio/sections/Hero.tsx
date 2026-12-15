import { Icon } from "@/app/_components/Icon";
import { SocialLinks } from "@/app/_components/SocialLinks";
import { Scene } from "../Scene";

export function Hero() {
  return (
    <Scene id="home">
      <p className="intro">Hi, I am</p>
      <h1>Anzar Shah</h1>
      <p className="role">
        <span>Backend Developer</span>
        <span className="desktop-only"> • </span>
        <Icon name="verified" size={14} />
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
