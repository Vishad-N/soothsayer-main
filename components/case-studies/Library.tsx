"use client";

import Link from "next/link";
import { CaseRows } from "@/components/ui/CaseRows";
import { CASES, INDUSTRIES, type CaseStudy } from "@/lib/data";
import { useCaseFilter } from "./CaseFilter";
import { Chips } from "./Chips";

/* the four problem themes widen to the words that appear in titles */
const SYNONYMS: Record<string, string[]> = {
  forecast: ["forecast", "predict"],
  optimization: ["optim", "efficiency"],
  detection: ["detect", "inspection", "crack", "dedup"],
  text: ["text", "email", "notes", "document", "report", "extractor", "resume"],
};

export function Library() {
  const { filter, query, setQuery } = useCaseFilter();
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = (c: CaseStudy) => {
    const text = (c.title + INDUSTRIES[c.industry].name).toLowerCase();
    return (filter === "all" || c.industry === filter) && words.every((w) => (SYNONYMS[w] ?? [w]).some((s) => text.includes(s)));
  };
  const count = CASES.filter(matches).length;

  return (
    <>
      <div className="finder">
        <label htmlFor="q" className="sr">Search case studies</label>
        <input id="q" type="search" placeholder="Try forecasting, claims or vision" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Chips className="small" />
      </div>
      <p id="count" aria-live="polite">Showing {count} case {count === 1 ? "study" : "studies"}</p>
      <ul className="rows" id="list"><CaseRows cases={CASES} withTag isHidden={(c) => !matches(c)} /></ul>
      <p className="empty" hidden={count > 0}>No case study matches that search. Clear the filters, or <Link href="/contact">ask us about your problem</Link>.</p>
    </>
  );
}
