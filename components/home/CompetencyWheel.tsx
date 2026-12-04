"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { EMBLEMS, PAINT_ORDER, RAISE, REST, SQUASH, block, middle, polar, rim } from "@/lib/art/competency";
import { useEased } from "../useEased";

/* the six domains, in the home page's words */
const DOMAINS: string[] = [
  "Executive vision and governance alignment",
  "Data and infrastructure readiness (via TekDARWIN™)",
  "Role-based enablement through TekLEAP®",
  "Use case portfolios using gain-vs-pain analysis",
  "Responsible deployment with embedded MLOps",
  "Ongoing governance, measurement, and innovation",
];

/* The drawing is 1200 units wide, the width of a row of three cards. These are the middles of the three
   columns, and the edges the lines leave from. */
const COLUMNS = [-409, 0, 409];
const TOP = -272, BOTTOM = 226;

/** A line from a card to its block, upright at both ends. */
const field = (i: number, [x, y]: [number, number]) => {
  const from = COLUMNS[i % 3], edge = i < 3 ? TOP : BOTTOM, bend = (edge + y) / 2;
  return `M${from} ${edge}C${from} ${bend} ${x} ${bend} ${x} ${y}`;
};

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

  /* the lines only flow while the section is on screen */
  const root = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const view = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    view.observe(root.current!);
    return () => view.disconnect();
  }, []);

  /* where each line meets the platform: the top edge of a back block, the foot of a front one */
  const end = (i: number) => rim(i, i < 3 ? height(i) : 0);

  const cards = (from: number) => (
    <ol className={from ? "cx-row below" : "cx-row above"} start={from + 1}>
      {DOMAINS.slice(from, from + 3).map((name, n) => {
        const i = from + n;
        return (
          <li key={name} className={i === active ? "on" : undefined} onPointerEnter={(e) => { if (e.pointerType === "mouse") setActive(i); }}>
            <svg className="dc-mini" viewBox="-24 -24 48 48" aria-hidden="true"><Emblem i={i} size={38} /></svg>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onFocus={() => setActive(i)}><strong>{i + 1}. {name}</strong></button>
          </li>
        );
      })}
    </ol>
  );

  return (
    <div ref={root} className={live ? "wheelx live" : "wheelx"}>
      {cards(0)}
      <div className="cx-stage">
        <svg viewBox={`-600 ${TOP} 1200 ${BOTTOM - TOP}`} className="wheel">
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

        {/* the ground */}
        <g aria-hidden="true">
          <ellipse rx="282" ry={282 * SQUASH} fill="url(#dc-pool)" opacity=".5" />
          {[252, 276].map((radius, i) => <ellipse key={radius} rx={radius} ry={radius * SQUASH} className={i ? "dc-orbit faint" : "dc-orbit"} />)}
          {/* a light on the ring beside the chosen domain */}
          <ellipse rx="252" ry={252 * SQUASH} pathLength="360" className="dc-progress" transform="rotate(0)"
            style={{ strokeDasharray: `${34} 326`, strokeDashoffset: -(((middle(active) - 17 + 360) % 360)) }} />
        </g>

        {/* the lines to the cards: data runs along each towards the platform, and the chosen one is lit */}
        <g className="cx-fields" aria-hidden="true">
          {DOMAINS.map((name, i) => {
            const d = field(i, end(i));
            return (
              <g key={name} className={i === active ? "cx-field on" : "cx-field"}>
                <path className="cx-bed" d={d} />
                <path className="cx-run" d={d} pathLength="100" />
                <circle className="cx-port" cx={COLUMNS[i % 3]} cy={i < 3 ? TOP + 6 : BOTTOM - 6} r="5.5" />
              </g>
            );
          })}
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

        {/* the end of each line, on top of its block */}
        <g aria-hidden="true">
          {DOMAINS.map((name, i) => <circle key={name} className={i === active ? "cx-node on" : "cx-node"} cx={end(i)[0]} cy={end(i)[1]} r="5.5" />)}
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
        {DOMAINS.map((name, i) => {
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
      </div>
      {cards(3)}
    </div>
  );
}
