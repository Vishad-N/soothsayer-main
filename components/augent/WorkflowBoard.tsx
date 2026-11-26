"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { prefersReducedMotion } from "@/lib/stage";

type NodeId = "docs" | "data" | "rag" | "router" | "code" | "out";

const NODES: { id: NodeId; title: string; detail: string; x: number; y: number }[] = [
  { id: "docs", title: "Your documents", detail: "Structured and unstructured", x: 3, y: 12 },
  { id: "data", title: "Your systems", detail: "Databases and APIs", x: 3, y: 66 },
  { id: "rag", title: "Retrieval", detail: "Scored, versioned, traceable", x: 31, y: 38 },
  { id: "router", title: "Model router", detail: "Picks a model per step", x: 55, y: 14 },
  { id: "code", title: "Code runner", detail: "Executes generated code", x: 55, y: 66 },
  { id: "out", title: "Answer", detail: "With its sources", x: 79, y: 40 },
];

const EDGES: [NodeId, NodeId][] = [["docs", "rag"], ["data", "rag"], ["rag", "router"], ["router", "out"], ["router", "code"], ["code", "out"]];

const TASKS = ["Answer a contract question", "Reconcile this month's invoices", "Explain a sales dip with code"];

/* each step: the block that lights up, the wires that light up, and the line added to the trace */
const RUNS: [NodeId, number[], string][][] = [
  [["docs", [], "Contract library searched."], ["rag", [0], "Three clauses retrieved and scored. Latest version preferred."], ["router", [2], "Router selects a language model for legal text."], ["out", [3], "Draft answer returned with clause references for review."]],
  [["data", [], "Ledger and invoice files loaded."], ["rag", [1], "Matching purchase orders retrieved."], ["router", [2], "Router selects a model to read line items."], ["code", [4], "Code compares totals and lists mismatches."], ["out", [5], "Exceptions listed for a person to approve."]],
  [["data", [], "Quarterly sales table loaded."], ["rag", [1], "Related regional notes retrieved."], ["router", [2], "Router selects a model to write analysis code."], ["code", [4], "Code runs and ranks the regions behind the dip."], ["out", [5], "Chart and explanation returned with sources."]],
];

/** A workflow that can be run and rearranged. It is an interface concept: the steps are simulated. */
export function WorkflowBoard() {
  const board = useRef<HTMLDivElement>(null);
  const nodes = useRef<Partial<Record<NodeId, HTMLDivElement>>>({});
  const wires = useRef<(SVGPathElement | null)[]>([]);
  const timers = useRef<number[]>([]);
  const drag = useRef<{ id: NodeId; dx: number; dy: number } | null>(null);
  const [task, setTask] = useState(0);
  const [live, setLive] = useState<{ node: NodeId | null; edges: number[]; trace: string[] | null }>({ node: null, edges: [], trace: null });

  const wire = useCallback(() => {
    EDGES.forEach(([a, b], i) => {
      const A = nodes.current[a], B = nodes.current[b];
      if (!A || !B) return;
      const vertical = a === "router" && b === "code";
      const x1 = A.offsetLeft + (vertical ? A.offsetWidth / 2 : A.offsetWidth), y1 = A.offsetTop + (vertical ? A.offsetHeight : A.offsetHeight / 2);
      const x2 = B.offsetLeft + (vertical ? B.offsetWidth / 2 : 0), y2 = B.offsetTop + (vertical ? 0 : B.offsetHeight / 2);
      const d = vertical
        ? `M${x1} ${y1} C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`
        : `M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;
      wires.current[i]?.setAttribute("d", d);
    });
  }, []);

  const run = useCallback((which: number) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setLive({ node: null, edges: [], trace: [] });
    const gap = prefersReducedMotion() ? 0 : 950;
    RUNS[which].forEach(([node, edges, text], i) => {
      timers.current.push(window.setTimeout(() => {
        setLive((s) => ({ node, edges: [...s.edges, ...edges], trace: [...(s.trace ?? []), text] }));
      }, i * gap));
    });
  }, []);

  useEffect(() => {
    const sizes = new ResizeObserver(wire);
    sizes.observe(board.current!);
    document.fonts.ready.then(wire);
    if (!prefersReducedMotion()) timers.current.push(window.setTimeout(() => run(0), 1200));
    return () => { sizes.disconnect(); timers.current.forEach(clearTimeout); };
  }, [wire, run]);

  const move = (id: NodeId, x: number, y: number) => {
    const n = nodes.current[id]!, b = board.current!;
    n.style.left = Math.max(0, Math.min(b.clientWidth - n.offsetWidth, x)) + "px";
    n.style.top = Math.max(0, Math.min(b.clientHeight - n.offsetHeight, y)) + "px";
    wire();
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>, id: NodeId) => {
    if (window.innerWidth <= 760) return;
    drag.current = { id, dx: e.clientX - e.currentTarget.offsetLeft, dy: e.clientY - e.currentTarget.offsetTop };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    if (d) move(d.id, e.clientX - d.dx, e.clientY - d.dy);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>, id: NodeId) => {
    const step: Record<string, [number, number]> = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] };
    const m = step[e.key];
    if (!m) return;
    e.preventDefault();
    move(id, e.currentTarget.offsetLeft + m[0], e.currentTarget.offsetTop + m[1]);
  };

  return (
    <div className="cloud">
      <div className="cloud-bar">
        <span className="boundary">Your cloud boundary</span>
        <label htmlFor="task" className="sr">Example task</label>
        <select id="task" value={task} onChange={(e) => { const v = Number(e.target.value); setTask(v); run(v); }}>
          {TASKS.map((t, i) => <option key={t} value={i}>{t}</option>)}
        </select>
        <button type="button" className="btn btn-sky" id="run" onClick={() => run(task)}><span>Run workflow</span></button>
      </div>
      <div ref={board} className="board">
        <svg id="wires" aria-hidden="true">
          {EDGES.map((_, i) => <path key={i} ref={(el) => { wires.current[i] = el; }} className={live.edges.includes(i) ? "live" : undefined} />)}
        </svg>
        {NODES.map((n) => (
          <div key={n.id} id={`n-${n.id}`} ref={(el) => { nodes.current[n.id] = el ?? undefined; }}
            className={live.node === n.id ? "node live" : "node"} style={{ left: `${n.x}%`, top: `${n.y}%` }}
            tabIndex={0} aria-label={`${n.title}. Use arrow keys to move.`}
            onPointerDown={(e) => onPointerDown(e, n.id)} onPointerMove={onPointerMove}
            onLostPointerCapture={() => { drag.current = null; }} onKeyDown={(e) => onKeyDown(e, n.id)}>
            <strong>{n.title}</strong><span>{n.detail}</span>
          </div>
        ))}
      </div>
      <ol className="trace" id="trace" aria-live="polite">
        {live.trace === null
          ? <li>Press &quot;Run workflow&quot; to follow a task through the platform. Drag any block to rearrange it.</li>
          : live.trace.map((t) => <li key={t}>{t}</li>)}
      </ol>
    </div>
  );
}
