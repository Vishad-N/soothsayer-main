/* The sections of /data-science-consulting. Every word comes from content/pages.json, in its order; only
   the arrangement is new. If the content stops having this shape, readConsulting returns null and the
   page falls back to the shared template. */
import { FigureBand } from "@/components/content/FigureBand";
import { Picture } from "@/components/content/Picture";
import { Seen } from "@/components/Seen";
import { HELP_ICONS, PHASE_ICONS } from "@/lib/art/consulting";
import type { PageDoc } from "@/lib/content/page-types";
import type { Block, ImageBlock } from "@/lib/content/types";

type TextBlock = Extract<Block, { _type: "block" }>;
const words = (b: TextBlock) => b.children.map((c) => c.text).join("");
const isImage = (b: Block): b is ImageBlock => b._type === "image";
/* a block with a link in it must stay whole, so the shared template shows it instead */
const isText = (b: Block): b is TextBlock => b._type === "block" && !b.markDefs.length;

export function readConsulting(doc: PageDoc) {
  const [opening, help, method, figures, ...more] = doc.sections;
  if (more.length || opening?.type !== "text" || help?.type !== "text" || method?.type !== "text" || figures?.type !== "stats") return null;

  const paragraphs = opening.blocks.filter(isText);
  if (paragraphs.length !== 2 || opening.blocks.length !== 2) return null;
  const first = words(paragraphs[0]);
  const cut = first.indexOf(". ");

  const helpText = help.blocks.filter(isText);
  const picture = help.blocks.find(isImage);
  const points = helpText.filter((b) => b.listItem);
  const [intro, heading, ...rest] = helpText.filter((b) => !b.listItem);
  if (cut < 0 || !picture || helpText.length + 1 !== help.blocks.length || !intro || !heading || rest.length || points.length !== HELP_ICONS.length) return null;

  const closing = method.blocks.filter(isText);
  if (closing.length !== 2 || method.blocks.length !== 2) return null;

  return {
    /* the first sentence opens the page; the rest of its paragraph follows below */
    lede: first.slice(0, cut + 1),
    first: first.slice(cut + 2),
    second: words(paragraphs[1]),
    intro: words(intro),
    heading: words(heading),
    points: points.map((b) => ({ key: b._key, text: words(b) })),
    picture,
    methodHeading: words(closing[0]),
    method: words(closing[1]),
    figures: figures.stats,
  };
}

const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 48 48" aria-hidden="true"><path d={d} pathLength="1" /></svg>;

export function ConsultingSections({ data }: { data: NonNullable<ReturnType<typeof readConsulting>> }) {
  return (
    <>
      <section className="s s-white dsc-open">
        <div className="wrap">
          <p>{data.first}</p>
          <p>{data.second}</p>
        </div>
      </section>

      <section className="s s-mist dsc-help">
        <div className="wrap">
          <figure><Picture image={data.picture} width={900} /></figure>
          <div>
            <p className="dsc-intro">{data.intro}</p>
            <h2>{data.heading}</h2>
            <ul>
              {data.points.map((point, i) => (
                <li key={point.key}>
                  <Icon d={HELP_ICONS[i]} />
                  <p>{point.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="s s-ink dsc-method" aria-labelledby="dsc-method-h">
        <div className="wrap">
          <div className="dsc-method-head">
            <h2 id="dsc-method-h">{data.methodHeading}</h2>
            <p>{data.method}</p>
          </div>
          {/* the six aspects the paragraph names, drawn in its order: it carries no words of its own */}
          <Seen className="dsc-track">
            {PHASE_ICONS.map((d, i) => <span key={i} aria-hidden="true" style={{ "--n": i } as React.CSSProperties}><Icon d={d} /></span>)}
          </Seen>
        </div>
      </section>

      <FigureBand figures={data.figures} />
    </>
  );
}
