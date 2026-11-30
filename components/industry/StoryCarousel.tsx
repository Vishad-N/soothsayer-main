"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { StoryVisual } from "@/lib/art/industry-story";
import type { Picture as Cover } from "@/lib/content/types";
import type { Story } from "@/lib/industries";
import { Picture } from "../content/Picture";
import { OnScreen } from "../OnScreen";
import { ArrowIcon } from "../ui/ArrowIcon";

type Card = Story & { visual?: StoryVisual; cover?: Cover };

/** Success stories in a row that scrolls by swipe, trackpad, keyboard or the two buttons. It never moves by itself. */
export function StoryCarousel({ stories }: { stories: Card[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false, scrolls: true });

  const measure = useCallback(() => {
    /* the size observer can report once more after the carousel has left the page */
    const el = track.current;
    if (!el) return;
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
      <ul ref={track} data-more={edge.scrolls && !edge.end ? "" : undefined} data-before={edge.scrolls && !edge.start ? "" : undefined} onScroll={measure} tabIndex={0} aria-label={`${stories.length} stories`}>
        {stories.map((s) => {
          const inside = (
            <>
              {s.visual ? (
                <div className={`sv sv-${s.visual.kind}`}>
                  <OnScreen className="iv sv-art" markup={s.visual.svg} />
                  {s.visual.figure && <p className={s.visual.figure.length > 5 ? "sv-long" : undefined}><strong>{s.visual.figure}</strong><span>{s.visual.caption}</span></p>}
                </div>
              ) : s.cover ? (
                <div className="sv sv-cover"><Picture image={{ ...s.cover, alt: "" }} width={720} /></div>
              ) : null}
              {s.sector && <span className="tag">{s.sector}</span>}
              <h3>{s.headline}</h3>
              {s.body && <p>{s.body}</p>}
              {s.href && <span className="go">Read the case study <ArrowIcon /></span>}
            </>
          );
          return (
            <li key={s.headline}>
              {s.href ? <Link href={s.href} prefetch={false}>{inside}</Link> : <article>{inside}</article>}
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
