"use client";

import { useEffect, useRef } from "react";

/* the same condition hides the still drawing in app/(site)/home.css; change both together */
const MOVES = "(min-width: 901px) and (prefers-reduced-motion: no-preference)";

/** Starts the moving field on wide screens only. Phones never download it. */
export function ClarityMotion() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const query = matchMedia(MOVES);
    let gone = false;
    let field: { destroy: () => void } | null = null;
    const stop = () => { field?.destroy(); field = null; };
    const start = async () => {
      stop();
      if (!query.matches) return;
      try {
        const { createClarity } = await import("@/lib/canvas/clarity");
        if (gone || !query.matches || field) return;
        field = createClarity(canvas.current!);
      } catch {
        /* the still drawing comes back if the animation cannot load */
        canvas.current?.parentElement?.setAttribute("data-failed", "");
      }
    };
    query.addEventListener("change", start);
    start();
    return () => { gone = true; query.removeEventListener("change", start); stop(); };
  }, []);

  return <canvas ref={canvas} data-depth="-10" aria-hidden="true" />;
}
