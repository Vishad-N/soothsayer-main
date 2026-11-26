import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Backdrop } from "@/components/Backdrop";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { OnScreen } from "@/components/OnScreen";
import { AreaIndex } from "@/components/industry/AreaIndex";
import { StoryCarousel } from "@/components/industry/StoryCarousel";
import { Button } from "@/components/ui/Button";
import { Head } from "@/components/ui/Head";
import { industryHeroMarkup } from "@/lib/art/industry-hero";
import { INDUSTRY_PAGES, industryBySlug } from "@/lib/industries";
import "./industry.css";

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

  const n = INDUSTRY_PAGES.indexOf(industry);
  /* seeds for the moving backgrounds, in the order they appear on the page */
  const seed = (order: number) => order * 37 + 1801 + n * 211;
  /* a story with no text of its own is only a title, so its card can be shorter */
  const brief = industry.stories.every((s) => !s.body);

  /* a second sentence in the headline is the one that says what AI changes */
  const [claim, ...change] = industry.h1.split(/(?<=\.)\s+/);
  const areas = industry.work.areas.map((a) => ({ ...a, id: a.theme.toLowerCase().replace(/[^a-z]+/g, "-") }));
  const art = `<svg viewBox="0 0 560 440">${industryHeroMarkup(industry.key)}</svg>`;

  return (
    <div className="p-industry">
      <section className="hero ih s-deep">
        <div className="wrap ih-in">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/industries">Industries</Link><span aria-hidden="true">/</span><span aria-current="page">{industry.name}</span>
            </nav>
            <h1>{claim}{change.length > 0 && <> <span>{change.join(" ")}</span></>}</h1>
            <p className="ih-sub">{industry.subhead}</p>
            <p className="ih-body">{industry.body}</p>
            <div className="row ih-actions">
              <Button href="#work" kind="sky">{industry.primary}</Button>
              <Link className="ih-second" href="/contact">{industry.secondary}</Link>
            </div>
          </div>
          <figure>
            <div role="img" aria-label={industry.artLabel}><OnScreen className="ih-art" markup={art} /></div>
            <figcaption className="note">Illustrative diagram, not client data.</figcaption>
          </figure>
        </div>
      </section>

      <Divider kind={industry.divider} from="deep" to="white" />

      <section className="s s-white" id="sectors">
        <div className="wrap sec">
          <div className="sec-head">
            <h2>{industry.sectors.heading}</h2>
            {industry.sectors.lead && <p>{industry.sectors.lead}</p>}
          </div>
          <div>
            <ul>
              {industry.sectors.items.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}
            </ul>
            {industry.sectors.closing && <p className="sec-more">{industry.sectors.closing}</p>}
          </div>
        </div>
      </section>

      <Divider kind="ruler" from="white" to="mist" />

      <section className="s s-mist work" id="work">
        <div className="wrap">
          <Head title="What we work on" lede={industry.work.lead} />
          <div className="work-in">
            <AreaIndex areas={areas.map((a) => ({ id: a.id, label: a.theme }))} />
            <div>
              {areas.map((a) => (
                <article key={a.id} id={a.id} aria-labelledby={`${a.id}-h`}>
                  <p className="tag">{a.theme}</p>
                  <h3 id={`${a.id}-h`}>{a.heading}</h3>
                  <p className="area-body">{a.body}</p>
                  <ul className={`points points-${industry.bullets}`}>
                    {a.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Divider kind="fan" from="mist" to="ink" />

      <section className="s s-ink" id="stories">
        <Backdrop kind="circuit" seed={seed(0)} />
        <div className={brief ? "wrap brief" : "wrap"}>
          <Head title="Success stories" />
          <StoryCarousel stories={industry.stories} />
        </div>
      </section>

      <Divider kind="learning" from="ink" to="steel" />

      <Cta title={industry.cta.heading}
        primary={{ label: industry.cta.button, href: "/contact" }}
        secondary={null}
        backdrop={<Backdrop kind="city" seed={seed(1)} />} />
    </div>
  );
}
