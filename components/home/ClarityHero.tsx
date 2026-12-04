import { LANES, LINE_FROM, SIZES, TONES, particles, place, strand, tone, trend } from "@/lib/art/clarity";
import { Button } from "../ui/Button";
import { ClarityMotion } from "./ClarityMotion";
import { HeadlineSlides } from "./HeadlineSlides";
import { HeroOrbits, HeroSky, HeroUnits } from "./HeroDepth";
import { HeroParallax } from "./HeroParallax";

/* one for each headline line, under its part of the field */
const CAPTIONS = [
  { title: "Scattered records become an explanation", text: "Data analysis shows what moves an outcome, and which records do not fit the pattern." },
  { title: "History becomes a range of likely futures", text: "Predictive analytics forecasts demand, prices and failures, with the uncertainty shown." },
  { title: "Many options converge on the best plan", text: "Optimization searches routes, schedules and settings under your real constraints." },
];

/* The still drawing: phones, reduced motion and no scripts. All the points of one tone are one path of
   dots (a hair-length line with round ends), so it stays a handful of elements. */
const W = 1000, H = 300;
const at = (u: number, y: number) => `${(u * W).toFixed(0)} ${(y * H).toFixed(0)}`;
const curve = (from: number, to: number, y: (u: number) => number) =>
  "M" + Array.from({ length: 25 }, (_, i) => from + ((to - from) * i) / 24).map((u) => at(u, y(u))).join("L");

const DOTS = particles(460).reduce<string[]>((paths, p) => {
  const { y, clear } = place(p, p.u);
  paths[tone(p, clear)] += `M${at(p.u, y)}h.01`;
  return paths;
}, TONES.map(() => ""));
const STRANDS = LANES.map((lane) => curve(.45, 1, (u) => strand(u, lane))).join("");

function Still() {
  return (
    <div className="clarity-still">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        <path d={STRANDS} stroke={TONES[1]} strokeWidth="1" strokeOpacity=".18" />
        <path d={curve(LINE_FROM + .08, 1, trend)} stroke={TONES[4]} strokeWidth="3" />
        {DOTS.map((d, i) => <path key={TONES[i]} d={d} stroke={TONES[i]} strokeWidth={SIZES[i] * 2} />)}
      </svg>
    </div>
  );
}

export function ClarityHero({ caseCount }: { caseCount: number }) {
  return (
    <section className="hero clarity">
      <HeroParallax />
      <HeroSky />
      <div className="wrap clarity-top">
        <HeadlineSlides />
        <div className="clarity-say">
          <p className="lede" data-depth="4">Soothsayer Analytics designs, builds and deploys machine learning and AI systems that people in your business actually use.</p>
          <div className="row" data-depth="6">
            <Button href="/contact" kind="sky">Schedule a consultation</Button>
            <Button href="/case-studies" kind="line">{caseCount > 1 ? `See ${caseCount} case studies` : "Case studies"}</Button>
          </div>
        </div>
      </div>

      {/* edge to edge: outside .wrap on purpose */}
      <div className="clarity-field">
        <HeroOrbits />
        <Still />
        <ClarityMotion />
        <HeroUnits />
      </div>

      <div className="wrap">
        <ul className="clarity-caps">
          {CAPTIONS.map((c, i) => (
            <li key={c.title} data-depth={2 + i}><h2>{c.title}</h2><p>{c.text}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
