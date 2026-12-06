import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailSection } from "@/components/DetailSection";
import { ExternalLink } from "@/components/ExternalLink";
import { Sidebar } from "@/components/Sidebar";
import { SiteFooter } from "@/components/SiteFooter";
import { getProject, projectsWithPages } from "@/lib/data/projects";

/** One rendered section of a project page. */
type DetailBlock = {
  title: string;
  items?: ReadonlyArray<string>;
  variant?: "list" | "prose" | "inline";
  children?: ReactNode;
};

export function generateStaticParams() {
  return projectsWithPages.map((project) => ({ slug: project.slug }));
}

/** Only the slugs above are valid; anything else 404s instead of rendering. */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.name,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project?.detail) notFound();

  const { detail } = project;

  // Only sections with verified content appear, so the numbering is computed
  // from what actually renders rather than from a fixed list.
  const allSections: DetailBlock[] = [
    { title: "Overview", items: detail.overview, variant: "prose" },
    { title: "Problem", items: detail.problem, variant: "prose" },
    { title: "Contributions", items: detail.contributions },
    { title: "Architecture", items: detail.architecture },
    { title: "Stack", items: detail.stack, variant: "inline" },
    { title: "Challenges", items: detail.challenges },
    { title: "Results", items: detail.results },
    { title: "Lessons", items: detail.lessons },
    ...(project.links.length > 0
      ? [
          {
            title: "Links",
            children: (
              <p className="text-[0.98rem]">
                {project.links.map((link, i) => (
                  <span key={link.href}>
                    {i > 0 && <span className="text-rule"> · </span>}
                    <ExternalLink href={link.href}>{link.label}</ExternalLink>
                  </span>
                ))}
              </p>
            ),
          },
        ]
      : []),
  ];

  const sections = allSections.filter(
    (s) => (s.items && s.items.length > 0) || s.children,
  );

  return (
    <main className="grid gap-x-10 gap-y-8 md:grid-cols-[15rem_minmax(0,1fr)]">
      <Sidebar asLink />

      <div>
        <p className="text-[0.95rem]">
          <Link href="/projects">[ back to projects ]</Link>
        </p>

        <header className="mt-5 border-b border-rule pb-3">
          <h2 className="text-[1.5rem] font-bold">{project.name}</h2>
          <p className="mt-1 max-w-[60ch] text-muted italic">
            {project.summary}
          </p>
        </header>

        {sections.map((section) => (
          <DetailSection
            key={section.title}
            title={section.title}
            items={section.items}
            variant={section.variant}
          >
            {section.children}
          </DetailSection>
        ))}

        <SiteFooter />
      </div>
    </main>
  );
}
