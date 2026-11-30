import { Tabs } from "@/components/Tabs";
import { CaseRows } from "@/components/ui/CaseRows";
import { Button } from "@/components/ui/Button";
import type { CaseStudy } from "@/lib/data";
import type { PageSection, VideoItem } from "@/lib/content/page-types";
import type { Block, ImageBlock } from "@/lib/content/types";
import { Picture } from "./Picture";
import { RichText } from "./RichText";
import { VideoCard } from "./VideoCard";

const isImage = (b: Block): b is ImageBlock => b._type === "image";
const isHeading = (b: Block) => b._type === "block" && /^h\d$/.test(b.style);
/* partner marks are small and wide, and sit in a row of their own */
const isLogo = (b: ImageBlock) => Boolean(b.width && b.height && b.height <= 200 && b.width <= 460);

/** A run of small headings, each with a little text, reads better as cards than as one long column. */
function cards(blocks: Block[]) {
  const starts = blocks.flatMap((b, i) => (b._type === "block" && b.style === "h4" ? [i] : []));
  if (starts.length < 4) return null;
  /* where a picture comes before each heading, it belongs to the card that follows */
  const lead = starts.every((i) => i > 0 && isImage(blocks[i - 1]));
  const cuts = starts.map((i) => (lead ? i - 1 : i));
  return { intro: blocks.slice(0, cuts[0]), items: cuts.map((from, n) => blocks.slice(from, cuts[n + 1] ?? blocks.length)) };
}

function Text({ blocks, flip }: { blocks: Block[]; flip: boolean }) {
  const grid = cards(blocks);
  if (grid) {
    const titled = grid.intro.some(isHeading);
    return (
      <>
        {grid.intro.length > 0 && <RichText blocks={grid.intro} className="pc-intro" />}
        <ul className="pc-cards">
          {grid.items.map((item) => <li key={item[0]._key}><RichText blocks={item} top={titled ? 3 : 2} /></li>)}
        </ul>
      </>
    );
  }
  const images = blocks.filter(isImage);
  const logos = images.filter(isLogo);
  const pictures = images.filter((i) => !isLogo(i));
  const words = blocks.filter((b) => !isImage(b));
  const logoRow = logos.length > 0 && (
    <ul className="pc-logos">{logos.map((l) => <li key={l._key}><Picture image={l} width={460} /></li>)}</ul>
  );
  if (pictures.length === 1 && words.length > 0) {
    return (
      <>
        <div className={flip ? "pc-split pc-flip" : "pc-split"}>
          <RichText blocks={words} />
          <figure><Picture image={pictures[0]} width={900} /></figure>
        </div>
        {logoRow}
      </>
    );
  }
  return (
    <>
      <RichText blocks={blocks.filter((b) => !(isImage(b) && isLogo(b)))} className="pc-read" />
      {logoRow}
    </>
  );
}

export function VideoGrid({ videos }: { videos: VideoItem[] }) {
  return (
    <ul className={videos.length === 1 ? "vid-grid vid-one" : "vid-grid"}>
      {videos.map((v, i) => <li key={`${i}-${v.title}`}><VideoCard video={v} /></li>)}
    </ul>
  );
}

/** One part of a carried-over page. `index` counts the parts, to alternate their backgrounds. */
export function Section({ section, index, cases, path }: { section: PageSection; index: number; cases: readonly CaseStudy[]; path: string }) {
  const tone = index % 2 ? "s-mist" : "s-white";
  switch (section.type) {
    case "text":
      return (
        <section className={`s ${tone}`}>
          <div className="wrap"><Text blocks={section.blocks} flip={index % 2 === 1} /></div>
        </section>
      );
    case "cases": {
      const found = section.slugs.flatMap((slug) => cases.find((c) => c.slug === slug) ?? []);
      if (!found.length) return null;
      return (
        <section className={`s ${tone}`} aria-labelledby="cases-h">
          <div className="wrap">
            <div className="head"><h2 id="cases-h">{section.heading}</h2><p>Work we have delivered that draws on this.</p></div>
            <ul className="rows pc-two"><CaseRows cases={found} /></ul>
            <div className="row pc-after"><Button href="/case-studies">All case studies</Button></div>
          </div>
        </section>
      );
    }
    case "videos":
      return (
        <section className="s s-ink">
          <div className="wrap">
            {section.blocks.length > 0 && <RichText blocks={section.blocks} className="pc-intro" />}
            {!section.blocks.some(isHeading) && <h2 className="sr">Videos</h2>}
            <VideoGrid videos={section.videos} />
          </div>
        </section>
      );
    case "tabs": {
      const id = `${path.slice(1)}-${index}`;
      return (
        <section className={`s ${tone}`}>
          <div className="wrap">
            {section.intro.length > 0 && <RichText blocks={section.intro} className="pc-intro" />}
            <Tabs label="Choose a view" tabs={section.tabs.map((t) => {
              const pictures = t.blocks.filter(isImage);
              const words = t.blocks.filter((b) => !isImage(b));
              const beside = pictures.length > 0 || t.videos.length === 1;
              return {
                tabId: `t-${id}-${t.id}`, panelId: `p-${id}-${t.id}`, label: t.label,
                panel: (
                  <>
                    {words.length > 0 || beside ? (
                      <div className={beside && words.length > 0 ? "pc-split" : undefined}>
                        {words.length > 0 && <RichText blocks={words} top={3} />}
                        {pictures.length > 0 && <figure>{pictures.map((p) => <Picture key={p._key} image={p} width={900} />)}</figure>}
                        {!pictures.length && t.videos.length === 1 && <VideoCard video={t.videos[0]} />}
                      </div>
                    ) : null}
                    {(t.videos.length > 1 || (t.videos.length === 1 && pictures.length > 0)) && <VideoGrid videos={t.videos} />}
                  </>
                ),
              };
            })} />
          </div>
        </section>
      );
    }
    case "quotes":
      return (
        <section className="s s-ink" aria-labelledby="quotes-h">
          <div className="wrap">
            <div className="head stack"><h2 id="quotes-h">{section.heading}</h2></div>
            <ul className="pc-quotes">
              {section.quotes.map((q) => <li key={q.who}><figure><blockquote><p>{q.text}</p></blockquote><figcaption>{q.who}</figcaption></figure></li>)}
            </ul>
          </div>
        </section>
      );
    case "stats":
      return (
        <section className="pc-stats s-deep" aria-label="Soothsayer in numbers">
          <dl className="wrap">
            {section.stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
          </dl>
        </section>
      );
  }
}
