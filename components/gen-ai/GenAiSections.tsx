/* The sections of /gen-ai-for-business-transformation. Every word comes from content/pages.json, in its
   order; only the arrangement is new. If the content stops having this shape (an editor adds or removes
   a part), readGenAi returns null and the page falls back to the shared template. */
import { FigureBand } from "@/components/content/FigureBand";
import { Picture } from "@/components/content/Picture";
import { RichText } from "@/components/content/RichText";
import { VideoCard } from "@/components/content/VideoCard";
import { Tabs } from "@/components/Tabs";
import type { PageDoc, PageSection } from "@/lib/content/page-types";
import type { Block, ImageBlock } from "@/lib/content/types";

type TextBlock = Extract<Block, { _type: "block" }>;
const words = (b: TextBlock) => b.children.map((c) => c.text).join("");
const isImage = (b: Block): b is ImageBlock => b._type === "image";
/* plain paragraphs only: one with a link in it must stay whole */
const isPlain = (b: Block): b is TextBlock => b._type === "block" && b.style === "normal" && !b.listItem && !b.markDefs.length;

export function readGenAi(doc: PageDoc) {
  const [overview, work, cases, figures, ...more] = doc.sections;
  if (more.length || overview?.type !== "text" || work?.type !== "text" || cases?.type !== "tabs" || figures?.type !== "stats") return null;

  const paragraphs = overview.blocks.filter(isPlain);
  if (paragraphs.length !== 2 || paragraphs.length !== overview.blocks.length) return null;
  /* the first sentence opens the page; the rest of its paragraph follows below */
  const opening = words(paragraphs[0]);
  const cut = opening.indexOf(". ");
  if (cut < 0) return null;

  const [heading, ...pairs] = work.blocks;
  if (!heading || heading._type !== "block" || pairs.length % 2 || !pairs.length) return null;
  const solutions: { picture: ImageBlock; title: string; key: string }[] = [];
  for (let i = 0; i < pairs.length; i += 2) {
    const picture = pairs[i], title = pairs[i + 1];
    if (!isImage(picture) || title._type !== "block") return null;
    solutions.push({ picture, title: words(title), key: picture._key });
  }

  return {
    lede: opening.slice(0, cut + 1),
    first: opening.slice(cut + 2),
    second: words(paragraphs[1]),
    heading: words(heading),
    solutions,
    cases: cases as Extract<PageSection, { type: "tabs" }>,
    figures: figures.stats,
  };
}

export function GenAiSections({ data }: { data: NonNullable<ReturnType<typeof readGenAi>> }) {
  const { cases } = data;
  const [title, ...introduction] = cases.intro;
  return (
    <>
      <section className="s s-white ga-over">
        <div className="wrap">
          <p className="ga-first">{data.first}</p>
          <p className="ga-second">{data.second}</p>
        </div>
      </section>

      <section className="s s-mist ga-work" aria-labelledby="ga-work-h">
        <div className="wrap">
          <h2 id="ga-work-h">{data.heading}</h2>
          <ul>
            {data.solutions.map((s) => (
              <li key={s.key}>
                {/* decorative beside its title; the old site's description named an unrelated logo */}
                <Picture image={{ ...s.picture, alt: "" }} width={900} />
                <h3>{s.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="s s-ink ga-uses">
        <div className="wrap">
          <div className="ga-uses-head">
            {title && <RichText blocks={[title]} />}
            {introduction.length > 0 && <RichText blocks={introduction} />}
          </div>
          <Tabs label="Choose a view" tabs={cases.tabs.map((t) => ({
            tabId: `t-ga-${t.id}`, panelId: `p-ga-${t.id}`, label: t.label,
            panel: (
              <div className="ga-case">
                <RichText blocks={t.blocks} top={3} />
                {t.videos.map((v, i) => <VideoCard key={i} video={v} />)}
              </div>
            ),
          }))} />
        </div>
      </section>

      <FigureBand figures={data.figures} />
    </>
  );
}
