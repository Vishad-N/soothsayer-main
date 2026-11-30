"use client";

import { casesIn } from "@/lib/data";
import { FILTER_KEYS, SHORT, useCaseFilter } from "./CaseFilter";

export function Chips({ className = "" }: { className?: string }) {
  const { cases, filter, setFilter } = useCaseFilter();
  return (
    <div className={`chips ${className}`.trim()} role="group" aria-label="Filter by industry">
      <button type="button" className="chip" aria-pressed={filter === "all"} data-f="all" onClick={() => setFilter("all")}>
        All <b>{cases.length}</b>
      </button>
      {FILTER_KEYS.map((k) => (
        <button key={k} type="button" className="chip" aria-pressed={filter === k} data-f={k} onClick={() => setFilter(k)}>
          <i className={`k-${k}`} />{SHORT[k]} <b>{casesIn(cases, k).length}</b>
        </button>
      ))}
    </div>
  );
}
