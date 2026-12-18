import { Gallery } from "../Gallery";
import { skills, mobileSkills } from "@/app/_data/profile";
import { Scene } from "../Scene";

function SkillGroups({ groups }: { groups: Record<string, string[]> }) {
  return Object.entries(groups).map(([name, items]) => (
    <article key={name}>
      <h3>{name}</h3>
      <ul className="skill-list">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </article>
  ));
}

export function Skills() {
  return (
    <Scene id="skills">
      <Gallery title="Tech Stack" count={Object.keys(mobileSkills).length}>
        <SkillGroups groups={mobileSkills} />
      </Gallery>
      <ul className="desktop-only tool-list">
        {Object.values(skills).flat().map(item => <li key={item}>{item}</li>)}
      </ul>
      <div className="education">
        <h3>Education</h3>
        <div className="degrees">
          <div>
            <div>
              <h4><span className="desktop-only">Bachelor of Computer Application</span><span className="mobile-only">BCA</span></h4>ISS Arts and Science
              College
            </div>
            <div>
              <span className="mono">2023 — 2026</span>CGPA 7.6
            </div>
          </div>
          <div>
            <div>
              <h4>Higher Secondary<span className="desktop-only"> Education</span></h4>GHSS Vettathur
            </div>
            <div>
              <span className="mono">2021 — 2023</span>81%
            </div>
          </div>
        </div>
      </div>
    </Scene>
  );
}
