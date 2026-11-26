"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";

type ServiceKey = "consulting" | "strategy" | "research" | "training";

const RECOMMEND: Record<ServiceKey, [title: string, text: string]> = {
  consulting: ["Data science consulting", "We scope the use case, build the solution and make sure it gets used."],
  strategy: ["Strategy and blueprint", "We find and rank the problems worth solving, check your data and set out a plan."],
  research: ["Research and development", "We investigate what is possible and develop new AI intellectual property with you."],
  training: ["Training and centre of excellence", "We mentor your team and set up the structure that lets them deliver."],
};

const HAVE = [["idea", "a use case in mind"], ["none", "data but no clear plan"], ["product", "a product idea to prove"], ["team", "a team that needs skills"]] as const;
const NEED = [["build", "it built and running"], ["plan", "a roadmap we can fund"], ["research", "original research"], ["people", "our people to do it"]] as const;
const PATH: [ServiceKey, string][] = [["strategy", "Strategy"], ["research", "Research"], ["consulting", "Build"], ["training", "Enable"]];

/* what you need decides, except where what you have shows a gap to close first */
function decide(have: string, need: string): ServiceKey {
  if (need === "people" || (have === "team" && need !== "research")) return "training";
  if (need === "plan" || (have === "none" && need === "build")) return "strategy";
  if (need === "research" || have === "product") return "research";
  return "consulting";
}

/** Sizes a select to its chosen option in browsers without `field-sizing`. */
function fit(el: HTMLSelectElement) {
  if (CSS.supports("field-sizing", "content")) return;
  const s = document.createElement("span");
  s.textContent = el.options[el.selectedIndex].text;
  s.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap";
  el.parentElement!.append(s);
  el.style.width = `calc(${s.offsetWidth}px + 1.2em)`;
  s.remove();
}

export function Recommender() {
  const [have, setHave] = useState<string>("idea");
  const [need, setNeed] = useState<string>("build");
  const first = useRef(true);
  const box = useRef<HTMLDivElement>(null);
  const haveEl = useRef<HTMLSelectElement>(null);
  const needEl = useRef<HTMLSelectElement>(null);

  const key = decide(have, need);

  useEffect(() => {
    const fitAll = () => [haveEl.current, needEl.current].forEach((el) => el && fit(el));
    fitAll();
    document.fonts.ready.then(fitAll);
    if (first.current) { first.current = false; return; }
    const el = box.current!;
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
  }, [have, need]);

  return (
    <>
      <p className="mad">
        We have <label className="sr" htmlFor="have">What you have</label>
        <select id="have" ref={haveEl} value={have} onChange={(e) => setHave(e.target.value)}>
          {HAVE.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select>{" "}
        and we need <label className="sr" htmlFor="need">What you need</label>
        <select id="need" ref={needEl} value={need} onChange={(e) => setNeed(e.target.value)}>
          {NEED.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select>.
      </p>
      <div ref={box} className="reco" aria-live="polite">
        <span>Start with</span>
        <h2 id="reco-t">{RECOMMEND[key][0]}</h2>
        <p id="reco-p">{RECOMMEND[key][1]}</p>
        <div className="row">
          <a className="btn btn-sky" id="reco-a" href={`#${key}`}><span>See what is included</span></a>
          <Button href="/contact" kind="line">Talk to us</Button>
        </div>
      </div>
      <ul className="path" aria-hidden="true">
        {PATH.map(([k, label]) => <li key={k} data-s={k} className={k === key ? "on" : undefined}>{label}</li>)}
      </ul>
    </>
  );
}
