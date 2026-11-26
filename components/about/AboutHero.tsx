"use client";

import { useEffect, useRef, useState } from "react";
import { createGlobe } from "@/lib/canvas/globe";
import { OFFICES } from "@/lib/data";

/** The introduction beside a globe that turns to whichever office is chosen. */
export function AboutHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const globe = useRef<ReturnType<typeof createGlobe>>(null);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const g = createGlobe(canvas.current!, OFFICES);
    globe.current = g;
    return () => { g.destroy(); globe.current = null; };
  }, []);

  return (
    <div className="wrap ha-grid">
      <div>
        <h1>An AI company working from Michigan to Hyderabad since 2014</h1>
        <p className="lede">We bring data science, predictive analytics, machine learning, deep learning and language processing to problems that matter to the business.</p>
        <div className="places" role="group" aria-label="Turn the globe to an office">
          {OFFICES.map((o, i) => (
            <button key={o.name} type="button" aria-pressed={i === selected} onClick={() => { setSelected(i); globe.current?.flyTo(i); }}>{o.name}</button>
          ))}
        </div>
        <p className="where" aria-live="polite" id="where">{OFFICES[selected].region}</p>
      </div>
      <div className="globe">
        <canvas ref={canvas} id="globe" role="img" aria-label="Globe showing Soothsayer office locations in North America, the Middle East and India" />
      </div>
    </div>
  );
}
