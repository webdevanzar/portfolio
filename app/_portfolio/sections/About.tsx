import Image from "next/image";
import { Scene } from "../Scene";

export function About() {
  return (
    <Scene id="about">
      <div className="about-copy">
        <h2>About</h2>
        <p className="lead">
          I’m a backend-focused Full Stack Developer who enjoys building
          reliable systems behind digital products.
        </p>
        <p>
          My work includes SaaS applications, ERP and CRM systems, REST APIs,
          authentication and authorization, role-based access control, payment
          integrations, third-party services, database design and business
          workflow automation.
        </p>
        <p>
          I primarily focus on backend architecture, while also building full
          web and mobile experiences when needed.
        </p>
      </div>
      <div className="geometry">
        <Image
          src="/images/about.png"
          alt=""
          fill
          sizes="(max-width: 767px) 100vw, 340px"
        />
      </div>
    </Scene>
  );
}
