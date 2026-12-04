/* The sections of /strategy-blueprint. Every word comes from content/pages.json, in its order; only the
   arrangement is new. If the content stops having this shape, readStrategy returns null and the page
   falls back to the shared template. */
import { FigureBand } from "@/components/content/FigureBand";
import { OnScreen } from "@/components/OnScreen";
import { MATRIX_ART, PLAN_ART } from "@/lib/art/strategy";
import type { PageDoc } from "@/lib/content/page-types";
import type { Block } from "@/lib/content/types";

type TextBlock = Extract<Block, { _type: "block" }>;
const words = (b: TextBlock) => b.children.map((c) => c.text).join("");
/* plain text only: a block with a link in it must stay whole */
const isText = (b: Block): b is TextBlock => b._type === "block" && b.style === "normal" && !b.markDefs.length;

/* one line drawing for each of the six points, in the page's order, on a 48 x 48 grid:
   find the problem, translate it, scale and deploy, data, architect, build */
const ICONS = [
  "M21 6a15 15 0 1 0 0 30 15 15 0 0 0 0-30zM32 32l10 10M15 21h.5M21 15h.5M26 24h.5M21 22v.5",
  "M6 8h20v16H6zM22 24h20v16H22zM32 10h8v8M16 38H8v-8M12 14h8M28 32h8",
  "M6 42h36M10 42V30h8v12M20 42V22h8v20M30 42V12h8v30M8 20L30 6m0 0h-9m9 0v9",
  "M8 12c0-3 7-6 16-6s16 3 16 6-7 6-16 6-16-3-16-6zM8 12v24c0 3 7 6 16 6s16-3 16-6V12M8 24c0 3 7 6 16 6s16-3 16-6",
  "M24 4l18 9-18 9-18-9zM6 24l18 9 18-9M6 35l18 9 18-9",
  "M24 5l17 9v20l-17 9-17-9V14zM7 14l17 9 17-9M24 23v20M33 9.500L16 18.500",
];

export function readStrategy(doc: PageDoc) {
  const [opening, plan, figures, ...more] = doc.sections;
  if (more.length || opening?.type !== "text" || plan?.type !== "text" || figures?.type !== "stats") return null;
  if (opening.blocks.length !== 1 || !isText(opening.blocks[0])) return null;
  const first = words(opening.blocks[0]);
  const cut = first.indexOf(". ");

  const blocks = plan.blocks.filter(isText);
  if (cut < 0 || blocks.length !== plan.blocks.length) return null;
  const [heading, ...rest] = blocks;
  const points = rest.filter((b) => b.listItem);
  const closing = rest.filter((b) => !b.listItem);
  if (!heading || heading.listItem || points.length !== ICONS.length || closing.length !== 2) return null;

  return {
    /* the first sentence opens the page; the rest of its paragraph follows below */
    lede: first.slice(0, cut + 1),
    statement: first.slice(cut + 2),
    heading: words(heading),
    points: points.map((b) => ({ key: b._key, text: words(b) })),
    closing: closing.map((b) => ({ key: b._key, text: words(b) })),
    figures: figures.stats,
  };
}

export function StrategySections({ data }: { data: NonNullable<ReturnType<typeof readStrategy>> }) {
  return (
    <>
      <section className="s s-white sg-state">
        <div className="wrap"><p>{data.statement}</p></div>
      </section>

      <section className="s s-ink sg-plan" aria-labelledby="sg-plan-h">
        <div className="wrap">
          <h2 id="sg-plan-h">{data.heading}</h2>
          <ul>
            {data.points.map((point, i) => (
              <li key={point.key}>
                <svg viewBox="0 0 48 48" aria-hidden="true"><path d={ICONS[i]} /></svg>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="s s-mist sg-close">
        <div className="wrap">
          {data.closing.map((paragraph, i) => (
            <article key={paragraph.key}>
              <OnScreen className="sg-picture feature-stage-small" markup={i ? PLAN_ART : MATRIX_ART} />
              <p>{paragraph.text}</p>
            </article>
          ))}
        </div>
      </section>

      <FigureBand figures={data.figures} />
    </>
  );
}
