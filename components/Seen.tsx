"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

/** Adds the class "seen" the first time the element scrolls into view, so its data marks can fill in once. */
export function Seen({ as = "div", className, children, label }: {
  as?: "div" | "ul" | "ol"; className: string; children: ReactNode; label?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const Tag = as as "div";

  useEffect(() => {
    const view = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); view.disconnect(); }
    }, { threshold: 0.35 });
    view.observe(ref.current!);
    return () => view.disconnect();
  }, []);

  return (
    <Tag ref={ref as RefObject<HTMLDivElement>} className={seen ? `${className} seen` : className} aria-label={label}>
      {children}
    </Tag>
  );
}
