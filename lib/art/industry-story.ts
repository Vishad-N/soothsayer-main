/*
 * The picture at the top of each success story. Where a story states a figure, the figure is drawn to scale
 * (a ring filled to it, that many units, bars in that proportion). Stories that state none get a diagram.
 * Every figure here comes from the story's own words in lib/industry-copy.ts. Change them together.
 */
import { CYAN, DEEP, DUSK, ICE, line, n, PANEL, SKY, WHITE } from "./industry-hero";
import { sectorMarkup } from "./industry-sectors";
import { motifMarkup, type Motif } from "./industry-work";

export interface StoryVisual {
  /** The figure, as large type, and what it counts. */
  figure?: string;
  caption?: string;
  /** An SVG, complete with its viewBox. */
  svg: string;
  /** A diagram fills the picture; a figure sits beside its drawing. */
  kind: "figure" | "scene";
}

const svg = (box: string, body: string) => `<svg viewBox="${box}">${body}</svg>`;
const rect = (x: number, y: number, w: number, h: number, fill: string, extra = "", rx = 3) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" fill="${fill}" ${extra}/>`;

/** A ring filled to `percent`. */
const ringTo = (percent: number) => svg("0 0 120 120",
  `<circle cx="60" cy="60" r="48" fill="none" stroke="${PANEL}" stroke-width="14"/>` +
  `<circle class="iv-ring" cx="60" cy="60" r="48" fill="none" stroke="${CYAN}" stroke-width="14" pathLength="100" stroke-dasharray="${percent} 100" transform="rotate(-90 60 60)"/>` +
  `<circle cx="60" cy="60" r="31" fill="none" stroke="${SKY}" stroke-width="1" stroke-dasharray="2 5" class="iv-spin ha-loop" style="transform-origin:60px 60px"/>`);

/** Exactly `count` marks in rows of `across`. */
const units = (count: number, across: number, size: number, gap: number, lit = count) => {
  const rows = Math.ceil(count / across);
  const at = (i: number) => [(i % across) * (size + gap), Math.floor(i / across) * (size + gap)];
  const frame = `0 0 ${n(across * (size + gap) - gap)} ${n(rows * (size + gap) - gap)}`;
  /* very many marks are drawn as one shape, which keeps the page light */
  if (count > 200) {
    const squares = Array.from({ length: count }, (_, i) => { const [x, y] = at(i); return `M${n(x)} ${n(y)}h${size}v${size}h-${size}z`; }).join("");
    return svg(frame, `<path d="${squares}" fill="${CYAN}"/>`);
  }
  return svg(frame, Array.from({ length: count }, (_, i) => {
    const [x, y] = at(i);
    return rect(x, y, size, size, i < lit ? CYAN : DUSK, `class="ha-in" style="animation-delay:${(i * (1.2 / count)).toFixed(2)}s"`);
  }).join(""));
};

/** Two bars in true proportion: what there was, and what there is with the models. */
const compare = (before: number, after: number) => {
  const top = Math.max(before, after), h = (v: number) => Math.max(2, (v / top) * 100);
  return svg("0 0 120 112",
    line("M4 106 H116", ICE, 1.5) +
    rect(18, 106 - h(before), 34, h(before), DUSK, 'class="ha-grow"') +
    rect(68, 106 - h(after), 34, h(after), CYAN, 'class="ha-grow" style="animation-delay:.35s"'));
};

/* eight to twelve days of assembly (eight solid, four more possible) against a three hour refresh */
const closeTime = () => svg("0 0 150 100",
  Array.from({ length: 12 }, (_, i) => rect((i % 6) * 25, Math.floor(i / 6) * 25, 21, 21, i < 8 ? DUSK : PANEL, i < 8 ? "" : `stroke="${DUSK}" stroke-dasharray="3 3"`)).join("") +
  rect(0, 72, 150 * (3 / 288), 21, CYAN, 'class="ha-grow"', 1) + line("M8 82.500 H150", CYAN, 1.2, 'class="ha-flow ha-loop" stroke-dasharray="3 6"'));

