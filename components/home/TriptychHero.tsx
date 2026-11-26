"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createTriptych } from "@/lib/canvas/triptych";
import { prefersReducedMotion } from "@/lib/stage";
import { Backdrop } from "../Backdrop";
import { Button } from "../ui/Button";

const VERBS = ["Explain the unknown.", "Predict the future.", "Optimize your business."];

const CAPTIONS = [
  { title: "Scattered records become an explanation", text: "Data analysis shows what moves an outcome, and which records do not fit the pattern.", hint: "" },
  { title: "History becomes a range of likely futures", text: "Predictive analytics forecasts demand, prices and failures, with the uncertainty shown.", hint: "Drag across the chart to move \"now\"." },
  { title: "Many options converge on the best plan", text: "Optimization searches routes, schedules and settings under your real constraints.", hint: "" },
];

export function TriptychHero({ seed }: { seed: number }) {
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const verbs = useRef<HTMLDivElement>(null);
  const drawing = useRef<ReturnType<typeof createTriptych>>(null);
  const [mode, setMode] = useState(0);
  /* the three views advance by themselves until the visitor takes over */
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    const t = createTriptych({ canvas: canvas.current!, verbs: verbs.current!, hero: hero.current!, onDrag: () => setAuto(false) });
    drawing.current = t;
    setAuto(!prefersReducedMotion());
    return () => { t.destroy(); drawing.current = null; };
  }, []);

  useEffect(() => { drawing.current?.setMode(mode); }, [mode]);

  useEffect(() => {
    if (!auto) return;
    const timer = setInterval(() => setMode((m) => (m + 1) % 3), 7000);
    return () => clearInterval(timer);
  }, [auto]);

  const choose = (i: number) => { setAuto(false); setMode(i); };

  const onKey = (e: KeyboardEvent, i: number) => {
    const step = /Down|Right/.test(e.key) ? 1 : /Up|Left/.test(e.key) ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + 3) % 3;
    verbs.current!.querySelectorAll("button")[next].focus();
    choose(next);
  };

  const caption = CAPTIONS[mode];

  return (
    <section ref={hero} className="hero h-home s-deep">
      <Backdrop kind="rain" seed={seed} className="vx-hero" />
      <canvas ref={canvas} id="triptych" aria-hidden="true" />
      <div className="wrap h-home-in">
        <h1 className="sr">Explain the unknown. Predict the future. Optimize your business.</h1>
        <div ref={verbs} className={auto ? "verbs auto" : "verbs"} role="tablist" aria-label="What we do">
          {VERBS.map((v, i) => (
            <button key={v} type="button" role="tab" aria-selected={i === mode} onClick={() => choose(i)} onKeyDown={(e) => onKey(e, i)}>
              {v}<i />
            </button>
          ))}
        </div>
        <p className="lede">Soothsayer Analytics designs, builds and deploys machine learning and AI systems that people in your business actually use.</p>
        <div className="row">
          <Button href="/contact" kind="sky">Schedule a consultation</Button>
          <Button href="/case-studies" kind="line">See 57 case studies</Button>
        </div>
      </div>
      <div className="wrap h-home-cap" aria-live="polite">
        <div>
          <h2 id="cap-t">{caption.title}</h2>
          <p id="cap-p">{caption.text}</p>
        </div>
        <p className="note">Illustrative animation, not client data. <span>{caption.hint}</span></p>
      </div>
    </section>
  );
}
