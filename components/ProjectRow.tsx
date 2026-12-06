import Link from "next/link";
import { Entry } from "@/components/Section";
import type { Project } from "@/lib/data/projects";

/**
 * A project entry. The name links to its own page when one exists, and the
 * outbound link is bracketed, the way every link to a demo or a tarball was
 * marked before icon fonts existed.
 */
export function ProjectRow({ project }: { project: Project }) {
  const [primaryLink] = project.links;

  return (
    <Entry
      title={
        project.detail ? (
          <Link href={`/projects/${project.slug}`}>{project.name}</Link>
        ) : (
          project.name
        )
      }
      subtitle={project.summary}
      trailing={
        primaryLink ? (
          <a href={primaryLink.href} target="_blank" rel="noopener noreferrer">
            [{primaryLink.label.toLowerCase()}]
          </a>
        ) : null
      }
    />
  );
}
