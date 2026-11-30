/* The measured parts of a result sentence: numbers with their units, and the few written out in words. */
const MEASURES = /(one to four hours|nine in ten|one in ten|[Ff]orty models|six-month|one month|\d[\d,]*(?:\.\d+)?(?:%| million| minutes| mm| meters a minute)?)/g;

/** The sentence exactly as written, with its figures picked out. */
export function Figures({ text }: { text: string }) {
  /* splitting on a captured group puts each match at an odd position */
  return <>{text.split(MEASURES).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}</>;
}
