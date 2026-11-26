"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createLearningCurve } from "@/lib/learning-curve";

/** Runs the learning-curve animation on the divider it wraps. The wrapper itself takes no space. */
export function LearningCurve({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const view = createLearningCurve(ref.current!.firstElementChild!);
    return () => view.destroy();
  }, []);

  return <div ref={ref} style={{ display: "contents" }}>{children}</div>;
}
