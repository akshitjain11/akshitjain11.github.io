/**
 * Projects.
 *
 * Sourcing rules for this file:
 *
 * - Repository and site URLs are only those supplied directly by Akshit.
 * - Technical detail is transcribed from primary sources: each project's own
 *   README / architecture document, or the manuscript draft for that work.
 * - `detail` sections are all optional. Where a fact could not be verified the
 *   field is simply absent and the page omits that heading. Do not fill a gap
 *   with a plausible guess. In particular, `contributions` is left out for
 *   multi-author work where the individual split is not documented.
 */

export type ProjectDetail = {
  overview: ReadonlyArray<string>;
  problem?: ReadonlyArray<string>;
  contributions?: ReadonlyArray<string>;
  architecture?: ReadonlyArray<string>;
  stack?: ReadonlyArray<string>;
  challenges?: ReadonlyArray<string>;
  results?: ReadonlyArray<string>;
  lessons?: ReadonlyArray<string>;
};

export type ProjectLink = {
  href: string;
  /** Short label, e.g. "Repository" or "Website". */
  label: string;
};

export type Project = {
  slug: string;
  name: string;
  /** One line, used in the compact rows. */
  summary: string;
  /** Shown on the homepage when true. */
  featured: boolean;
  links: ReadonlyArray<ProjectLink>;
  /** Present only where there is enough verified material for a full page. */
  detail?: ProjectDetail;
};

