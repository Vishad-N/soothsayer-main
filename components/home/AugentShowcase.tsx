"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/stage";
import { AugentCloud } from "./AugentCloud";

/* The home page's five key features, in its order. `part` is the module that lights up in the drawing,
   which numbers them: builder, models, retrieval, code, data. */
const FEATURES: [name: string, icon: string, part: number][] = [
  ["Advanced RAG with scoring, versioning, and traceability", "M5 3h9l4 4v6M5 3v18h7M8 9h6M8 13h4M17 15a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM19.500 21l2.500 2", 2],
  ["Visual no-code builder for intelligent workflows", "M3 4h8v6H3zM13 14h8v6h-8zM3 14h6v6H3zM11 7h6v7M6 10v4", 0],
  ["Full support for structured & unstructured data", "M4 6c0-1.700 3-3 6.500-3S17 4.300 17 6s-3 3-6.500 3S4 7.700 4 6zM4 6v10c0 1.700 3 3 6.500 3M17 6v4M4 11c0 1.700 3 3 6.500 3M14 14h7v7h-7zM17.500 14v7M14 17.500h7", 4],
  ["Live code execution & task-specific output generation", "M3 4h18v16H3zM7 9l3 3-3 3M13 16h4", 3],
  ["Multi-model orchestration", "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM19 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6.500 6.500l3.400 3.400M17.500 6.500l-3.400 3.400M12 15v3", 1],
];

const SECONDS = 4.5;

/** The five features beneath the drawing of your cloud. They take turns until the visitor chooses one. */
export function AugentShowcase({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [taken, setTaken] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    setMoving(!prefersReducedMotion());
    const view = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    view.observe(root.current!);
    return () => view.disconnect();
  }, []);

  const touring = moving && visible && !taken && !held;

  useEffect(() => {
    if (!touring) return;
    const timer = setTimeout(() => setActive((n) => (n + 1) % FEATURES.length), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [touring, active]);

  const choose = (i: number) => setActive(i);

  return (
    <div ref={root} className={visible ? "ag live" : "ag"}>
      <div className="ag-copy">{children}</div>
      <div className="ag-stage"><AugentCloud active={FEATURES[active][2]} /></div>
      <h3 className="ag-key">Key Features include</h3>
      <ul className={touring ? "ag-list touring" : "ag-list"} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
        {FEATURES.map(([name, icon], i) => (
          <li key={name}>
            <button type="button" aria-pressed={i === active} onPointerEnter={(e) => { if (e.pointerType === "mouse") choose(i); }}
              onFocus={() => { choose(i); setTaken(true); }} onClick={() => { choose(i); setTaken(true); }}>
              <svg viewBox="0 0 25 25" aria-hidden="true"><path d={icon} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <strong>{name}</strong>
              <i style={{ animationDuration: `${SECONDS}s` }} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
