import type { ReactNode } from "react";

/**
 * Section heading in ASU maroon over a gold-then-grey rule, the period's
 * coloured heading bar, trimmed down to a single line of weight.
 */
export function Section({
  title,
  children,
  id,
}: {
  title: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="mt-7 first:mt-0">
      <h2 className="text-[1.3rem] font-bold text-maroon">{title}</h2>
      <div aria-hidden className="mt-1 flex">
        <div className="h-[3px] w-12 bg-gold" />
        <div className="h-[3px] flex-1 bg-band" />
      </div>
      <div className="mt-3">{children}</div>
    </section>
  );
}

/** Entries separated by dotted rules, the way a 2003 publication list was. */
export function RowList({ children }: { children: ReactNode }) {
  return <div className="divide-y divide-rule divide-dotted">{children}</div>;
}

/**
 * One entry. Everything but `title` is optional, so an entry with nothing
 * verified beyond its name still renders cleanly.
 */
export function Entry({
  title,
  trailing,
  subtitle,
  note,
}: {
  title: ReactNode;
  trailing?: ReactNode;
  subtitle?: ReactNode;
  note?: ReactNode;
}) {
  return (
    <div className="py-2.5 first:pt-0 last:pb-0">
      <div className="flex items-baseline justify-between gap-x-4">
        <h3 className="font-bold">{title}</h3>
        {trailing && (
          <span className="shrink-0 font-mono text-[0.78rem] whitespace-nowrap text-faint">
            {trailing}
          </span>
        )}
      </div>
      {subtitle && (
        <p className="text-[0.98rem] text-muted italic">{subtitle}</p>
      )}
      {note && <p className="max-w-[72ch] text-[0.98rem] text-note">{note}</p>}
    </div>
  );
}
