"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { CAPABILITIES } from "@/lib/data";
import { VERB_GROUPS } from "@/lib/preview";
import { ArrowIcon } from "../ui/ArrowIcon";
import { Demo } from "./Demo";

/* the soft light that follows the pointer across a tile */
const spotlight = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

function Tile({ id }: { id: string }) {
  /* each tap draws the demo again from the start */
  const [runs, setRuns] = useState(0);
  const c = CAPABILITIES.find((item) => item.id === id)!;
  return (
    <li className={runs ? "pv-tile play" : "pv-tile"} onPointerMove={spotlight}>
      <button type="button" className="pv-demo" aria-label={`Play the ${c.name} demo`} onClick={() => setRuns((n) => n + 1)}>
        <span key={runs}><Demo id={id} /></span>
      </button>
      <Link href={`/bespoke-ai#${c.id}`}>
        <h4>{c.name}</h4>
        <ArrowIcon />
      </Link>
      <p>{c.summary}</p>
    </li>
  );
}

/** Three columns, one for each verb. On a phone the verbs become tabs and one column shows at a time. */
export function CapabilityBento() {
  const [verb, setVerb] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);

  const onKey = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + 3) % 3;
    tabs.current!.querySelectorAll("button")[next].focus();
    setVerb(next);
  };

  return (
    <>
      <div ref={tabs} className="pv-verbs" role="tablist" aria-label="Capabilities by question">
        {VERB_GROUPS.map((g, i) => (
          <button key={g.verb} type="button" role="tab" id={`pv-tab-${i}`} aria-controls={`pv-col-${i}`}
            aria-selected={i === verb} tabIndex={i === verb ? 0 : -1} onClick={() => setVerb(i)} onKeyDown={(e) => onKey(e, i)}>
            {g.verb}
          </button>
        ))}
      </div>
      <div className="pv-bento">
        {VERB_GROUPS.map((g, i) => (
          <div key={g.verb} id={`pv-col-${i}`} className={`pv-col pv-col-${g.ids.length}`} data-on={i === verb || undefined}>
            <div className="pv-col-head">
              <h3>{g.verb}</h3>
              <p>{g.question}</p>
            </div>
            <ul>{g.ids.map((id) => <Tile key={id} id={id} />)}</ul>
          </div>
        ))}
      </div>
    </>
  );
}
