import Link from "next/link";
import { ProjectRow } from "@/components/ProjectRow";
import { Entry, RowList, Section } from "@/components/Section";
import { Sidebar } from "@/components/Sidebar";
import { SiteFooter } from "@/components/SiteFooter";
import { education, site } from "@/lib/config";
import { experience } from "@/lib/data/experience";
import { featuredProjects, projects } from "@/lib/data/projects";
import { research } from "@/lib/data/research";

export default function Home() {
  const hasMoreProjects = projects.length > featuredProjects.length;

  return (
    <main className="grid gap-x-10 gap-y-8 md:grid-cols-[15rem_minmax(0,1fr)]">
      <Sidebar />

      {/* One stacked column: side-by-side blocks left ragged dead space under
          whichever of the pair was shorter. */}
      <div>
        <Section title="About">
          <div className="max-w-[70ch] space-y-2.5">
            {site.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section title="Experience" id="experience">
          <RowList>
            {experience.map((role) => (
              <Entry
                key={`${role.organization}-${role.title}`}
                title={role.title}
                trailing={role.period}
                subtitle={
                  role.institution
                    ? `${role.organization}, ${role.institution}`
                    : role.organization
                }
                note={role.impact}
              />
            ))}
          </RowList>
        </Section>

        <Section title="Projects" id="projects">
          <RowList>
            {featuredProjects.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </RowList>
          {hasMoreProjects && (
            <p className="mt-2.5 text-[0.95rem]">
              <Link href="/projects">[ all projects ]</Link>
            </p>
          )}
        </Section>

        <Section title="Manuscripts" id="research">
          <RowList>
            {research.map((item) => (
              <Entry
                key={item.title}
                title={item.title}
                trailing={item.year}
                subtitle={item.authors}
              />
            ))}
          </RowList>
        </Section>

        <Section title="Education" id="education">
          <RowList>
            {education.map((item) => (
              <Entry
                key={item.degree}
                title={item.degree}
                trailing={item.year}
                subtitle={item.institution}
                note={item.note}
              />
            ))}
          </RowList>
        </Section>

        <SiteFooter />
      </div>
    </main>
  );
}
