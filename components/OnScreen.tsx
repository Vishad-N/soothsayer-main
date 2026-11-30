"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/** Adds the class "on" while the box is near the screen, which is when its CSS animations run. */
export function OnScreen({ className, style, markup }: { className: string; style?: CSSProperties; markup: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    /* says that something is watching, so styles may hold an entrance back until it is seen */
    el.dataset.watched = "";
    const view = new IntersectionObserver(([e]) => el.classList.toggle("on", e.isIntersecting), { rootMargin: "120px 0px" });
    view.observe(el);
    return () => view.disconnect();
  }, []);

  return <div ref={ref} className={className} style={style} aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup }} />;
}
