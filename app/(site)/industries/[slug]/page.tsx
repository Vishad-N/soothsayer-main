import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Backdrop } from "@/components/Backdrop";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { OnScreen } from "@/components/OnScreen";
import { AreaIndex } from "@/components/industry/AreaIndex";
import { FunctionWheel, type WheelItem } from "@/components/industry/FunctionWheel";
import { Production } from "@/components/industry/Production";
import { Systems } from "@/components/industry/Systems";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { FINANCE_ART } from "@/lib/art/industry-finance";
import { INSURANCE_ART } from "@/lib/art/industry-insurance";
import { MFG_ART } from "@/lib/art/industry-mfg";
import { RETAIL_ART } from "@/lib/art/industry-retail";
import { HEALTH_ART, iconMarkup, type ExtendedArt } from "@/lib/art/industry-health";
import { StoryCarousel } from "@/components/industry/StoryCarousel";
import { Button } from "@/components/ui/Button";
import { Head } from "@/components/ui/Head";
import { Figures } from "@/components/industry/Figures";
import { industryHeroMarkup } from "@/lib/art/industry-hero";
import { sectorMarkup } from "@/lib/art/industry-sectors";
import { storyVisual } from "@/lib/art/industry-story";
import { areaMarkup } from "@/lib/art/industry-work";
import { getCaseStudyList, getCases } from "@/lib/content";
import { INDUSTRY_PAGES, industryBySlug, storiesFor } from "@/lib/industries";
import "./industry.css";
import "./extended.css";

/* each industry with `extended` copy needs its own drawings here */
const EXTENDED_ART: Record<string, ExtendedArt> = { healthcare: HEALTH_ART, finance: FINANCE_ART, insurance: INSURANCE_ART, retail: RETAIL_ART, manufacturing: MFG_ART };

interface Props { params: Promise<{ slug: string }> }

/* only the six pages in the document exist; any other address is a 404 */
export const dynamicParams = false;

export const generateStaticParams = () => INDUSTRY_PAGES.map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = industryBySlug((await params).slug);
  if (!industry) return {};
  return { title: industry.title, description: industry.description };
}

