"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Adds the class "live" while the box is on screen, which is when its CSS animations run. */
export function LiveBox({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const view = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "80px 0px" });
    view.observe(ref.current!);
    return () => view.disconnect();
  }, []);

  return <div ref={ref} className={live ? `${className} live` : className} aria-hidden="true">{children}</div>;
}
