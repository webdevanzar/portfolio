import { HeroActions } from "./HeroActions";
import { SocialLinks } from "@/app/_components/SocialLinks";
import { Scene } from "../Scene";
import { fullName } from "@/app/_data/profile";
import { Icon } from "@/app/_components/Icon";
import { Introduction } from "../desktop/Profile";

export function Hero() {
  return (
    <Scene id="home" desktop={<Introduction />}>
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
      <p className="role">Full Stack Engineer</p>
      <p className="summary">
        I build web apps from scratch and keep them running in production.
      </p>
      <SocialLinks />
      <HeroActions><Icon name="download" /></HeroActions>
    </Scene>
  );
}
