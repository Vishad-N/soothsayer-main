"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Like OnScreen, around real content: marks itself "on" while near the screen, so entrances and loops wait for it. */
export function Watch({ className, children, once = false }: { className?: string; children: ReactNode; once?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.dataset.watched = "";
    const view = new IntersectionObserver(([e]) => {
      el.classList.toggle("on", once ? e.isIntersecting || el.classList.contains("on") : e.isIntersecting);
    }, { rootMargin: "0px 0px -8% 0px" });
    view.observe(el);
    return () => view.disconnect();
  }, [once]);
  return <div ref={ref} className={className}>{children}</div>;
}
