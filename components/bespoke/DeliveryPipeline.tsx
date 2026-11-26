"use client";

import { useEffect, useRef, useState } from "react";
import { createPipeline } from "@/lib/canvas/pipeline";
import { prefersReducedMotion } from "@/lib/stage";

const STAGES = [
  { name: "Data engineering", text: "Ingest, store and prepare structured and unstructured data for machine learning, in the cloud or on premise.", result: "Usable, governed datasets" },
  { name: "Modelling", text: "Build machine learning models that improve in performance over time with limited human intervention.", result: "Tested, measurable models" },
  { name: "Application", text: "Develop the dashboard or interface that lets end users put the AI to work.", result: "A tool people open daily" },
  { name: "MLOps", text: "Deploy to production, then manage and maintain the models as conditions change.", result: "A system that stays accurate" },
];

export function DeliveryPipeline() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef<ReturnType<typeof createPipeline>>(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    const v = createPipeline(canvas.current!);
    view.current = v;
    setAuto(!prefersReducedMotion());
    return () => { v.destroy(); view.current = null; };
  }, []);

  useEffect(() => { view.current?.show(active); }, [active]);

  useEffect(() => {
    if (!auto) return;
    const timer = setInterval(() => setActive((a) => (a + 1) % STAGES.length), 5000);
    return () => clearInterval(timer);
  }, [auto]);

  return (
    <div className="pipe">
      <div className="pipe-view"><canvas ref={canvas} aria-hidden="true" /></div>
      <div className="pipe-steps" role="tablist" aria-label="Delivery stages">
        {STAGES.map((s, i) => (
          <button key={s.name} type="button" role="tab" aria-selected={i === active} onClick={() => { setAuto(false); setActive(i); }}>
            <b>{i + 1}</b>{s.name}
          </button>
        ))}
      </div>
      <div className="pipe-text" aria-live="polite">
        {STAGES.map((s, i) => (
          <div key={s.name} className={i === active ? "st on" : "st"}>
            <p>{s.text}</p>
            <p className="out"><span>What you get:</span> {s.result}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
