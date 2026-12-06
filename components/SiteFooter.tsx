import { links, site } from "@/lib/config";

/** The obligatory "last updated" line, which every such page carried. */
export function SiteFooter() {
  return (
    <footer className="mt-9 border-t border-rule pt-3 pb-10 font-mono text-[0.75rem] text-faint">
      <p>
        {site.name} · <a href={`mailto:${links.email}`}>{links.email}</a>
      </p>
      <p className="mt-1">Last updated: {site.lastUpdated}</p>
    </footer>
  );
}