export default async function IndustryPage({ params }: Props) {
  const industry = industryBySlug((await params).slug);
  if (!industry) notFound();

  const covers = new Map((await getCaseStudyList()).map((c) => [`/case-studies/${c.slug}`, c.cover]));
  /* each story gets its picture: its own figure or diagram, or else the cover of the case study it opens */
  const stories = storiesFor(industry, await getCases()).map((s) => ({
    ...s, visual: storyVisual(industry.slug, s.sector), cover: s.href ? covers.get(s.href) : undefined,
  }));
  const n = INDUSTRY_PAGES.indexOf(industry);
  /* seeds for the moving backgrounds, in the order they appear on the page */
  const seed = (order: number) => order * 37 + 1801 + n * 211;
  /* a story with no text of its own is only a title, so its card can be shorter */
  const brief = stories.every((s) => !s.body);

  /* the words picked out in the headline: its second sentence, which says what AI changes, or the
     industry's marked ending where there is only one */
  const [first, ...second] = industry.h1.split(/(?<=\.)\s+/);
  const marked = !second.length && industry.mark && first.endsWith(industry.mark) ? industry.mark : "";
  const claim = marked ? first.slice(0, -marked.length).trimEnd() : first;
  const change = marked || second.join(" ");
  const anchor = (theme: string) => theme.toLowerCase().replace(/[^a-z]+/g, "-");
  const areas = industry.work.areas.map((a) => ({ ...a, id: anchor(a.theme) }));
  /* the longer layout from the later copy document; industries without it keep the shorter page */
  const x = industry.extended;
  const drawings = EXTENDED_ART[industry.slug];
  /* the 8 December documents run Production after the systems and carry no directory of product names */
  const late = !!x && !x.directory;
  const wheel: WheelItem[] = x ? [
    ...x.functions.segments.map((s, i) => ({ ...s, icon: iconMarkup(drawings.segmentIcons[i]), /* a function covered on another industry page links there */
      href: s.see === "Finance page" ? "/industries/finance" : `#${anchor(s.see)}` })),
    /* a centre with somewhere to go is the ninth choice; without, it is the wheel's label */
    ...(x.functions.center.see ? [{ ...x.functions.center, see: x.functions.center.see, icon: iconMarkup("assistant"), href: `#${anchor(x.functions.center.see)}` }] : []),
  ] : [];
  const art = `<svg viewBox="0 0 560 440">${industryHeroMarkup(industry.key)}</svg>`;

  return (
    <div className="p-industry">
      <section className={x ? "hero ih ih-x s-deep" : "hero ih s-deep"}>
        <Backdrop kind="nexus" seed={seed(3)} variant={industry.key} />
        <div className="wrap ih-in">
          <div>
            {x ? <p className="ih-eyebrow">{x.eyebrow}</p> : (
              <nav className="crumbs" aria-label="Breadcrumb">
                <Link href="/industries">Industries</Link><span aria-hidden="true">/</span><span aria-current="page">{industry.name}</span>
              </nav>
            )}
            <h1>{claim}{change && <> <span>{change}</span></>}</h1>
            {x && <p className="ih-lead">{x.lead}</p>}
            <p className="ih-sub">{industry.subhead}</p>
            <div className="row ih-actions">
              <Button href="#work" kind="sky">{industry.primary}</Button>
              <Link className="ih-second" href="/contact">{industry.secondary}</Link>
            </div>
          </div>
          <figure>
            <div role="img" aria-label={industry.artLabel}><OnScreen className="ih-art" markup={art} /></div>
            <figcaption className="note">Illustrative diagram, not client data.</figcaption>
          </figure>
          {x && (
            <ul className="ih-results">
              {x.results.map((r, i) => (
                <li key={r.figure}>
                  <OnScreen className="iv" markup={drawings.results[i]} />
                  <strong>{r.figure}</strong>
                  <span>{r.text}</span>
                </li>
              ))}
            </ul>
          )}
          {/* the longer context follows the actions, across the full width, so it never pushes them off screen */}
          <p className="ih-body">{industry.body}</p>
        </div>
      </section>

      <Divider kind="signal" from="deep" to="white" />

      {x && !late && <><Production copy={x.production} art={drawings} /><Divider kind="signal" from="white" to="mist" /></>}

      <section className={x ? "s s-mist sectors" : "s s-white sectors"} id="sectors">
        <div className="wrap">
          <Head title={industry.sectors.heading} lede={industry.sectors.lead} />
          {/* the sectors sit along one line, because the work runs from one to the next */}
          <ul className={`sx sx-${industry.sectors.items.length}`}>
            {industry.sectors.items.map((sector) => (
              <li key={sector.name}>
                <div className="sx-art"><OnScreen className="iv" markup={`<svg viewBox="0 0 320 190">${sectorMarkup(sector.name)}</svg>`} /></div>
                <h3>{sector.name}</h3>
                <p>{sector.text}</p>
              </li>
            ))}
          </ul>
          {industry.sectors.closing && <p className="sec-more">{industry.sectors.closing}</p>}
        </div>
      </section>

      {x ? (
        <>
          <Divider kind="signal" from="mist" to="white" />
          <section className="s s-white" id="operation">
            <div className="wrap">
              <Head title={x.functions.heading} lede={x.functions.intro} />
              <FunctionWheel items={wheel} label={x.functions.heading} centreLabel={x.functions.center.see ? undefined : x.functions.center.name} />
            </div>
          </section>
          <Divider kind="signal" from="white" to="mist" />
        </>
      ) : <Divider kind="signal" from="white" to="mist" />}

      <section className="s s-mist work" id="work">
        <div className="wrap">
          <Head title="What we work on" lede={industry.work.lead} />
          <div className="work-in">
            <AreaIndex areas={areas.map((a) => ({ id: a.id, label: a.theme }))} />
            <div>
              {areas.map((a) => {
                const drawing = areaMarkup(industry.slug, a.theme);
                return (
                  <article key={a.id} id={a.id} aria-labelledby={`${a.id}-h`}>
                    <div className={drawing ? "wa-top" : undefined}>
                      <div>
                        <p className="tag">{a.theme}</p>
                        <h3 id={`${a.id}-h`}>{a.heading}</h3>
                        <p className="area-body">{a.body}</p>
                      </div>
                      {drawing && <div className="wa-art s-deep"><OnScreen className="iv" markup={`<svg viewBox="0 0 420 320">${drawing}</svg>`} /></div>}
                    </div>
                    <ul className={`points points-${industry.bullets}`}>
                      {a.points.map((p) => <li key={p}><span>{industry.bullets === "results" ? <Figures text={p} /> : p}</span></li>)}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {x ? (
        <>
          <Systems copy={x.systems} directory={x.directory} art={drawings} />
          {late ? (
            <>
              <Divider kind="signal" from="mist" to="white" />
              <Production copy={x.production} art={drawings} />
              <Divider kind="signal" from="white" to="ink" />
            </>
          ) : <Divider kind="signal" from="mist" to="ink" />}
        </>
      ) : <Divider kind="signal" from="mist" to="ink" />}

      <section className="s s-ink" id="stories">
        {/* frames the white cards without competing with them: nothing busy, and nothing as bright */}
        <Backdrop kind="outcomes" seed={seed(0)} variant={industry.key} />
        <div className={brief ? "wrap brief" : "wrap"}>
          <Head title="Success stories" />
          <StoryCarousel stories={stories} />
          {x && <Link className="stories-all" href="/case-studies">{x.storiesLink} <ArrowIcon /></Link>}
        </div>
      </section>

      <Divider kind="signal" from="ink" to="steel" />

      <Cta title={industry.cta.heading}
        primary={{ label: industry.cta.button, href: "/contact" }}
        secondary={null}
        city />
    </div>
  );
}