/* a forecast staying inside a band on both sides of what happened */
const band = () => svg("0 0 150 100",
  `<path d="M4 62 L34 46 L64 52 L94 30 L122 38 L146 18 L146 46 L122 66 L94 58 L64 80 L34 74 L4 90Z" fill="${CYAN}" opacity=".18"/>` +
  line("M4 76 L34 60 L64 66 L94 44 L122 52 L146 32", WHITE, 2.2) +
  line("M4 72 L34 64 L64 60 L94 49 L122 47 L146 37", CYAN, 2.6, 'class="ha-flow ha-loop" stroke-dasharray="6 5"'));

const clock = () => svg("0 0 120 120",
  `<circle cx="60" cy="60" r="48" fill="${PANEL}" stroke="${CYAN}" stroke-width="3"/>` +
  Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return line(`M${n(60 + 38 * Math.cos(a))} ${n(60 + 38 * Math.sin(a))} L${n(60 + 43 * Math.cos(a))} ${n(60 + 43 * Math.sin(a))}`, ICE, 2); }).join("") +
  `<g class="iv-spin ha-loop" style="transform-origin:60px 60px">${line("M60 60 V24", WHITE, 3.5)}</g>` + line("M60 60 L78 72", CYAN, 4) +
  `<circle cx="60" cy="60" r="5" fill="${WHITE}" stroke="${DEEP}"/>`);

const figure = (value: string, caption: string, drawing: string): StoryVisual => ({ kind: "figure", figure: value, caption, svg: drawing });
const scene = (motif: Motif): StoryVisual => ({ kind: "scene", svg: svg("0 0 420 320", motifMarkup(motif)) });

const STORIES: Record<string, () => StoryVisual> = {
  "energy/Transmission": () => figure("98%", "accuracy across most contingency types", ringTo(98)),
  "energy/Gas And Electric Utility": () => figure("7", "states of free-text field notes", units(7, 4, 22, 7)),
  "energy/Energy Markets": () => figure("12", "electricity hubs forecast", units(12, 4, 22, 7)),
  "energy/Oil And Gas Integrity": () => scene("queue"),

  "supply-chain-retail/Apparel Retail": () => figure("40%", "more accurate season forecast", compare(100, 140)),
  "supply-chain-retail/Global Fulfilment": () => figure("1,000", "stores stocked and fulfilled", units(1000, 40, 3, 1.6)),
  "supply-chain-retail/Food Distribution": () => figure("2×", "more than doubled forecast accuracy", compare(1, 2)),
  "supply-chain-retail/Freight Brokerage": () => figure("95%", "of spot requests priced at the optimum", ringTo(95)),

  "finance/Accounts Payable": () => figure("99%", "less manual work on supplier invoices", compare(100, 1)),
  "finance/Order To Cash": () => figure("Minutes", "from customer order to order record", clock()),
  "finance/Working Capital": () => scene("due"),
  "finance/Reporting And Close": () => figure("3 hours", "between refreshes, where the close took eight to twelve days", closeTime()),
  "finance/Revenue Planning": () => figure("8%", "revenue forecast within this, in every business unit", band()),

  "insurance/Health Claims": () => figure("<2%", "of claims reviewed by hand", units(100, 10, 9, 3, 2)),
  "insurance/Claims Litigation": () => figure("96%", "accuracy flagging claims headed for litigation", ringTo(96)),
  "insurance/Auto Claims Fraud": () => figure("60%", "less time to check proof of purchase", compare(100, 40)),
  "insurance/Document Processing": () => figure("19", "fields read from certificates", units(19, 5, 17, 6)),

  "healthcare/Hospital Operations": () => scene("log"),
  "healthcare/Patient Safety": () => scene("score"),
  "healthcare/Care Planning": () => figure("85%", "of patients, after one month of data", ringTo(85)),
  "healthcare/Rehabilitation": () => ({ kind: "scene", svg: svg("0 0 320 190", sectorMarkup("Rehabilitation and home care")) }),
};

export const storyVisual = (slug: string, sector: string | undefined): StoryVisual | undefined => STORIES[`${slug}/${sector}`]?.();
