import type { MetadataRoute } from "next";
import { site } from "@/lib/config";
import { projectsWithPages } from "@/lib/data/projects";

/**
 * Required by `output: "export"`: these metadata routes read `site.url`, which
 * comes from the environment, so Next treats them as possibly dynamic unless
 * told otherwise. They are resolved once at build time.
 */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/projects",
    ...projectsWithPages.map((project) => `/projects/${project.slug}`),
  ];

  return routes.map((route) => ({
    url: new URL(route, site.url).toString(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
