import Image from "next/image";
import { Scene } from "../Scene";

export function About() {
  return (
    <Scene id="about">
      <div className="about-portrait">
        <Image
          src="/images/anzar-laptop.png"
          alt=""
          fill
          sizes="(max-width: 767px) 100vw, 900px"
        />
      </div>
      <div className="about-copy">
        <h2>About</h2>
        <p>
          I’m a <strong>full stack developer</strong> from Kerala. I enjoy
          working on the <strong>backend</strong>, where I design databases,
          build APIs and connect payment services. I especially like turning
          repetitive tasks into <strong>simple workflows</strong>.
          <span className="desktop-only">
            {" "}My work spans SaaS products, ERP and CRM systems.
          </span>
        </p>
      </div>
    </Scene>
  );
}
