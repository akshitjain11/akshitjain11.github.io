/**
 * Research.
 *
 * Titles are transcribed from the manuscript PDFs themselves. Years are the
 * dates carried in those drafts (both ACM-formatted drafts are dated December
 * 2026; the bias/provenance study is described on the resume as a 2026 study).
 *
 * IMPORTANT: none of these are claimed as accepted or published, and no
 * manuscript PDF is linked or served from this site. The rows intentionally
 * show title and year only. Do not add a venue, a status such as "under
 * review", or a download link unless Akshit explicitly approves it.
 */

export type ResearchItem = {
  title: string;
  year: string;
  /** Co-authors as listed on the draft; omitted where the draft is anonymized. */
  authors?: string;
};

export const research: ReadonlyArray<ResearchItem> = [
  {
    title: "Citation Analysis and Deterministic Evaluation at Scale",
    year: "2026",
    authors:
      "Rolando Garcia, Akshit Jain, Shiyi Liu, Rostyslav Hnatyshyn, Fan Lei, Ross Maciejewski",
  },
  {
    title:
      "ScanStudio: Real-Time Nondestructive Digitization of Books Beneath a Webcam",
    year: "2026",
    authors:
      "Erick Duarte, Akshit Jain, Rohan Boddu, Tyson Winarski, Ross Maciejewski, Rolando Garcia",
  },
  {
    title:
      "Exploring Provenance Strategies to Increase Awareness of Biased AI Recommendations Across Asynchronous Handoffs",
    year: "2026",
    // Draft is anonymized for review; author list intentionally omitted.
  },
];
