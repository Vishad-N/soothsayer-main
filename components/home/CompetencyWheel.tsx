"use client";

import { useState, type KeyboardEvent } from "react";
import { EMBLEMS, PAINT_ORDER, RAISE, REST, SQUASH, block, middle, polar } from "@/lib/art/competency";
import { useEased } from "../useEased";

const DOMAINS: [name: string, text: string][] = [
  ["Executive governance", "Leaders agree what AI is for, who owns it and how value is judged."],
  ["Data readiness", "TekDARWIN assesses whether your data can carry the use cases you want."],
  ["Role-based enablement", "TekLEAP builds skills matched to what each role needs to do."],
  ["Use case portfolio", "Ideas are ranked and funded as a portfolio, not one-off pilots."],
  ["Embedded MLOps", "Deployment and monitoring are designed in from the first release."],
  ["Ongoing governance", "Models and policies are reviewed as the business changes."],
];

const target = (active: number): number[] => DOMAINS.map((_, i) => (i === active ? 1 : 0));

function Emblem({ i, size }: { i: number; size: number }) {
  return (
    <g transform={`scale(${size / 48}) translate(-24 -24)`}>
      <path d={EMBLEMS[i]} fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export function CompetencyWheel() {
  const [active, setActive] = useState(0);
  /* how far each block is raised, 0 to 1 */
  const lift = useEased(target(active));
  const height = (i: number) => REST + RAISE * lift[i];

  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(i); }
  };

  return (
    <div className="wheelx">
      <svg viewBox="-286 -222 572 410" className="wheel">
        <defs>
          <linearGradient id="dc-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1C5673" />
            <stop offset="1" stopColor="#123D57" />
          </linearGradient>
          <linearGradient id="dc-top-on" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#C9F7FD" />
            <stop offset="1" stopColor="#35D0EA" />
          </linearGradient>
          <linearGradient id="dc-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0E3048" />
            <stop offset="1" stopColor="#061826" />
          </linearGradient>
          <linearGradient id="dc-wall-on" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1B93B1" />
            <stop offset="1" stopColor="#083A52" />
          </linearGradient>
          <radialGradient id="dc-pool">
            <stop offset="0" stopColor="#35D0EA" stopOpacity=".34" />
            <stop offset="1" stopColor="#35D0EA" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* the ground, and the cycle that joins the sixth domain back to the first */}
        <g aria-hidden="true">
          <ellipse rx="282" ry={282 * SQUASH} fill="url(#dc-pool)" opacity=".5" />
          {[252, 276].map((radius, i) => <ellipse key={radius} rx={radius} ry={radius * SQUASH} className={i ? "dc-orbit faint" : "dc-orbit"} />)}
          {DOMAINS.map((_, i) => {
            const [x, y] = polar(252, middle(i) + 30), [tx, ty] = polar(252, middle(i) + 33);
            return <path key={i} className="dc-arrow" d="M-5 -5 3 0-5 5" transform={`translate(${x} ${y}) rotate(${(Math.atan2(ty - y, tx - x) * 180) / Math.PI})`} />;
          })}
          {/* a light showing how far round the cycle the chosen domain is */}
          <ellipse rx="252" ry={252 * SQUASH} pathLength="360" className="dc-progress" transform="rotate(0)"
            style={{ strokeDasharray: `${34} 326`, strokeDashoffset: -(((middle(active) - 17 + 360) % 360)) }} />
        </g>

        {/* the blocks, back to front */}
        <g aria-hidden="true">
          {PAINT_ORDER.map((i) => {
            const shape = block(i, height(i));
            return (
              <g key={i} className={i === active ? "dc-block on" : "dc-block"}>
                {shape.walls.map((w) => <polygon key={w.key} className="dc-wall" points={w.points} />)}
                <polygon className="dc-top" points={shape.top} />
              </g>
            );
          })}
        </g>

        {/* the core */}
        <g aria-hidden="true">
          <ellipse cx="0" cy="3" rx="66" ry={66 * SQUASH} fill="#041320" />
          <path d={`M-62 -26V0A62 ${62 * SQUASH} 0 0 0 62 0V-26Z`} fill="url(#dc-wall)" stroke="#35D0EA" strokeOpacity=".4" />
          <ellipse cy="-26" rx="62" ry={62 * SQUASH} fill="#08243A" stroke="#8BE3F2" strokeOpacity=".7" />
          <ellipse cy="-26" rx="49" ry={49 * SQUASH} className="dc-core-ring" />
        </g>
        <text x="0" y="-15" className="hub">AI</text>

        {/* the symbols stand above the blocks, and the numbers lie near their outer edge */}
        {DOMAINS.map(([name], i) => {
          const [ex, ey] = polar(154, middle(i), height(i) + 30 + lift[i] * 20);
          const [fx, fy] = polar(154, middle(i), height(i));
          return (
            <g key={name} className={i === active ? "seg on" : "seg"} data-i={i} tabIndex={0} role="button" aria-label={name} aria-pressed={i === active}
              onClick={() => setActive(i)} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onKeyDown={(e) => onKey(e, i)}>
              {/* an unseen face over the whole block takes the pointer */}
              <polygon className="dc-hit" points={block(i, height(i)).top} />
              <path className="dc-stem" d={`M${fx} ${fy - 3}V${ey + 25}`} />
              <ellipse className="dc-foot" cx={fx} cy={fy} rx="13" ry={13 * SQUASH} />
              <g className="dc-badge" transform={`translate(${ex} ${ey}) scale(${1 + lift[i] * 0.34})`}>
                <circle r="23" />
                <g className="dc-icon"><Emblem i={i} size={29} /></g>
                {/* the number rides on the symbol, so the two can never collide */}
                <circle className="dc-chip" cx="19" cy="15" r="10.500" />
                <text x="19" y="19.500">{i + 1}</text>
              </g>
            </g>
          );
        })}
      </svg>
      <ol>
        {DOMAINS.map(([name, text], i) => (
          <li key={name} className={i === active ? "on" : undefined}>
            <svg className="dc-mini" viewBox="-24 -24 48 48" aria-hidden="true"><Emblem i={i} size={38} /></svg>
            <button type="button" aria-expanded={i === active} onClick={() => setActive(i)}><strong>{i + 1}. {name}</strong></button>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
