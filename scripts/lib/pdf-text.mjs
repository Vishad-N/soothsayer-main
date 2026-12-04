/** Shared by extract-case-pdfs.mjs (PDFs with text) and ocr-case-pdfs.mjs (scanned PDFs): sections, paragraphs and cleanup. */

export const FOOTER = /proprietary and confidential|written consent|^prior written|Copyright|SoothsayerAnalytics\.com|1\(844\)|^(USA|EUROPE|MIDDLE EAST|INDIA|Bahrain|Saudi Arabia)(\s+(USA|EUROPE|MIDDLE EAST|INDIA|Bahrain|Saudi Arabia))*$|DOMAI\s?N$|Lorem\s+Ipsum|^\d+\.?$/i;
const SECTIONS = ["background", "impact", "problem statement", "the problem", "challenge", "challenges", "solution", "value", "overview of work & approach", "overview of work", "approach", "results", "business impact", "key takeaways", "opportunity", "business problem"];
const key = (s) => s.toLowerCase().replace(/^(the|our)\s+/, "").replace(/\s+/g, " ").replace(/[:.]$/, "").trim();
export const isHeading = (l) => l.split(/\s+/).length <= 6 && SECTIONS.includes(key(l));
export const heading = (l) => {
  const text = key(l) === "challenge" ? "The Challenge" : l.replace(/[:.]$/, "").replace(/^the /i, "The ");
  return text.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase()).replace(/\bAnd\b/g, "and").replace(/\bOf\b/g, "of");
};

export const END = /[.!?)"”]$/;
const wordCount = (p) => p.split(" ").length;

/**
 * Paragraphs as a PDF breaks them are not always paragraphs: a sentence can run over a page or a text box,
 * and charts leave labels behind. Joins pieces that start in lower case, trims chart labels after the last
 * sentence, and drops what is left of a chart.
 */
export function tidy(raw) {
  const joined = [];
  for (const piece of raw.map((p) => p.replace(/\s+/g, " ").replace(/\uFFFD/g, "").trim()).filter(Boolean)) {
    if (/^[a-z]/.test(piece) && joined.length && !END.test(joined.at(-1))) joined[joined.length - 1] += " " + piece;
    else joined.push(piece);
  }
  return joined
    /* chart labels after the last full stop: DISCOUNT MARGIN RATE, $R */
    .map((p) => p.replace(/([.!?])\s+(?:[A-Z0-9$%&/()-]+\s*){1,8}$/, "$1").replace(/\s+Ai$/, ""))
    .filter((p) => {
      const tokens = p.split(" ");
      const wordy = tokens.filter((t) => /^[A-Za-z][a-z'’,.;:-]{2,}$/.test(t)).length / tokens.length;
      return wordCount(p) >= 9 && wordy >= 0.6 && (END.test(p) || wordCount(p) >= 15);
    });
}

/** Turns lines, with a blank string where a paragraph ends, into sections. */
export function toSections(lines) {
  const sections = [];
  let current = null;
  let buffer = [];
  const flush = () => { if (buffer.length && current) current.paragraphs.push(buffer.join(" ")); buffer = []; };
  for (let line of lines) {
    line = line.trim();
    if (!line) { flush(); continue; }
    if (FOOTER.test(line)) { flush(); continue; }
    if (isHeading(line)) { flush(); current = { heading: heading(line), paragraphs: [] }; sections.push(current); continue; }
    if (current) buffer.push(line);
  }
  flush();
  for (const s of sections) s.paragraphs = tidy(s.paragraphs);
  return sections.filter((s) => s.paragraphs.length);
}

export const words = (sections) => sections.reduce((n, s) => n + s.paragraphs.join(" ").split(/\s+/).length, 0);
