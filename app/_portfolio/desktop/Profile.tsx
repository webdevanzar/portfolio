import { experience, fullName, skills } from "@/app/_data/profile";

import type { CSSProperties } from "react";

const greeting = "HI! I'M ANZARSHAH";

export function Introduction() {
  return (
    <header className="identity">
      <div>
        <h1 aria-label={greeting}>
          {greeting.split(" ").map((word) => (
            <span key={word} aria-hidden="true" style={{ "--last": word.length - 1 } as CSSProperties}>
              {Array.from(word, (letter, index) => (
                <span key={index} style={{ "--index": index } as CSSProperties}>
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p>
          I’m a full stack engineer based in Kerala, India. I build web apps
          and APIs that help businesses manage orders, take payments and
          stay in touch with customers.
        </p>
      </div>
      <div className="headshot" role="img" aria-label={fullName} />
    </header>
  );
}

const specialties = [
  {
    name: "Backend engineering",
    focus: "APIs, databases and automation",
    description: "I design data models and build services that handle permissions, process payments and run background jobs.",
    tools: [...skills.Backend, "TypeScript", "PostgreSQL", "Redis", "Prisma"],
  },
  {
    name: "Frontend development",
    focus: "Interfaces for web and mobile",
    description: "I turn complex workflows into dashboards, forms and storefronts that work across screen sizes.",
    tools: skills.Frontend,
  },
];

function Tools({ items }: { items: string[] }) {
  return (
    <ul className="tool-list" aria-label="Skills and tools">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}

function Chevron() {
  return (
    <svg className="chevron" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <path d="m4 7 6 6 6-6" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function Expertise() {
  return (
    <>
      <h2>About</h2>
      <div className="expertise">
        {specialties.map(({ name, focus, description, tools }) => (
          <details key={name}>
            <summary>
              <strong>{name}</strong>
              <span>{focus}</span>
              <span>{description}</span>
              <Chevron />
            </summary>
            <div className="expertise-tools">
              <p>Skills &amp; tools</p>
              <Tools items={tools} />
            </div>
          </details>
        ))}
      </div>
    </>
  );
}

export function WorkHistory() {
  return (
    <>
      <h2>Work experience</h2>
      <details className="position">
        <summary>
          <span className="company-mark" aria-hidden="true">O</span>
          <span><strong>Origa Networks</strong>Full Stack Engineer</span>
          <span><time dateTime="2025-04">Apr 2025</time> — Present</span>
          <Chevron />
        </summary>
        <div className="position-info">
          <p>Full-time · On-site · Malappuram, Kerala</p>
          <p>
            I build business management systems, e-commerce platforms and
            WhatsApp Business integrations. I also deploy the services,
            monitor performance and investigate production issues.
          </p>
          <Tools items={experience} />
        </div>
      </details>
    </>
  );
}
