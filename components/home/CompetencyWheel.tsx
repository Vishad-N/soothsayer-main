"use client";

import { useState } from "react";

const DOMAINS: [name: string, text: string][] = [
  ["Executive governance", "Leaders agree what AI is for, who owns it and how value is judged."],
  ["Data readiness", "TekDARWIN assesses whether your data can carry the use cases you want."],
  ["Role-based enablement", "TekLEAP builds skills matched to what each role needs to do."],
  ["Use case portfolio", "Ideas are ranked and funded as a portfolio, not one-off pilots."],
  ["Embedded MLOps", "Deployment and monitoring are designed in from the first release."],
  ["Ongoing governance", "Models and policies are reviewed as the business changes."],
];

const at = (radius: number, angle: number) => `${(250 + radius * Math.cos(angle)).toFixed(1)} ${(250 + radius * Math.sin(angle)).toFixed(1)}`;

const SEGMENTS = DOMAINS.map((_, i) => {
  const rad = Math.PI / 180;
  const a0 = (-90 + i * 60 + 1.5) * rad, a1 = (-90 + (i + 1) * 60 - 1.5) * rad, mid = (a0 + a1) / 2;
  return {
    d: `M${at(100, a0)} L${at(235, a0)} A235 235 0 0 1 ${at(235, a1)} L${at(100, a1)} A100 100 0 0 0 ${at(100, a0)}Z`,
    x: Math.round(250 + 170 * Math.cos(mid)),
    y: Math.round(250 + 170 * Math.sin(mid) + 11),
  };
});

export function CompetencyWheel() {
  const [active, setActive] = useState(0);

  return (
    <div className="wheelx">
      <svg viewBox="0 0 500 500" className="wheel">
        {SEGMENTS.map((s, i) => (
          <g key={DOMAINS[i][0]} className={i === active ? "seg on" : "seg"} data-i={i} tabIndex={0} role="button" aria-label={DOMAINS[i][0]}
            onClick={() => setActive(i)} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
            <path d={s.d} />
            <text x={s.x} y={s.y}>{i + 1}</text>
          </g>
        ))}
        <circle cx="250" cy="250" r="86" fill="none" stroke="#AADEEF" strokeDasharray="3 7" />
        <text x="250" y="262" className="hub">AI</text>
      </svg>
      <ol>
        {DOMAINS.map(([name, text], i) => (
          <li key={name} className={i === active ? "on" : undefined}>
            <button type="button" onClick={() => setActive(i)}><strong>{i + 1}. {name}</strong></button>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
