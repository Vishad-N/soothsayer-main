"use client";

import { useEffect, useState } from "react";

/** The list of work areas beside the text. It marks the one being read. */
export function AreaIndex({ areas }: { areas: { id: string; label: string }[] }) {
  const [current, setCurrent] = useState(areas[0].id);

  useEffect(() => {
    /* a thin band a third of the way down the window decides which area is being read */
    const view = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
    }, { rootMargin: "-30% 0px -65% 0px" });
    areas.forEach((a) => { const el = document.getElementById(a.id); if (el) view.observe(el); });
    return () => view.disconnect();
  }, [areas]);

  return (
    <nav className="area-index" aria-label="Areas we work on">
      <ol>
        {areas.map((a) => (
          <li key={a.id}><a href={`#${a.id}`} aria-current={a.id === current ? "true" : undefined}>{a.label}</a></li>
        ))}
      </ol>
    </nav>
  );
}
