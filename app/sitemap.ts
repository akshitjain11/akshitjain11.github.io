import type { MetadataRoute } from "next";
import { site } from "@/lib/config";
import { projectsWithPages } from "@/lib/data/projects";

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
