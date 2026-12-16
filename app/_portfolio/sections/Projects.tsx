import { ProjectPending } from "@/app/_components/ProjectPending";
import Image from "next/image";
import { Icon } from "@/app/_components/Icon";
import { Tags } from "@/app/_components/Tags";
import { Gallery } from "../Gallery";
import Link from "next/link";
import { projects } from "@/app/_data/projects";
import { Scene } from "../Scene";

export function Projects() {
  return (
    <Scene id="projects">
      <Gallery
        title="Projects Showcase"
        count={projects.length}
        description="Production SaaS platforms, communication integrations, and backend engineering systems."
      >
        {projects.map((project) => (
          <article
            className="project"
            key={project.id}
            id={`project-${project.id}`}
          >
            <div className="preview">
              <Image
                src={`/images/${project.id}.svg`}
                alt={`${project.title} interface illustration`}
                loading="eager"
                fill
              />
            </div>
            <div className="project-copy">
              <div className="category mono desktop-only">
                {project.label}
                <Icon name="arrow" size={18} />
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="technologies">
                <span className="mobile-only label">Tech Use</span>
                <Tags
                  items={project.stack}
                  compact={project.stack.filter((t) => t !== "React")}
                />
              </div>
              <Link
                className="details"
                href={`/projects/${project.id}`}
                aria-label={`View Project — ${project.title}`}
              >
                View Project <Icon name="next" />
                <ProjectPending />
              </Link>
            </div>
          </article>
        ))}
      </Gallery>
    </Scene>
  );
}
