import type { Metadata } from "next";
import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { ProjectRow } from "@/components/ProjectRow";
import { RowList, Section } from "@/components/Section";
import { SiteFooter } from "@/components/SiteFooter";
import { projects } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected software, research and side projects by Akshit Jain.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main className="grid gap-x-10 gap-y-8 md:grid-cols-[15rem_minmax(0,1fr)]">
      <Sidebar asLink />

      <div>
        <p className="text-[0.95rem]">
          <Link href="/">[ home ]</Link>
        </p>

        <Section title="All projects">
          <RowList>
            {projects.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </RowList>
        </Section>

        <SiteFooter />
      </div>
    </main>
  );
}
