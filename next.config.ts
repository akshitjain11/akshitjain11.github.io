import path from "node:path";
import type { NextConfig } from "next";

/**
 * This site is entirely static: every route is prerendered at build time and
 * nothing reads request-time data. That is what makes `output: "export"`
 * viable, and `export` is what lets GitHub Pages host it with no Node server.
 *
 * `cacheComponents` / `partialPrefetching` are deliberately left off. Under
 * Cache Components a dynamic segment streams a static shell before
 * `notFound()` resolves, so an unknown /projects/<slug> answered 200 with an
 * empty document instead of 404. Cache Components also forbids
 * `export const dynamicParams = false`, which is what pins the project route
 * to its known slugs. With both flags off, unknown slugs 404 properly.
 */
const nextConfig: NextConfig = {
  // Emits a plain `out/` directory of HTML, CSS and JS. No Node runtime.
  output: "export",

  // The default image loader needs a server to optimize on request, which a
  // static export has no way to provide. The only <Image> on the site is the
  // optional sidebar portrait, served as-is from /public.
  images: { unoptimized: true },

  turbopack: {
    // Pin the workspace root. Without this, Turbopack walks up and finds a
    // stray package-lock.json in the home directory.
    root: path.resolve(import.meta.dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
