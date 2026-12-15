import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/app/_data/projects";
import { Icon } from "@/app/_components/Icon";
import { Workflow } from "./Workflow";
import styles from "./project.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}

function findProject(slug: string) {
  return projects.find((project) => project.id === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  return {
    title: `${project.title} — Anzar Shah`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const number = (n: number) => String(n).padStart(2, "0");
  return (
    <main key={project.id} className={styles.page} data-project={project.id}>
      <div className={styles.content}>
        <nav className={styles.navigation} aria-label="Project navigation">
          <Link className={styles.back} href={`/#project-${project.id}`}>
            <Icon name="arrow" size={18} /> All projects
          </Link>
          <span className="mono">
            Project {number(index + 1)} / {number(projects.length)}
          </span>
        </nav>

        <header className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>{project.category}</p>
            <h1>{project.title}</h1>
            <p className={styles.summary}>{project.description}</p>
            <a href="#workflow" className={styles.explore}>
              Explore the workflow <Icon name="arrow" size={18} />
            </a>
          </div>
          <figure className={styles.visual}>
            <Image
              src={`/images/${project.id}.svg`}
              width={800}
              height={600}
              alt={`${project.title} interface concept`}
              loading="eager"
            />
          </figure>
        </header>

        <section className={styles.overview}>
          <div>
            <h2>What I built</h2>
            <p>{project.overview}</p>
            <p>{project.approach}</p>
          </div>
          <dl className={styles.facts}>
            <dt className={styles.eyebrow}>My role</dt>
            <dd>{project.role}</dd>
            <dt className={styles.eyebrow}>Tech stack</dt>
            <dd>
              <ul className={styles.chips}>
                {project.stack.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </dd>
          </dl>
        </section>

        <Workflow key={project.id} workflow={project.workflow} />

        <section className={styles.features}>
          <h2>Key capabilities</h2>
          <ul>
            {project.capabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <Link href={`/projects/${next.id}`} className={styles.next}>
          <div>
            <span className={styles.eyebrow}>Next project</span>
            <h2>{next.title}</h2>
          </div>
          <Icon name="arrow" size={32} />
        </Link>
      </div>
    </main>
  );
}
