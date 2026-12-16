import { getImageProps } from "next/image";
import type { Project } from "@/app/_data/projects";

export function ProjectArt({
  project,
  preview = false,
}: {
  project: Project;
  preview?: boolean;
}) {
  const { props } = getImageProps({
    src: project.illustration,
    alt: `${project.title} interface ${preview ? "illustration" : "concept"}`,
    loading: "eager",
    unoptimized: true,
    ...(preview ? { fill: true } : { width: 800, height: 600 }),
  });
  // eslint-disable-next-line @next/next/no-img-element -- Next generates the props server-side for the original, scalable SVG.
  return <img {...props} alt={props.alt} />;
}
