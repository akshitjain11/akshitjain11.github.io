import type { ReactNode } from "react";
import { Section } from "@/components/Section";

/**
 * A project-page section, using the same maroon heading and gold rule as the
 * homepage so the two page types read as one site.
 *
 * Renders nothing when there is no content, which is how project pages omit
 * headings whose facts could not be verified, rather than padding them out.
 */
export function DetailSection({
  title,
  items,
  variant = "list",
  children,
}: {
  title: string;
  items?: ReadonlyArray<string>;
  variant?: "list" | "prose" | "inline";
  children?: ReactNode;
}) {
  const hasItems = items !== undefined && items.length > 0;
  if (!hasItems && !children) return null;

  return (
    <Section title={title}>
      <div className="max-w-[72ch]">
        {hasItems && variant === "prose" && (
          <div className="space-y-3">
            {items.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        )}
        {hasItems && variant === "list" && (
          <ul className="list-disc space-y-1.5 pl-5 text-[0.98rem] text-muted marker:text-gold">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {hasItems && variant === "inline" && (
          <p className="text-[0.98rem] text-muted">
            {items.map((item, i) => (
              <span key={item}>
                {i > 0 && <span className="text-rule"> · </span>}
                {item}
              </span>
            ))}
          </p>
        )}
        {children}
      </div>
    </Section>
  );
}
