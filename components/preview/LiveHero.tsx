"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createTriptych, type TriptychLook } from "@/lib/canvas/triptych";
import { HERO_INDUSTRIES, type HeadlineOption } from "@/lib/preview";
import { prefersReducedMotion } from "@/lib/stage";
import { Button } from "../ui/Button";

const SECONDS = 7;

export function LiveHero({ lines, cases }: { lines: HeadlineOption["hero"]; cases: number }) {
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const headline = useRef<HTMLSpanElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const drawing = useRef<ReturnType<typeof createTriptych>>(null);
  const shown = useRef(0);
  const [mode, setMode] = useState(0);
  const [industry, setIndustry] = useState(0);
  /* the three views advance by themselves until the visitor takes over or pauses them */
  const [auto, setAuto] = useState(false);
  const [canMove, setCanMove] = useState(false);

  useEffect(() => {
    /* canvas text needs the real family name behind the CSS variable */
    const mono = getComputedStyle(hero.current!).getPropertyValue("--p-mono").trim() || "monospace";
    const look: TriptychLook = {
      signal: "#3FC1E8", accent: "#FFB547", ice: "#BFE6F4", dusk: "#4F7F99", onSolid: "#0A1F2E", backing: "10,31,46",
      font: (weight, size) => `${weight} ${size}px ${mono}`,
    };
    const t = createTriptych({
      canvas: canvas.current!, hero: hero.current!, look, labels: HERO_INDUSTRIES[0].labels,
      layout: ({ w, h }) => ({ x: 22, y: 6, w: w - 40, h: h - 10 }),
      onDrag: () => setAuto(false),
    });
    drawing.current = t;
    const moving = !prefersReducedMotion();
    setCanMove(moving);
    setAuto(moving);
    return () => { t.destroy(); drawing.current = null; };
  }, []);

  useEffect(() => { drawing.current?.setMode(mode); }, [mode]);
  useEffect(() => { drawing.current?.setLabels(HERO_INDUSTRIES[industry].labels); }, [industry]);

  /* a timer for each view, so the progress bar and the change stay in step */
  useEffect(() => {
    if (!auto) return;
    const timer = setTimeout(() => setMode((m) => (m + 1) % 3), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [auto, mode]);

  /* the new headline rises into place; the first one is already there from the server */
  useEffect(() => {
    if (shown.current === mode) return;
    shown.current = mode;
    if (prefersReducedMotion()) return;
    let alive = true;
    import("motion").then(({ animate }) => {
      const el = headline.current?.children[mode];
      if (alive && el) animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.38, ease: [0.16, 1, 0.3, 1] });
    }).catch(() => { /* without Motion the headline simply changes */ });
    return () => { alive = false; };
  }, [mode]);

  const choose = (i: number) => { setAuto(false); setMode(i); };

  const onKey = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + 3) % 3;
    tabs.current!.querySelectorAll("button")[next].focus();
    choose(next);
  };

  return (
    <section ref={hero} className="pv-hero">
      <div className="pv-wrap pv-hero-in">
        <div className="pv-hero-copy">
          <h1>
            <span className="sr">{lines.map(([, line]) => line).join(" ")}</span>
            {/* all three share one cell, so the space never changes size as they swap */}
            <span ref={headline} className="pv-lines" aria-hidden="true">
              {lines.map(([verb, line], i) => <span key={verb} data-on={i === mode || undefined}>{line}</span>)}
            </span>
          </h1>
          <p>Soothsayer Analytics designs, builds and deploys machine learning and AI systems that people in your business actually use.</p>
          <div className="pv-actions" id="hero-actions">
            <Button href="#ask" kind="sky">Bring us one decision</Button>
            <Button href="/case-studies" kind="line">See {cases} case studies</Button>
          </div>
        </div>

        <div className="pv-stage">
          <div className="pv-stage-top">
            <div className="pv-switch" role="group" aria-label="Show the example for an industry">
              {HERO_INDUSTRIES.map(({ name }, i) => (
                <button key={name} type="button" aria-pressed={i === industry} onClick={() => setIndustry(i)}>{name}</button>
              ))}
            </div>
            <span className="pv-tag">Illustrative, not client data</span>
          </div>
          <canvas ref={canvas} aria-hidden="true" />
          <div className="pv-stage-foot">
            <div ref={tabs} className={auto ? "pv-steps auto" : "pv-steps"} role="tablist" aria-label="What we do">
              {lines.map(([verb], i) => (
                <button key={verb} type="button" role="tab" aria-selected={i === mode} tabIndex={i === mode ? 0 : -1}
                  onClick={() => choose(i)} onKeyDown={(e) => onKey(e, i)}>
                  <span>{verb}</span>
                  <i style={{ animationDuration: `${SECONDS}s` }} />
                </button>
              ))}
            </div>
            {canMove && (
              <button type="button" className="pv-pause" onClick={() => setAuto((v) => !v)}>{auto ? "Pause" : "Play"}</button>
            )}
          </div>
          <p className="pv-hint">{mode === 1 ? "Drag across the chart to move “Now”." : " "}</p>
        </div>
      </div>
    </section>
  );
}
