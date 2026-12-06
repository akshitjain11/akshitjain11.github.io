import path from "node:path";
import type { NextConfig } from "next";

/**
 * This site is entirely static — every route is prerendered at build time and
 * nothing reads request-time data.
 *
 * `cacheComponents` / `partialPrefetching` are deliberately left off. Under
 * Cache Components a dynamic segment streams a static shell before
 * `notFound()` resolves, so an unknown /projects/<slug> answered 200 with an
 * empty document instead of 404. Cache Components also forbids
 * `export const dynamicParams = false`, which is what pins the project route
 * to its known slugs. With both flags off, unknown slugs 404 properly.
 */
const nextConfig: NextConfig = {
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
