"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { prism } from "@/lib/art/results";
import { prefersReducedMotion } from "@/lib/stage";
import { STATIONS } from "./PipelineScenes";

export type Step = [title: string, text: string];

const SECONDS = 4.5;

function Station({ i }: { i: number }) {
  const Scene = STATIONS[i];
  const base = prism(-80, -80, 160, 160, -12, 12);
  return (
    <svg viewBox="-172 -166 344 258" aria-hidden="true">
      <polygon className="pl-base-l" points={base.left} />
      <polygon className="pl-base-r" points={base.right} />
      <polygon className="pl-base-t" points={base.top} />
      <g className="pl-scene"><Scene /></g>
    </svg>
  );
}

/* what travels along the track after each step: loose at first, then more and more in order */
function Packets({ stage }: { stage: number }) {
  return (
    <span className={`pl-packets pl-p${stage}`} aria-hidden="true">
      {[0, 1, 2].map((n) => <i key={n} style={{ "--k": n } as CSSProperties} />)}
    </span>
  );
}

/** The four steps as stations on one line. Their stations take turns, and pointing at one holds it. */
export function Pipeline({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [live, setLive] = useState(false);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    setMoving(!prefersReducedMotion());
    const view = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.15 });
    view.observe(root.current!);
    return () => view.disconnect();
  }, []);

  const touring = moving && live && !held;

  useEffect(() => {
    if (!touring) return;
    const timer = setTimeout(() => setActive((n) => (n + 1) % steps.length), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [touring, active, steps.length]);

  return (
    <ol ref={root} className={["pl", live && "live", touring && "touring"].filter(Boolean).join(" ")} onPointerLeave={() => setHeld(false)}>
      {steps.map(([title, text], i) => (
        <li key={title} className={i === active ? "on" : undefined}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") { setActive(i); setHeld(true); } }}
          onClick={() => { setActive(i); setHeld(true); }}>
          <div className="pl-stage">
            <Station i={i} />
          </div>
          {/* the track: each step owns its stretch, which reaches across to the next */}
          <div className="pl-track">
            <Packets stage={i} />
          </div>
          <h3>{title}</h3>
          <p>{text}</p>
          <b style={{ animationDuration: `${SECONDS}s` }} aria-hidden="true" />
        </li>
      ))}
    </ol>
  );
}
