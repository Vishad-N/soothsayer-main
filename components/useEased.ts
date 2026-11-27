"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/stage";

/** A list of numbers that eases towards `goal`, for drawings whose shapes are worked out from them.
    With reduced motion it arrives at once. */
export function useEased(goal: number[], time = 90) {
  const [value, setValue] = useState(goal);
  const now = useRef(value);
  const key = goal.join(",");

  useEffect(() => {
    const to = key.split(",").map(Number);
    if (prefersReducedMotion()) { now.current = to; setValue(to); return; }
    let frame = 0, before = performance.now();
    const step = (at: number) => {
      /* a step that does not depend on the screen's refresh rate */
      const pace = 1 - Math.exp(-(at - before) / time);
      before = at;
      now.current = now.current.map((v, i) => (Math.abs(to[i] - v) < 0.004 ? to[i] : v + (to[i] - v) * pace));
      setValue(now.current);
      if (now.current.some((v, i) => v !== to[i])) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [key, time]);

  return value;
}
