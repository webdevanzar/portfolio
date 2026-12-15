import { Tags } from "@/app/_components/Tags";
import { Gallery } from "../Gallery";
import { skills, mobileSkills } from "@/app/_data/profile";
import { Scene } from "../Scene";

function SkillCards({ groups }: { groups: Record<string, string[]> }) {
  return Object.entries(groups).map(([name, items]) => (
    <article key={name}>
      <h3>{name}</h3>
      <Tags items={items} />
    </article>
  ));
}

export function Skills() {
  return (
    <Scene id="skills">
      <Gallery title="Tech Stack" count={Object.keys(mobileSkills).length}>
        <SkillCards groups={mobileSkills} />
      </Gallery>
      <div className="desktop-only skills-grid">
        <SkillCards groups={skills} />
      </div>
      <div className="education">
        <h3>Education</h3>
        <p className="mobile-only">
          BCA · ISS Arts &amp; Science College (2023–2026 · CGPA 7.6)
        </p>
        <p className="mobile-only">
          Higher Secondary · GHSS Vettathur (2021–2023 · 81%)
        </p>
        <div className="desktop-only degrees">
          <div>
            <div>
              <h4>Bachelor of Computer Application</h4>ISS Arts and Science
              College
            </div>
            <div>
              <span className="mono">2023 — 2026</span>CGPA 7.6
            </div>
          </div>
          <div>
            <div>
              <h4>Higher Secondary Education</h4>GHSS Vettathur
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
