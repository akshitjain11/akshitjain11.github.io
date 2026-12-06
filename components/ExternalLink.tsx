import type { ReactNode } from "react";

/**
 * An outbound link with a subtle trailing arrow. The arrow is decorative; the
 * accessible name comes from the link text, with a hint that it opens away
 * from the site.
 */
export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <span aria-hidden className="ml-[0.2em] text-[0.78em] text-faint">
        ↗
      </span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
