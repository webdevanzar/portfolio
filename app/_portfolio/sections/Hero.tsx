import { Icon } from "@/app/_components/Icon";
import { SocialLinks } from "@/app/_components/SocialLinks";
import { Scene } from "../Scene";
import { fullName } from "@/app/_data/profile";

export function Hero() {
  return (
    <Scene id="home">
      <div className="hero-title">
        <p className="intro">Hi, I’m</p>
        <h1 aria-label={fullName}>
          {Array.from(fullName, (letter, index) => (
            <span
              className={index === fullName.indexOf(" ") ? "name-break" : undefined}
              aria-hidden="true"
              key={index}
              style={{ animationDelay: `${index * 24}ms` }}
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
        I build software that makes everyday tasks easier. I care about the
        details that make a product feel simple to use and reliable over time.
      </p>
      <SocialLinks />
      <div className="actions">
        <a href="#projects" className="pill primary">
          View Projects
        </a>
        <a href="/Anzar-Shah-CV.pdf" download="Muhammed-Anzar-Shah-CV.pdf" className="pill">
          <Icon name="download" />
          Download CV
        </a>
      </div>
    </Scene>
  );
}
