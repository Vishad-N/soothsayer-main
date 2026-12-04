"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createCapabilityViz } from "@/lib/canvas/capability";
import { HOME_CAPABILITIES } from "@/lib/home-content";

export function CapabilityExplorer() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const viz = useRef<ReturnType<typeof createCapabilityViz>>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const v = createCapabilityViz(canvas.current!);
    viz.current = v;
    return () => { v.destroy(); viz.current = null; };
  }, []);

  useEffect(() => { viz.current?.show(active); }, [active]);

  return (
    <div className="capx">
      <ul>
        {HOME_CAPABILITIES.map((c, i) => (
          <li key={c.id}>
            <Link href={c.path} className={i === active ? "on" : undefined}
              onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <span>{c.name}</span>
              <small>{c.summary}</small>
            </Link>
          </li>
        ))}
      </ul>
      <figure>
        <canvas ref={canvas} aria-hidden="true" />
        <figcaption>{HOME_CAPABILITIES[active].summary}</figcaption>
      </figure>
    </div>
  );
}
