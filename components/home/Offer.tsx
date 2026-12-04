import type { Item } from "@/lib/home-content";
import { Seen } from "../Seen";

/* One small drawing for each promise and each strategy step, in the order of lib/home-content.ts.
   Line art on a 64 x 64 grid, without words or figures. */
const BESPOKE_ART = [
  /* fitted to the business: a piece that matches the outline waiting for it */
  "M8 8h22v22H8zM34 34h22v22H34zM34 8h22v22H34zM8 34h8M22 34h8v8M30 48v8h-8M16 56H8v-8M8 42v0",
  /* returns: columns that climb, with the line above them */
  "M8 56h48M14 56V44h8v12M28 56V34h8v22M42 56V22h8v34M10 32l16-12 10 6 18-18M44 8h10v10",
  /* integration: two rings joined into what is already there */
  "M26 20a12 12 0 1 0 0 24 12 12 0 0 0 0-24zM38 20a12 12 0 1 0 0 24 12 12 0 0 0 0-24zM4 32h10M50 32h10M32 4v10M32 50v10",
];
const STRATEGY_ART = [
  /* strategy from analysis: points, and the course drawn through them */
  "M8 8v48h48M16 46h.5M24 36h.5M31 40h.5M38 24h.5M48 18h.5M14 48l38-34M42 12l12-2-2 12",
  /* a roadmap over years: a route with milestones and a flag */
  "M8 54c18 0 8-20 24-20s6-20 20-20M8 54h.5M30 34h.5M52 14V4l8 3-8 4",
  /* architecture: layers that carry one another */
  "M32 6l24 12-24 12L8 18zM8 32l24 12 24-12M8 46l24 12 24-12",
];

function Art({ d }: { d: string }) {
  return <svg viewBox="0 0 64 64" aria-hidden="true"><path d={d} pathLength="1" /></svg>;
}

/** The three promises of bespoke work, or the three parts of a strategy. */
export function Offer({ items, kind }: { items: readonly Item[]; kind: "bespoke" | "strategy" }) {
  const art = kind === "bespoke" ? BESPOKE_ART : STRATEGY_ART;
  return (
    <Seen className={`offer offer-${kind}`}>
      <ul>
        {items.map(([title, text], i) => (
          <li key={title}>
            <Art d={art[i]} />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Seen>
  );
}
