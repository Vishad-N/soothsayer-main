/**
 * The text of a case study PDF, for the one-page preview on its page, read here by slug. PDFs with text are read by
 * `node scripts/extract-case-pdfs.mjs` (review: migration/case-study-extract.md) and scanned ones by
 * `node scripts/ocr-case-pdfs.mjs` (review: migration/case-study-extract-scanned.md).
 * Studies without a readable PDF have no entry and show only the text they already had.
 */
import text from "@/content/case-study-previews.json";
import scanned from "@/content/case-study-previews-scanned.json";
import type { Block } from "./types";

export interface PreviewSection { heading: string; paragraphs: string[] }

const previews = { ...text, ...scanned } as Record<string, PreviewSection[]>;

/** About one page of the PDF, counting the text the page already shows. */
const PAGE_WORDS = 420;
const count = (text: string) => text.split(/\s+/).filter(Boolean).length;
const squash = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
/** The PDF may open a paragraph with a heading, or the OCR may misread its middle, so both ends are compared. */
const shownAlready = (seen: string, p: string) => {
  const q = squash(p);
  return seen.includes(q.slice(0, 48)) || seen.includes(q.slice(-48));
};

export interface CasePreview {
  sections: PreviewSection[];
  /** Sections of the PDF that the preview does not reach. */
  hidden: string[];
}

export function getCasePreview(slug: string, body: readonly Block[]): CasePreview | null {
  const all = previews[slug];
  if (!all?.length) return null;

  /* the page already shows the Background from its own body, so the preview carries on after it: paragraphs it shows are left out */
  const own = body.flatMap((b) => (b._type === "block" ? [b.children.map((c) => c.text).join(" ")] : []));
  const shown = own.reduce((n, p) => n + count(p), 0);
  const seen = squash(own.join(" "));
  const rest = all
    .map((s) => ({ ...s, paragraphs: s.paragraphs.filter((p) => !shownAlready(seen, p)) }))
    .filter((s) => s.paragraphs.length);

  let budget = PAGE_WORDS - shown;
  const sections: PreviewSection[] = [];
  for (const section of rest) {
    const paragraphs: string[] = [];
    for (const p of section.paragraphs) {
      /* a paragraph the PDF cuts short, at a page or a text box, is left out rather than shown half finished */
      if (!/[.!?)"”]$/.test(p)) continue;
      /* always one paragraph, then whole paragraphs until the page is full */
      if (budget <= 0 && sections.length + paragraphs.length > 0) break;
      paragraphs.push(p);
      budget -= count(p);
    }
    /* more of the Background carries on under the page's own Background heading */
    const heading = shown > 0 && /background/i.test(section.heading) ? "" : section.heading;
    if (paragraphs.length) sections.push({ heading, paragraphs });
    if (budget <= 0) break;
  }

  const reached = new Set(sections.map((s) => s.heading || "The Background"));
  const hidden = [...new Set(rest.map((s) => s.heading))].filter((h) => !reached.has(h));
  return sections.length ? { sections, hidden } : null;
}
