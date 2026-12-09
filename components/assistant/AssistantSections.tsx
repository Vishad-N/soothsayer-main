/* The sections of /multilingual-virtual-assistant. Every word comes from content/pages.json, in its order; only
   the arrangement is new (the first sentence opens the page, a leading ":" the old site left on one capability is
   dropped, and a trailing ":" on a heading). If the content stops having this shape, readAssistant returns null
   and the page falls back to the shared template. */
import { FigureBand } from "@/components/content/FigureBand";
import { VideoCard } from "@/components/content/VideoCard";
import { Watch } from "@/components/assistant/Watch";
import { OnScreen } from "@/components/OnScreen";
import { LANGUAGES_ART, PLACES_ART, appIcon, capIcon } from "@/lib/art/assistant";
import type { PageDoc, VideoItem } from "@/lib/content/page-types";
import type { Block } from "@/lib/content/types";

type TextBlock = Extract<Block, { _type: "block" }>;
const words = (b: TextBlock) => b.children.map((c) => c.text).join("");
const isPlain = (b: Block): b is TextBlock => b._type === "block" && !b.listItem && !b.markDefs.length;
const tidy = (t: string, lead = false) => t.trim().replace(lead ? /^[:\s]+/ : /:$/, "");

/* a heading, then pairs of a small heading and its paragraph */
function readList(blocks: Block[]) {
  const [head, ...rest] = blocks;
  if (!head || !isPlain(head) || head.style !== "h2" || !rest.length || rest.length % 2) return null;
  const items: { title: string; text: string }[] = [];
  for (let i = 0; i < rest.length; i += 2) {
    const t = rest[i], p = rest[i + 1];
    if (!isPlain(t) || !isPlain(p) || t.style !== "h4" || p.style !== "normal") return null;
    items.push({ title: tidy(words(t)), text: tidy(words(p), true) });
  }
  return { heading: words(head), items };
}

export function readAssistant(doc: PageDoc) {
  const [intro, caps, apps, figures, ...more] = doc.sections;
  if (more.length || intro?.type !== "videos" || caps?.type !== "text" || apps?.type !== "text" || figures?.type !== "stats") return null;
  if (intro.blocks.length !== 1 || !isPlain(intro.blocks[0]) || intro.videos.length !== 1) return null;
  const opening = words(intro.blocks[0]);
  const cut = opening.indexOf(". ");
  const capabilities = readList(caps.blocks), applications = readList(apps.blocks);
  if (cut < 0 || !capabilities || !applications) return null;
  return {
    lede: opening.slice(0, cut + 1),
    rest: opening.slice(cut + 2),
    video: intro.videos[0] as VideoItem,
    capabilities, applications,
    figures: figures.stats,
  };
}

type Data = NonNullable<ReturnType<typeof readAssistant>>;

export function AssistantSections({ data }: { data: Data }) {
  const { capabilities: caps, applications: apps } = data;
  return (
    <>
      <section className="s s-white va-intro">
        <div className="wrap">
          <p className="va-rest">{data.rest}</p>
          <div className="va-video"><VideoCard video={data.video} /></div>
        </div>
      </section>

      <section className="s s-mist va-caps" aria-labelledby="va-caps-h">
        <div className="wrap">
          <div className="va-head">
            <h2 id="va-caps-h">{caps.heading}</h2>
            <OnScreen className="va-head-art va-stage" markup={LANGUAGES_ART} />
          </div>
          <Watch className="va-watch" once>
            <ul className="va-cap-grid">
              {caps.items.map((it, i) => (
                <li key={it.title} style={{ "--i": i } as React.CSSProperties}>
                  <span className="va-icon" dangerouslySetInnerHTML={{ __html: capIcon(it.title, i) }} />
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </li>
              ))}
            </ul>
          </Watch>
        </div>
      </section>

      <section className="s s-ink va-apps" aria-labelledby="va-apps-h">
        <div className="wrap">
          <div className="va-head">
            <h2 id="va-apps-h">{apps.heading}</h2>
            <OnScreen className="va-head-art va-stage" markup={PLACES_ART} />
          </div>
          <Watch className="va-watch" once>
            <ul className="va-app-grid">
              {apps.items.map((it, i) => (
                <li key={it.title} style={{ "--i": i } as React.CSSProperties}>
                  <span className="va-icon" dangerouslySetInnerHTML={{ __html: appIcon(it.title, i) }} />
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </li>
              ))}
            </ul>
          </Watch>
        </div>
      </section>

      <FigureBand figures={data.figures} />
    </>
  );
}
