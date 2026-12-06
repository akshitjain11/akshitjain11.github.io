# Akshit Jain's personal site

An early-2000s academic homepage, built on Next.js (App Router), TypeScript and
Tailwind CSS v4, deployed on Vercel.

Every route is prerendered at build time. There is no database, no API, and no
client-side data fetching.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # optional for local work
npm run dev                  # http://localhost:3000
```

### Scripts

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Dev server with Turbopack                     |
| `npm run build`     | Production build (also runs the type checker) |
| `npm run start`     | Serve the production build                    |
| `npm run lint`      | ESLint                                        |
| `npm run typecheck` | `tsc --noEmit`                                |

`build`, `lint` and `typecheck` all pass clean.

---

## Where the content lives

Nothing is hardcoded in a component. All copy, links and data sit in four
files, and that is where every edit should go:

| File                     | Holds                                                                             |
| ------------------------ | --------------------------------------------------------------------------------- |
| `lib/config.ts`          | Name, bio, role, links, résumé path, interests, education, toolkit, `lastUpdated` |
| `lib/data/experience.ts` | Roles, titles, dates, one-line impact, full résumé bullets                        |
| `lib/data/projects.ts`   | Projects, summaries, links, and full project-page content                         |
| `lib/data/research.ts`   | Manuscript titles, years and author lists                                         |

A few things worth knowing:

- **Résumé**: served at `/Akshit_Jain_Resume.pdf` from `public/`. Replace that
  file to update it; the path is referenced from `lib/config.ts`.
- **Portrait**: `site.photo` is empty, so the sidebar renders without one. Drop
  an image in `public/` and set `photo: "/akshit.jpg"` to switch it on.
- **`site.lastUpdated`**: the footer's "Last updated" line is manual. Bump it
  when the content changes.
- **`role.highlights`**: the full résumé bullets for each job. Not rendered
  (the page shows one impact line per role) but kept as the verified record.

### Sourcing rules

These files are annotated with where each fact came from, and the data layer is
built so that **an unverified fact is an absent field, not a plausible guess**:

- Every `detail` section on a project page is optional. A heading whose facts
  could not be verified is omitted from the rendered page, and the remaining
  sections renumber themselves.
- `contributions` is deliberately absent on multi-author work where the
  individual split is not documented (ScanStudio, Hindsight).
- Research rows show **title, authors and year only**. No venue, no status, no
  "accepted" or "under review", and no manuscript PDFs are served. Unpublished
  drafts are not exposed. Do not add any of this without explicit approval.
- Outbound links are only ones supplied directly, never inferred.

If you add a project, a missing `detail` block means no detail page is generated
for it: `generateStaticParams` is driven by `projectsWithPages`, and
`dynamicParams = false` makes any other slug a real 404.

---

## Design

A period academic homepage, done deliberately rather than as pastiche:

- **Type**: Times New Roman, with Courier for metadata. No webfonts: Times is
  the face being imitated, it is already on every machine, and loading a Google
  font to approximate it would be slower and less accurate.
- **Color**: white page, black text, classic blue hyperlinks with a real
  `:visited` state. Accents are ASU maroon (headings) and gold (keylines,
  bullets). Defined once in `app/globals.css` under `@theme`; no component
  refers to a literal color.
- **Dark mode**: the same palette turned down: warm near-black page, warm
  off-white ink, both accents lightened (ASU maroon at its real value is about
  2:1 against black, so it is raised to a lighter rose). Links keep the
  blue/purple distinction so a visited link still reads as visited.
- **Layout**: a fixed 920px measure, sidebar and content. The sidebar carries
  identity, a bordered contact box, the toolkit and research interests; the main
  column carries About, Experience, Projects, Manuscripts and Education.
- **Rules**: maroon section headings over a gold-then-grey rule; entries
  separated by dotted hairlines.

No shadows, rounded corners, gradients, transitions or animation. The period
had none of them, and the restraint is the point.

### How the theme resolves

1. An inline script in `<head>` (`app/layout.tsx`) runs before first paint: a
   choice stored in `localStorage` wins, otherwise the OS preference decides.
   It stamps `data-theme` on `<html>` either way, so there is no white flash
   for a dark-mode visitor and the toggle always knows what it is showing.
2. `app/globals.css` declares the dark tokens twice: once under
   `@media (prefers-color-scheme: dark)` for visitors with no JavaScript and no
   stored choice, and once under `:root[data-theme="dark"]` so the toggle wins
   in both directions. The media query is guarded with
   `:not([data-theme="light"])` so someone who explicitly picked light is not
   overridden by their OS.
3. `components/ThemeToggle.tsx` reads the attribute off `<html>` with
   `useSyncExternalStore` rather than keeping a second copy in React state. Its
   `getServerSnapshot` returns `null`, which is what the server and the
   hydration render both see, so the markup matches.

This is the only client component on the site; everything else is static.

---

## Routes

| Route                         | Notes                                                                      |
| ----------------------------- | -------------------------------------------------------------------------- |
| `/`                           | About, toolkit, experience, four featured projects, manuscripts, education |
| `/projects`                   | All projects                                                               |
| `/projects/[slug]`            | Prerendered for each project with a `detail` block                         |
| `/sitemap.xml`, `/robots.txt` | Generated from `lib/config.ts` and the project list                        |

---

## Environment

One variable, documented in `.env.example`:

- `NEXT_PUBLIC_SITE_URL`: the canonical origin, no trailing slash. Used for
  `metadataBase` (so Open Graph and canonical URLs are absolute), `sitemap.xml`,
  and the `Sitemap:` line in `robots.txt`. Falls back to `http://localhost:3000`
  so no domain is ever baked in by accident.

---

## Deploying to Vercel

1. Push the repository to GitHub.
2. Import it in Vercel. The Next.js preset needs no changes: no build command
   or output directory overrides.
3. Under **Project Settings → Environment Variables**, set
   `NEXT_PUBLIC_SITE_URL` to the production origin (e.g.
   `https://your-domain.com`) for Production and Preview.
4. Deploy. Add a custom domain under **Settings → Domains**, then confirm
   `NEXT_PUBLIC_SITE_URL` matches it, since the sitemap and canonical tags are
   generated from it at build time.

---

## Notes

- `next.config.ts` deliberately leaves `cacheComponents` and
  `partialPrefetching` off. Under Cache Components a dynamic segment streams its
  static shell before `notFound()` resolves, so an unknown `/projects/<slug>`
  answered `200` with an empty document instead of `404`; Cache Components also
  forbids `dynamicParams = false`.
- `turbopack.root` is pinned to the project directory so the build does not walk
  up and pick up an unrelated lockfile from the home directory.
