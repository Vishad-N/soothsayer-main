"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Story } from "@/lib/industries";
import { ArrowIcon } from "../ui/ArrowIcon";

/** Success stories in a row that scrolls by swipe, trackpad, keyboard or the two buttons. It never moves by itself. */
export function StoryCarousel({ stories }: { stories: Story[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false, scrolls: true });

  const measure = useCallback(() => {
    const el = track.current!;
    const max = el.scrollWidth - el.clientWidth;
    setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2, scrolls: max > 2 });
  }, []);

  useEffect(() => {
    const sizes = new ResizeObserver(measure);
    sizes.observe(track.current!);
    return () => sizes.disconnect();
  }, [measure]);

  const move = (direction: 1 | -1) => {
    const el = track.current!;
    const card = el.firstElementChild as HTMLElement;
    el.scrollBy({ left: direction * (card.offsetWidth + parseFloat(getComputedStyle(el).columnGap)), behavior: "smooth" });
  };

  return (
    <div className="stories" role="group" aria-roledescription="carousel" aria-label="Success stories">
      <ul ref={track} onScroll={measure} tabIndex={0} aria-label={`${stories.length} stories`}>
        {stories.map((s) => {
          const inside = (
            <>
              {s.sector && <span className="tag">{s.sector}</span>}
              <h3>{s.headline}</h3>
              {s.body && <p>{s.body}</p>}
              {s.href && <span className="go">Read the case study <ArrowIcon /></span>}
            </>
          );
          return (
            <li key={s.headline}>
              {s.href ? <a href={s.href} target="_blank" rel="noopener">{inside}</a> : <article>{inside}</article>}
            </li>
          );
        })}
      </ul>
      {edge.scrolls && (
        <div className="stories-nav">
          <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Previous story">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="Next story">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}
