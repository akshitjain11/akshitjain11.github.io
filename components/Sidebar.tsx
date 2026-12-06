import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  links,
  profileLinks,
  researchInterests,
  site,
  toolkit,
} from "@/lib/config";

/** A small-caps rail heading in maroon, with a gold keyline under it. */
function RailHeading({ children }: { children: string }) {
  return (
    <>
      <p className="font-mono text-[0.75rem] tracking-wider text-maroon uppercase">
        {children}
      </p>
      <div aria-hidden className="mt-1 h-px w-full bg-gold" />
    </>
  );
}

/**
 * The left column of an academic homepage: name, title, affiliation, contact,
 * toolkit and interests, the layout convention every department page used,
 * rendered without the period's table hacks.
 *
 * Toolkit and interests live here rather than in the main column. It keeps the
 * rail from running empty beside the content, and puts the stack above the
 * fold where it gets read.
 *
 * Not sticky: the rail is now taller than a short viewport, and pinning it
 * would clip the bottom of it.
 */
export function Sidebar({ asLink = false }: { asLink?: boolean }) {
  const name = <span className="text-[1.5rem] leading-tight">{site.name}</span>;

  return (
    <aside className="md:self-start">
      {site.photo && (
        <Image
          src={site.photo}
          alt={site.name}
          width={160}
          height={160}
          priority
          className="mb-4 border border-rule"
        />
      )}

      <h1 className="font-bold">
        {asLink ? (
          <Link
            href="/"
            className="text-ink no-underline visited:text-ink hover:text-maroon"
          >
            {name}
          </Link>
        ) : (
          name
        )}
      </h1>

      <p className="mt-1 text-[0.95rem] text-muted">{site.role}</p>
      <p className="text-[0.95rem] text-muted">{site.affiliation}</p>
      <p className="mt-1 text-[0.95rem] text-faint">{site.location}</p>

      <div className="mt-5 border border-rule">
        <p className="border-b border-rule bg-band px-3 py-1 font-mono text-[0.75rem] tracking-wider uppercase">
          Contact
        </p>
        <ul className="space-y-1 px-3 py-2 text-[0.95rem]">
          {profileLinks.map((link) => (
            <li key={link.href}>
              <span aria-hidden className="text-faint">
                &gt;{" "}
              </span>
              {link.external ? (
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              ) : (
                <a href={link.href}>{link.label}</a>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <RailHeading>Toolkit</RailHeading>
        <dl className="mt-2 space-y-2.5">
          {toolkit.map((group) => (
            <div key={group.group}>
              <dt className="text-[0.88rem] font-bold">{group.group}</dt>
              <dd className="text-[0.88rem] leading-snug text-muted">
                {group.items}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-6">
        <RailHeading>Interests</RailHeading>
        <ul className="mt-2 space-y-0.5 text-[0.88rem] text-muted">
          {researchInterests.map((item) => (
            <li key={item}>
              <span aria-hidden className="text-gold">
                ▪{" "}
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-6 font-mono text-[0.72rem] break-all text-faint">
        {links.email}
      </p>

      <p className="mt-3">
        <ThemeToggle />
      </p>
    </aside>
  );
}
