import { ProjectPending } from "@/app/_components/ProjectPending";
import type { Metadata } from "next";
import { ProjectArt } from "@/app/_components/ProjectArt";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/app/_data/projects";
import { fullName } from "@/app/_data/profile";
import { Icon } from "@/app/_components/Icon";
import { PortfolioFooter } from "@/app/_components/PortfolioFrame";
import { Workflow } from "./Workflow";
import { Preview } from "./Preview";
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
    title: `${project.title} — ${fullName}`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const number = (n: number) => String(n).padStart(2, "0");
  return (
    <>
      <main key={project.id} className={styles.page} data-project={project.id}>
        <nav className={`desktop-only ${styles.navigation}`} aria-label="Project navigation">
          <Link href={"/#project-" + project.id}>
            <Icon name="arrow" size={18} /> All projects
          </Link>
          <div>
            <a href="#overview">Overview</a>
            <a href="#workflow">Workflow</a>
            <a href="#capabilities">Capabilities</a>
          </div>
          <Link href={`/projects/${next.id}`} title={next.title}>
            Next project <Icon name="arrow" size={18} />
            <ProjectPending />
          </Link>
        </nav>
        <div className={styles.content}>
          <header className={styles.hero}>
            <div>
              <p className={styles.eyebrow}>
                {project.category} · {number(index + 1)} / {number(projects.length)}
              </p>
              <h1>{project.title}</h1>
              <p className={styles.summary}>{project.description}</p>
              <a href="#workflow" className={styles.explore}>
                Explore the workflow <Icon name="arrow" size={18} />
              </a>
            </div>
            <figure className={styles.visual}>
              <ProjectArt project={project} />
              <Preview title={project.title}>
                <ProjectArt project={project} />
              </Preview>
            </figure>
          </header>

          <section id="overview" className={styles.overview}>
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

          <Workflow key={project.id} workflow={project.workflow}>
            <Icon name="arrow" size={18} />
          </Workflow>

          <section id="capabilities" className={styles.features}>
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
            <ProjectPending />
          </Link>
        </div>
      </main>
      <PortfolioFooter>
        <Link className={styles.back} href={"/#project-" + project.id} aria-label="All projects">
          <Icon name="arrow" size={20} />
          <span className="desktop-only">All projects</span>
        </Link>
      </PortfolioFooter>
    </>
  );
}
