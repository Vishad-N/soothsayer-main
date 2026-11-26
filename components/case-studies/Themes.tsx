"use client";

import { useCaseFilter } from "./CaseFilter";

const THEMES = [
  { name: "Forecast", query: "forecast", text: "Demand, price, revenue and claim cost estimates." },
  { name: "Optimize", query: "optimization", text: "Routes, inventory and plant settings." },
  { name: "Detect", query: "detection", text: "Fraud, duplicates, defects and cracks." },
  { name: "Read", query: "text", text: "Emails, notes, reports and documents." },
];

export function Themes() {
  const { setFilter, setQuery } = useCaseFilter();
  return (
    <div className="themes">
      {THEMES.map((t) => (
        <button key={t.name} type="button" data-q={t.query}
          onClick={() => {
            setQuery(t.query);
            setFilter("all");
            document.getElementById("library")?.scrollIntoView();
          }}>
          <h3>{t.name}</h3><p>{t.text}</p><span>Search for these</span>
        </button>
      ))}
    </div>
  );
}
