"use client";

import { useEffect, useRef } from "react";
import { createWordmark } from "@/lib/canvas/wordmark";

/** The large footer name. The outlined SVG shows until the canvas has painted, and stays if scripts do not run. */
export function Wordmark() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = box.current!;
    const view = createWordmark(canvas.current!, () => el.classList.add("live"));
    return () => { view.destroy(); el.classList.remove("live"); };
  }, []);

  return (
    <div ref={box} className="foot-name">
      <svg className="foot-word" viewBox="0 0 1200 210">
        <text x="600" y="168" textAnchor="middle" textLength="1180" lengthAdjust="spacingAndGlyphs">Soothsayer</text>
      </svg>
      <canvas ref={canvas} />
    </div>
  );
}
