/**
 * Centralized site configuration.
 *
 * Every piece of personal information and every outbound link on the site is
 * read from this file. Nothing here is invented: each value is transcribed
 * from the resume in `public/Akshit_Jain_Resume.pdf` or from a source noted
 * inline. If a value cannot be verified it is left as an empty string, and
 * the components skip rendering it rather than guessing.
 */

export const site = {
  name: "Akshit Jain",
  location: "Tempe, Arizona",
  /** Short introduction used on the homepage and in page metadata. */
  intro:
    "Computer Science M.S. student at Arizona State University, working at the intersection of software engineering, applied AI and research.",
  /** Shown under the name in the sidebar, academic-homepage style. */
  role: "M.S. Student, Computer Science",
  affiliation: "Arizona State University",
  /**
   * Portrait for the sidebar. Left empty on purpose. Drop a file in
   * `public/` (e.g. "/akshit.jpg") and set the path here to switch it on. The
   * sidebar renders without it until then rather than shipping a placeholder.
   */
  photo: "",
  /**
   * First person, plainly stated. Every claim traces to the resume, to the lab
   * names Akshit supplied, or to the manuscripts in `lib/data/research.ts`,
   * and no venue or publication status is asserted anywhere in it.
   */
  bio: [
    "I'm a Computer Science M.S. student at Arizona State University, graduating in December 2026. I work on software engineering, applied AI and research, mostly where the three overlap.",
    "Right now I'm a software developer in the VADER Lab, building retrieval and evaluation pipelines for citation analysis. Before that I was a research assistant in the Sonoran Visualization Lab, working on AI bias in human-AI collaboration and the user studies around it, and a full-stack intern at Scapade.",
    "I've contributed to manuscripts on citation analysis, nondestructive book digitization, and provenance in AI-assisted decision making.",
  ],
  /** Manually maintained; update it when the content changes. */
  lastUpdated: "December 2026",
  /**
   * Canonical origin, used for metadataBase, sitemap.xml and robots.txt.
   * Set NEXT_PUBLIC_SITE_URL in the environment (see .env.example). Falls back
   * to localhost so the build never bakes in a domain that may not be yours.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

/**
 * Contact and profile links.
 *
 * - email, github: from the resume header.
 * - linkedin: from the author's previous portfolio (PersonalPortfolio/index.html).
 * - resume: served from /public.
 *
 * The phone number on the resume is deliberately not published here; publishing
 * it on a public page invites unsolicited contact. Add it only if you want it
 * to appear.
 */
export const links = {
  email: "akshitjain434303@gmail.com",
  github: "https://github.com/akshitjain11",
  linkedin: "https://www.linkedin.com/in/akshit-jain-8a6326206",
  resume: "/Akshit_Jain_Resume.pdf",
} as const;

/** Rendered as the inline link row under the introduction. */
export const profileLinks: ReadonlyArray<{
  label: string;
  href: string;
  external: boolean;
}> = [
  { label: "GitHub", href: links.github, external: true },
  { label: "LinkedIn", href: links.linkedin, external: true },
  { label: "Email", href: `mailto:${links.email}`, external: false },
  { label: "Résumé", href: links.resume, external: false },
];

/**
 * Research interests, as listed by Akshit on his previous portfolio, with the
 * applied-AI areas his resume evidences.
 */
export const researchInterests: ReadonlyArray<string> = [
  "Applied AI and LLM systems",
  "Retrieval-augmented generation",
  "Human-computer interaction",
  "Information visualization",
  "Agent evaluation",
];

/** Degrees, transcribed from the resume's education section. */
export const education: ReadonlyArray<{
  degree: string;
  institution: string;
  year: string;
  note?: string;
}> = [
  {
    degree: "M.S. in Computer Science",
    institution: "Arizona State University",
    year: "Expected 2026",
  },
  {
    degree: "B.S. in Computer Science",
    institution: "Arizona State University",
    year: "2025",
    note: "Summa cum laude · GPA 3.83 · Dean's List (6 semesters)",
  },
];

/**
 * Toolkit, grouped as on the resume's skills section and trimmed to what is
 * actually worth scanning. Nothing here is added that the resume does not list.
 */
export const toolkit: ReadonlyArray<{ group: string; items: string }> = [
  {
    group: "Languages",
    items: "Python · TypeScript · Java · C++ · Go · R",
  },
  {
    group: "AI/ML",
    items:
      "PyTorch · scikit-learn · RAG · agentic AI · embeddings · LLM evaluation",
  },
  {
    group: "Backend",
    items: "FastAPI · Node.js · Next.js · React · PostgreSQL · Redis · MongoDB",
  },
  {
    group: "Infrastructure",
    items: "AWS (EC2, S3) · Docker · Linux · CI/CD",
  },
];
