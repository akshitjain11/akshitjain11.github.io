import type { MetadataRoute } from "next";
import { site } from "@/lib/config";

/**
 * Required by `output: "export"`: these metadata routes read `site.url`, which
 * comes from the environment, so Next treats them as possibly dynamic unless
 * told otherwise. They are resolved once at build time.
 */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