export const projects: ReadonlyArray<Project> = [
  {
    slug: "citadel",
    name: "Citadel",
    summary: "AI-assisted citation verification and peer review",
    featured: true,
    links: [
      { href: "https://github.com/sanmisanFan/citadel", label: "Repository" },
    ],
    detail: {
      overview: [
        "Citadel is a document-oriented decision support interface for citation analysis and deterministic evaluation. A reviewer uploads a manuscript PDF; the backend extracts its references, scores each citation's relevance, builds citation, author and venue graphs, flags anomalies, and the frontend visualizes the results alongside the original document.",
        "It deliberately combines two kinds of signal. The first is exhaustive, reproducible checks: reference resolution, statistical recomputation, retraction detection, citation-structure analysis. The second is selectively invoked LLM analysis, for the cases that need contextual interpretation.",
      ],
      problem: [
        "Peer review increasingly asks reviewers to verify claims, citations, statistics and reference patterns under severe time constraints. Most of these checks are individually straightforward but difficult to perform systematically across a growing volume of submissions.",
        "Existing automated tools address only fragments of this burden. Recent LLM-based approaches introduce assistance whose reliability, and whose appropriate role in reviewer decision making, remains unclear.",
      ],
      contributions: [
        "Designed the end-to-end retrieval-augmented generation (RAG) pipeline over 10K+ research papers, combining BM25, semantic embeddings and hybrid retrieval with LLM-based evaluation to surface citation inconsistencies.",
        "Built the containerized processing pipelines deployed on AWS (EC2, S3), raising data processing throughput 3× and cutting latency by 30%.",
        "Scaled backend request handling from 200 to 600 requests/sec using asynchronous FastAPI endpoints and composite-index optimization of PostgreSQL queries.",
        "Co-author on the accompanying manuscript, Citation Analysis and Deterministic Evaluation at Scale.",
      ],
      architecture: [
        "The generative half is retrieval-augmented: the LLM writes its explanation from a retrieved passage and that passage's metadata rather than from parametric memory, so every claim it makes is traceable to a source the reviewer can open.",
        "A FastAPI backend (the `CITation` package) exposes a WebSocket endpoint that streams the full pipeline over an uploaded PDF, plus REST endpoints for batch abstract extraction.",
        "Pipeline stages are separated into extraction, enrichment and graph building, with anomaly detection split into independent modules for citation relevance, suspicious author and venue communities, and statcheck recomputation.",
        "GROBID handles reference extraction, citation-mention location, formula coordinate extraction for statcheck highlighting, and abstract recovery for references with missing metadata.",
        "When markdown is needed and GROBID cannot locate citation mentions, a PDF-to-markdown cascade tries olmocr first and silently falls back to pymupdf4llm, so the pipeline degrades rather than failing.",
        "A React frontend renders the PDF viewer beside the graph and anomaly visualizations, keeping deterministic and generative output visually and semantically distinct.",
      ],
      stack: [
        "Python, FastAPI, uv",
        "PostgreSQL",
        "RAG (BM25 passage retrieval, semantic embeddings, hybrid retrieval)",
        "OpenAI API",
        "Semantic Scholar API, GROBID, olmocr, pymupdf4llm",
        "React, Ant Design",
        "Docker, AWS EC2 and S3",
      ],
      challenges: [
        "Reference extraction across heterogeneous PDF layouts, handled with a GROBID-then-OCR cascade rather than a single parser, and with optional heavyweight dependencies kept out of the hard dependency set.",
        "Presenting model output without laundering it: the interface anchors both deterministic checks and LLM explanations to the manuscript while keeping them distinguishable, so reviewers do not collapse verifiable checks and generated prose into one undifferentiated judgment.",
        "Sustaining throughput across a corpus of more than 10K papers, which drove the move to containerized pipelines and asynchronous endpoints.",
      ],
      results: [
        "Evaluated in a controlled within-subjects study with 30 participants judging citation relevance under four forms of assistance: unassisted review, retrieved source passages, structured LLM analysis, and their combination.",
        "Structured LLM analysis matched or exceeded the unassisted human baseline across difficulty tiers while reducing response time.",
        "Retrieved passages without interpretation degraded accuracy on medium-difficulty items.",
        "The combined condition was strongly preferred by participants despite not achieving the highest exact accuracy.",
        "In the research workflow the pipeline reduced manual review time by roughly 40%.",
      ],
      lessons: [
        "For citation relevance judgments, retrieval is most useful not as raw evidence handed to a reviewer, but as grounding for an interpretive layer that helps them evaluate how a source supports a claim.",
        "Participant preference and measured accuracy do not move together. The most-liked condition was not the most accurate one, which is an argument for measuring both.",
      ],
    },
  },
  {
    slug: "scanstudio",
    name: "ScanStudio",
    summary: "Real-time nondestructive book digitization",
    featured: true,
    links: [
      { href: "https://github.com/bwerick/scanstudio", label: "Repository" },
    ],
    detail: {
      overview: [
        "ScanStudio is an open-source pipeline for digitizing physical collections nondestructively using nothing more than a webcam or a smartphone. An online state machine commits one sharp frame per spread as the operator turns the pages, and a backend assembles those frames into a PDF.",
        "A 7B-parameter OCR vision-language model is extended to produce page-addressable text and to recover figures, and a human review step admits content to a verified base, a practice the work formalizes as ground truth maintenance.",
      ],
      problem: [
        "In Bartz v. Anthropic and Kadrey v. Meta, courts permitted purchasing and digitizing physical books for AI training while rejecting acquisition from shadow libraries. The digitization presented to those courts, however, was destructive.",
        "The result is a safe harbor conditioned on lawful ownership that steers companies toward destroying rare and out-of-print volumes at industrial scale. Nondestructive capture is source preserving: the book itself remains available for reading and stewardship.",
      ],
      architecture: [
        "An online state machine evaluates the live camera feed and commits a single sharp keyframe per spread while the operator works, rather than deferring frame selection to offline analysis.",
        "A backend assembles committed keyframes into a PDF, and an extended OCR vision-language model produces page-addressable text and recovers figures from it.",
        "Human review sits downstream as the operation that admits transcribed content to a verified base.",
      ],
      results: [
        "Across eight books totaling 3,972 pages, ScanStudio captured roughly 1,200 pages per hour.",
        "Live feedback left an order of magnitude fewer keyframes requiring repair than offline detection did.",
        "Downstream task accuracy proved not to be a proxy for transcription fidelity: errors that change what a source asserts can survive every task-level check.",
      ],
      lessons: [
        "Task-level evaluation is not a substitute for fidelity evaluation. An error that alters what a source claims may leave every downstream benchmark untouched, which is why human review remains the gate.",
      ],
    },
  },
  {
    slug: "fulltime",
    name: "Fulltime",
    summary: "Personalized football newsletter platform",
    featured: true,
    links: [{ href: "https://fulltime.email", label: "Website" }],
    detail: {
      overview: [
        "Fulltime is a daily football newsletter. Readers pick their clubs and competitions, and every morning they get an edition assembled for them alone: their club's last match in full with both lineups, the tables, transfers, and what is coming next.",
        "The website is the shop window; the email is the product. Most of the interesting engineering is in the constraints: email clients from 2003, a rate-limited upstream feed, serverless filesystems that forget, and twenty-four timezones.",
      ],
      problem: [
        "General football digests send everyone the same thing. A personal edition means deciding, per subscriber and per timezone, which matches matter and whether their edition is ready, all on a free-tier budget and against a single rate-limited data vendor.",
      ],
      architecture: [
        "One module wraps the upstream sports API, and nothing else in the codebase issues an HTTP request to it. Every response is mapped into an internal type at that single boundary, so a feed change breaks one file instead of thirty.",
        "The upstream returns snake_case with inconsistent nullability; the application only ever sees camelCase with explicit nulls. That mapping layer is where most bug prevention happens.",
        "A Next.js App Router application serves the public site with server components for the data-heavy pages, and route handlers provide the API surface without standing up a separate service.",
        "An edition builder reads subscriber preferences from Postgres and composes each reader's email, which Resend delivers.",
        "Scheduling runs in the database rather than the platform: Supabase `pg_cron` with `pg_net` posts to the send endpoint once an hour, and the application decides whose breakfast edition is ready.",
      ],
      stack: [
        "Next.js (App Router), TypeScript",
        "Supabase (PostgreSQL), pg_cron, pg_net",
        "Resend",
        "Bzzoiro Sports Data API",
        "Vercel",
      ],
      challenges: [
        "HTML email renders in clients with roughly two-decade-old layout engines, which constrains the edition template far more tightly than the website.",
        "A single rate-limited upstream vendor required tiered caching inside the API wrapper rather than request-time fetches.",
        "Serverless filesystems do not persist between invocations, so no pipeline stage may rely on local state.",
        'Subscribers span twenty-four timezones, so "every morning" is an hourly decision per reader, not a single daily job.',
        "The platform-native scheduling options both failed, which is what moved cron into the database.",
      ],
      results: ["Live at fulltime.email."],
      lessons: [
        "A single typed boundary around a vendor feed is worth more than defensive code spread across the application.",
        "When the platform cannot schedule what you need, the database can. `pg_cron` solved both the scheduling problem and the wake-up problem at once.",
      ],
    },
  },
  {
    slug: "hindsight",
    name: "Hindsight",
    summary: "Counterfactual skill discovery for AI agents",
    featured: true,
    links: [],
    detail: {
      overview: [
        "Hindsight extends EvoSkill, a framework that automatically generates skills for language model agents from their previous failures, with two components: a hindsight analyzer and a counterfactual check.",
        "The analyzer uses the correct answer and the available source documents to identify the cause of a failure and generate a general lesson. The check tests each newly proposed skill on the failures that motivated it before committing to a full validation run.",
        "Arizona State University course project, December 2026, with Revat Saharan, Khwahish Patel and Kaushha Trivedi. It builds on EvoSkill by Sentient Labs.",
      ],
      problem: [
        "In the original framework the model proposing a skill has no access to the correct answer, which makes it difficult to identify why the agent failed in the first place.",
        "Every generated skill then goes through a full validation run, even when it fixes none of the failures it was designed for, so most of the compute is spent validating skills that were never going to help.",
      ],
      architecture: [
        "The hindsight analyzer is given the ground-truth answer and source documents for a failed trajectory, and emits a diagnosis plus a generalized lesson rather than a single-instance fix.",
        "The counterfactual check runs each proposed skill against only the motivating failures first, acting as a screen in front of the expensive validation set.",
      ],
      stack: [
        "Python",
        "OpenAI-compatible model endpoints and open-weight LLMs",
        "OfficeQA and SealQA benchmarks",
      ],
      results: [
        "Of 10 proposed skills, only one passed the counterfactual check, skipping nine validation runs. That is roughly 4.5 hours of validation time, before accounting for screening overhead.",
        "On OfficeQA the analyzer diagnosed 11 of 12 failures, and the approach produced five distinct skills in five proposals, compared with three under the original framework.",
        "Base agent performance varied substantially across six runs, from 0.6% to 30.0%. Because of that variance, the experiments do not establish an accuracy improvement. The demonstrated gains are in validation cost and diagnostic quality.",
      ],
      lessons: [
        "Targeted verification can cut the number of full validation runs sharply, which matters more than it sounds when each run costs tens of minutes.",
        "Run-to-run variance on agent benchmarks can be wide enough to swamp the effect you are trying to measure. Reporting it honestly was more useful than reporting a headline number.",
      ],
    },
  },
  {
    slug: "skeptik",
    name: "Skeptik",
    summary: "AI-powered logical fallacy detection",
    featured: false,
    links: [],
    detail: {
      overview: [
        "Skeptik is a structured LLM reasoning pipeline that classifies news articles by the logical fallacies they contain, paired with a participant study harness for evaluating how readers respond to those flags.",
      ],
      contributions: [
        "Developed the reasoning pipeline, which classified 100+ news articles across 12 logical fallacy categories at 87% accuracy, reducing manual review time by around 4 hours per batch.",
        "Improved classification reliability through structured prompts, rule-based validation and GPT inference integrated with Python and Node.js backend services.",
      ],
      architecture: [
        "Structured prompts drive classification, with a rule-based validation layer in front of the model output rather than trusting it directly.",
        "The repository also carries a study harness for running reader studies against the flagged articles: a gaze-tracking server and per-participant session capture.",
      ],
      stack: ["Python", "Node.js", "GPT / OpenAI API", "Gaze-tracking server"],
      results: [
        "87% classification accuracy across 12 fallacy categories on a set of 100+ news articles.",
        "Manuscript in preparation.",
      ],
    },
  },
  {
    slug: "flordb",
    name: "FlorDB",
    summary: "Machine learning experiment reproducibility research",
    featured: false,
    links: [],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Only projects with a `detail` block get their own route. */
export const projectsWithPages = projects.filter((p) => p.detail);
