/**
 * Experience.
 *
 * Titles and dates are transcribed from the resume
 * (public/Akshit_Jain_Resume.pdf), which lists each role by title and
 * institution. The resume names "Arizona State University" as the employer for
 * the first two roles without naming the lab; the lab names below were supplied
 * directly by Akshit, and "VADER Lab" is corroborated by his previous
 * portfolio.
 *
 * NOTE: where the resume and the requested title differ, the resume wins (see
 * the comments on each role).
 */

export type Role = {
  /** Shown in the first column: the lab or company, not the parent institution. */
  organization: string;
  title: string;
  /**
   * Parent institution, appended after the title. Set only where the first
   * column names a lab rather than the employer, so a reader sees the
   * affiliation without the row repeating it. Abbreviated to keep the row on
   * one line; the intro spells the university out in full.
   */
  institution?: string;
  /**
   * What the role actually was, in plain sentences and the same first-person
   * voice as the About section. Drawn from the resume bullets below, but
   * written as prose rather than a string of metrics. A list of numbers
   * strung together reads like filler, not like someone describing their own
   * work. Empty where the resume records nothing for the role.
   */
  impact: string;
  /** Short form for the right column. Empty string when the resume gives no dates. */
  period: string;
  /** Full dates exactly as they appear on the resume. */
  fullPeriod: string;
  /**
   * Résumé bullets for the role. Not rendered, since the homepage deliberately
   * shows one line per role, but kept here as the verified record and ready if
   * an experience detail page is ever added.
   */
  highlights: ReadonlyArray<string>;
};

export const experience: ReadonlyArray<Role> = [
  {
    organization: "VADER Lab",
    // Resume title: "Software Developer".
    title: "Software Developer",
    institution: "ASU",
    impact:
      "I build the retrieval pipeline that checks citations across more than 10,000 papers, which cuts the manual review time by around 40%. Containerizing the jobs on AWS made processing about three times faster, and the API now handles 600 requests a second instead of 200.",
    period: "Current",
    fullPeriod: "Jan 2026 to Present",
    highlights: [
      "Designed an end-to-end retrieval pipeline over 10K+ research papers using BM25, semantic embeddings, hybrid retrieval and LLM-based evaluation to detect citation inconsistencies, reducing manual review time by roughly 40%.",
      "Increased data processing throughput 3× and reduced latency by 30% through automated, containerized AI pipelines deployed on AWS (EC2, S3).",
      "Scaled backend request handling from 200 to 600 requests/sec with asynchronous FastAPI endpoints and composite-index optimization of PostgreSQL queries.",
    ],
  },
  {
    organization: "Sonoran Visualization Lab",
    title: "Research Assistant",
    institution: "ASU",
    impact:
      "I built the hiring platform used in a study with over 120 participants, including the candidate ranking and the controlled bias we injected to test it. Adding evaluation pipelines and CI testing made the models about 22% more reliable.",
    period: "2023–25",
    fullPeriod: "Mar 2023 to Dec 2025",
    highlights: [
      "Developed an AI-assisted hiring platform with scikit-learn and PyTorch, implementing candidate ranking and controlled bias injection for a 120+ participant user study.",
      "Improved model reliability by 22% through automated evaluation pipelines, CI testing, feature engineering and live telemetry dashboards for experiment reproducibility.",
    ],
  },
  {
    organization: "Scapade",
    // Resume title: "Full-Stack Intern". Requested as "Software Engineering Intern".
    title: "Full-Stack Intern",
    impact:
      "I wrote the Node.js services behind the recommendation and travel features, which handle around 5,000 API requests a week. Pulling in Google Maps data improved how relevant the recommendations were by about 20%, measured by click-through.",
    period: "2025",
    fullPeriod: "May 2025 to Jul 2025",
    highlights: [
      "Built and optimized RESTful backend services with Node.js, MongoDB and AWS EC2, supporting roughly 5K weekly API requests across recommendation and travel workflows.",
      "Integrated the Google Maps API and optimized response handling, improving recommendation relevance by about 20% as measured by click-through rate.",
    ],
  },
];
