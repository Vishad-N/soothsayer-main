"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { SLIDES, sentence } from "@/lib/hero-slides";
import { prefersReducedMotion } from "@/lib/stage";
import { createFlip } from "@/lib/text/flip";
import { ArrowIcon } from "../ui/ArrowIcon";
import { SmartLink } from "../ui/SmartLink";

/* how long each headline stays, counted from the start of the change that brought it */
const STAY = 6500;

/** The home headline: the six slides of the live site, each character turning over into the next. The headline itself is the link to its slide's page; "Learn more" follows the mouse over it.
    It waits while it is hovered, focused or out of sight, and with reduced motion it does not turn. */
export function HeadlineSlides() {
  const root = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLSpanElement>(null);
  const lines = useRef<(HTMLSpanElement | null)[]>([]);
  const flip = useRef<ReturnType<typeof createFlip>>(null);
  const shown = useRef(0);
  const [index, setIndex] = useState(0);
  const [turns, setTurns] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    flip.current = createFlip(lines.current as HTMLSpanElement[]);
    setTurns(!prefersReducedMotion());
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const view = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; update(); }, { threshold: .5 });
    view.observe(root.current!);
    document.addEventListener("visibilitychange", update);
    return () => {
      view.disconnect();
      document.removeEventListener("visibilitychange", update);
      flip.current?.destroy();
      flip.current = null;
    };
  }, []);

  useEffect(() => {
    if (index === shown.current) return;
    shown.current = index;
    flip.current?.to(SLIDES[index].lines, prefersReducedMotion());
  }, [index]);

  useEffect(() => {
    if (!turns || held || !visible) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), STAY);
    return () => clearTimeout(timer);
  }, [turns, held, visible, index]);

  /* the label rides beside the pointer, so it is written straight to the element */
  const follow = (e: PointerEvent<HTMLHeadingElement>) => {
    if (e.pointerType !== "mouse" || !hint.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    hint.current.style.left = `${e.clientX - box.left + 14}px`;
    hint.current.style.top = `${e.clientY - box.top + 16}px`;
  };

  const slide = SLIDES[index];

  return (
    <div ref={root} className="hs" onFocus={() => setHeld(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}>
      <div className="hs-stack">
        <h1 data-depth="7" onPointerMove={follow}>
          <span className="hs-link-hold" onPointerEnter={(e) => { if (e.pointerType === "mouse") setHeld(true); }} onPointerLeave={() => setHeld(false)}>
            <SmartLink className="hs-link" href={slide.href}>
              {/* the words are read from here; the lines below keep the first slide for React and are rewritten by the animation */}
              <span className="sr">{sentence(slide)}</span>
              {SLIDES[0].lines.map((line, i) => <span key={i} className="hs-line" ref={(el) => { lines.current[i] = el; }} aria-hidden="true">{line}</span>)}
            </SmartLink>
          </span>
          <span ref={hint} className="hs-hint" aria-hidden="true">Learn more<ArrowIcon /></span>
        </h1>
        {/* every slide, unseen, in the same cell: the space is as large as the largest, so nothing moves */}
        <div className="hs-size" aria-hidden="true">
          {SLIDES.map((s) => <p key={s.href}>{s.lines.map((line) => <span key={line}>{line}</span>)}</p>)}
        </div>
      </div>
      <div className="hs-dots" role="group" aria-label="Headlines">
        {SLIDES.map((s, i) => (
          <button key={s.href} type="button" aria-current={i === index || undefined} aria-label={`Headline ${i + 1}: ${sentence(s)}`} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  );
}
