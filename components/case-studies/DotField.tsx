"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { caseHref, type IndustryKey } from "@/lib/data";
import { SHORT, useCaseFilter } from "./CaseFilter";

type Point = [number, number];

/* cluster centres as fractions of the field: wide screens, then narrow */
const WIDE: Record<IndustryKey, Point> = { mfg: [0.2, 0.5], retail: [0.49, 0.27], ins: [0.5, 0.73], cross: [0.75, 0.47], energy: [0.92, 0.24], health: [0.92, 0.76] };
const TALL: Record<IndustryKey, Point> = { mfg: [0.5, 0.2], retail: [0.26, 0.52], ins: [0.74, 0.52], cross: [0.26, 0.78], energy: [0.72, 0.75], health: [0.72, 0.92] };
const KEYS = Object.keys(WIDE) as IndustryKey[];
const CENTRE: Point = [0.5, 0.47];

/** One dot per case study, gathered by industry. */
export function DotField() {
  const { cases, filter } = useCaseFilter();
  const field = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLAnchorElement | null)[]>([]);
  const labels = useRef<Partial<Record<IndustryKey, HTMLSpanElement>>>({});
  const places = useRef<Point[]>([]);
  const armed = useRef(-1);

  useEffect(() => {
    const el = field.current!;
    const layout = () => {
      const w = el.clientWidth, h = el.clientHeight, narrow = w < 700, C = narrow ? TALL : WIDE;
      const gap = narrow ? 17 : Math.min(30, w / 40);
      const spread = (focus: boolean) => (focus ? Math.min(gap * 1.65, (narrow ? w : h) / 13) : gap);
      const seen: Partial<Record<IndustryKey, number>> = {};
      cases.forEach((c, i) => {
        const dot = dots.current[i];
        if (!dot) return;
        const k = c.industry, n = (seen[k] = (seen[k] ?? -1) + 1), focus = filter === k;
        const [cx, cy] = focus ? CENTRE : C[k];
        const r = spread(focus) * Math.sqrt(n + 0.4), a = n * 2.39996;
        const x = cx * w + r * Math.cos(a), y = cy * h + r * Math.sin(a);
        dot.style.translate = `${x}px ${y}px`;
        dot.style.setProperty("--d", `${(i % 14) * 12}ms`);
        places.current[i] = [x, y];
      });
      KEYS.forEach((k) => {
        const s = labels.current[k];
        if (!s) return;
        const [cx, cy] = filter === k ? CENTRE : C[k];
        const r = spread(filter === k) * Math.sqrt((seen[k] ?? 0) + 1);
        s.style.left = `${Math.min(w - s.offsetWidth / 2, Math.max(s.offsetWidth / 2, cx * w))}px`;
        s.style.top = `${Math.max(0, Math.min(h - 22, cy * h + r + 18))}px`;
        s.style.opacity = filter === "all" || filter === k ? "1" : "0";
      });
    };
    armed.current = -1;
    tip.current?.classList.remove("on");
    const sizes = new ResizeObserver(layout);
    sizes.observe(el);
    layout();
    document.fonts.ready.then(layout);
    return () => sizes.disconnect();
  }, [cases, filter]);

  const show = (i: number) => {
    const t = tip.current!, f = field.current!;
    t.textContent = cases[i].title;
    const [x, y] = places.current[i] ?? [0, 0];
    t.style.left = `${Math.max(t.offsetWidth / 2, Math.min(f.clientWidth - t.offsetWidth / 2, x))}px`;
    t.style.top = `${y > f.clientHeight - 110 ? y - t.offsetHeight - 26 : y + 26}px`;
    t.classList.add("on");
  };
  const hide = () => tip.current?.classList.remove("on");

  return (
    <div ref={field} className="field">
      {cases.map((c, i) => {
        const on = filter === "all" || filter === c.industry;
        return (
          <Link key={c.slug} prefetch={false} ref={(el) => { dots.current[i] = el; }} className={`dot k-${c.industry}${on ? "" : " off"}`} tabIndex={on ? 0 : -1}
            data-k={c.industry} href={caseHref(c.slug)} aria-label={c.title}
            onPointerEnter={() => show(i)} onFocus={() => show(i)} onPointerLeave={hide} onBlur={hide}
            onClick={(e) => {
              /* without hover, the first tap shows the title and the second opens the study */
              if (window.matchMedia("(hover: none)").matches && armed.current !== i) {
                e.preventDefault();
                armed.current = i;
                show(i);
              }
            }} />
        );
      })}
      <div ref={tip} className="tip" role="status" />
      <div className="labels" aria-hidden="true">
        {KEYS.map((k) => <span key={k} ref={(el) => { labels.current[k] = el ?? undefined; }} data-k={k}>{SHORT[k]}</span>)}
      </div>
    </div>
  );
}
