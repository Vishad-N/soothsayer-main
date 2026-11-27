"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { iso, prism } from "@/lib/art/results";
import { useEased } from "../useEased";
import { DARWIN_ICONS, SURFACES } from "./DarwinLayers";

export type Principle = [letter: string, name: string, text: string];

const HALF = 120, THICK = 13;
const PITCH = 29, OPEN = 96;

/* How far down each layer sits. The stack opens above the chosen one, so its surface can be seen. */
const places = (active: number) => {
  const at = Array.from({ length: 6 }, (_, i) => i * PITCH + (i < active ? -OPEN : OPEN));
  /* whichever layer is open, the stack stays centred on the same spot */
  const shift = (PITCH * 5) / 2 - (at[0] + at[5]) / 2;
  return at.map((y) => y + shift);
};

/* the corners the threads run through: left, front and right */
const CORNERS: [number, number][] = [[-HALF, HALF], [HALF, HALF], [HALF, -HALF]];

function Icon({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={DARWIN_ICONS[i]} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The layers, drawn from the bottom of the stack up so each one covers what is beneath it. */
function Stack({ active, onChoose }: { active: number; onChoose: (i: number) => void }) {
  const at = useEased(places(active), 110);
  const slab = prism(-HALF, -HALF, HALF * 2, HALF * 2, -THICK, THICK);
  return (
    <svg className="dw-stack" viewBox="-232 -232 464 616" aria-hidden="true">
      <defs>
        <radialGradient id="dw-shadow">
          <stop offset="0" stopColor="#0F3147" stopOpacity=".24" />
          <stop offset="1" stopColor="#0F3147" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dw-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#123E5C" />
          <stop offset="1" stopColor="#08263B" />
        </linearGradient>
      </defs>
      <ellipse cx="0" cy={at[5] + 134} rx="236" ry="54" fill="url(#dw-shadow)" />

      {[5, 4, 3, 2, 1, 0].map((i) => {
        const on = i === active;
        const Surface = SURFACES[i];
        return (
          <g key={i}>
            {/* threads down to the layer below: governance runs through every one */}
            {i < 5 && CORNERS.map(([x, y]) => {
              const [cx, cy] = iso(x, y, -THICK);
              return <path key={`${x}${y}`} className="dw-thread" d={`M${cx} ${cy + at[i]}V${iso(x, y)[1] + at[i + 1]}`} />;
            })}
            <g className={on ? "dw-layer on" : i < active ? "dw-layer above" : "dw-layer"} transform={`translate(0 ${at[i].toFixed(1)})`} onClick={() => onChoose(i)}>
              <polygon className="dw-left" points={slab.left} />
              <polygon className="dw-right" points={slab.right} />
              <polygon className="dw-top" points={slab.top} />
              {[-60, 0, 60].map((v) => <path key={v} className="dw-rule" d={`M${iso(v, -HALF).join(" ")}L${iso(v, HALF).join(" ")}M${iso(-HALF, v).join(" ")}L${iso(HALF, v).join(" ")}`} />)}
              <g className="dw-scene">{on && <Surface />}</g>
              {CORNERS.map(([x, y]) => <circle key={`${x}${y}`} className="dw-node" cx={iso(x, y)[0]} cy={iso(x, y)[1]} r="3.6" />)}
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/** The DARWIN framework: its six letters are tabs, and each opens its layer of the stack.
    `children` is the section heading. */
export function Darwin({ items, children }: { items: Principle[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const view = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    view.observe(root.current!);
    return () => view.disconnect();
  }, []);

  const onKey = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + items.length) % items.length;
    tabs.current[next]?.focus();
    setActive(next);
  };

  return (
    <div ref={root} className={live ? "dw live" : "dw"}>
      <div className="dw-art"><Stack active={active} onChoose={setActive} /></div>
      <div className="dw-body">
        {children}
        <div className="dw-word" role="tablist" aria-label="DARWIN framework">
          {items.map(([letter], i) => (
            <button key={letter} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`dt${i}`} aria-controls={`dp${i}`}
              aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)} onKeyDown={(e) => onKey(e, i)}>
              {letter}
            </button>
          ))}
        </div>
        {/* every panel is in the page, sharing one cell so the card never changes size */}
        <div className="dw-panels">
          {items.map(([letter, name, text], i) => (
            <div key={letter} className="dw-panel" role="tabpanel" id={`dp${i}`} aria-labelledby={`dt${i}`} data-on={i === active || undefined}>
              <span className="dw-badge"><Icon i={i} /></span>
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
