import type { CSSProperties } from "react";
import { Backdrop } from "@/components/Backdrop";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { Tabs } from "@/components/Tabs";
import { CapabilityExplorer } from "@/components/home/CapabilityExplorer";
import { AugentShowcase } from "@/components/home/AugentShowcase";
import { CompetencyWheel } from "@/components/home/CompetencyWheel";
import { Darwin } from "@/components/home/Darwin";
import { Pipeline, type Step } from "@/components/home/Pipeline";
import { Results, ResultsBackground } from "@/components/home/Results";
import { TriptychHero } from "@/components/home/TriptychHero";
import { INDUSTRY_PAGES } from "@/lib/industries";
import { Accordion } from "@/components/ui/Accordion";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Button } from "@/components/ui/Button";
import { CaseRows } from "@/components/ui/CaseRows";
import { Head } from "@/components/ui/Head";
import { SmartLink } from "@/components/ui/SmartLink";
import { getCases } from "@/lib/content";
import { CLIENTS, INDUSTRIES, TRAINING, casesIn } from "@/lib/data";
import { getPublishedNews } from "@/lib/news";
import { generator } from "@/lib/random";
import "./home.css";

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 712;

const SECTORS = ["mfg", "retail", "ins", "energy", "health"] as const;
const industryHref = (key: (typeof SECTORS)[number]) => INDUSTRY_PAGES.find((i) => i.key === key)!.href;

const DELIVERY: Step[] = [
  ["Data engineering", "Ingest, store and prepare structured and unstructured data for machine learning."],
  ["Machine learning modelling", "Build models that improve over time with limited human intervention."],
  ["Application development", "Put a dashboard or interface in front of the people who need the answer."],
  ["DevOps and MLOps", "Deploy, monitor and maintain the solution in production."],
];

const DARWIN: [letter: string, name: string, text: string][] = [
  ["D", "Data", "Know where data comes from, who may use it and how good it is."],
  ["A", "Architecture", "Design systems that are secure, observable and replaceable."],
  ["R", "Responsibility", "Name who answers for each model's decisions."],
  ["W", "Workflow", "Keep people in the loop where judgement matters."],
  ["I", "Integration", "Fit AI into existing tools and controls."],
  ["N", "Nexus", "Connect the pieces so governance covers the whole."],
];

const EPISODES: [name: string, href: string][] = [
  ["Dr. Soumitra Dutta", "https://www.youtube.com/watch?v=krfml0ePDzU&list=PL-U2olRYqY_-f_Mnh7leX-ALjyVFzlksx&index=19"],
  ["Paul Bessire", "https://www.youtube.com/watch?v=RSIpfbiC8Ug"],
  ["Julian Morris", "https://www.youtube.com/watch?v=esevuq0zR4M&feature=youtu.be"],
  ["Dr. Lloyd Colegrove", "https://www.youtube.com/watch?v=i9s4V7prMOA&feature=youtu.be"],
];

const PODCASTS = EPISODES.map(([name, href], i) => {
  const r = generator(name);
  return { name, href, bars: Array.from({ length: 34 }, (_, j) => Math.round(12 + Math.abs(Math.sin(j / 3 + i)) * 60 * r.uniform(0.4, 1))) };
});

const delay = (d: number) => ({ "--d": d }) as CSSProperties;

export default async function HomePage() {
  const [cases, news] = await Promise.all([getCases(), getPublishedNews()]);
  return (
    <div className="p-index">
      <TriptychHero seed={seed(0)} />

      <section className="s-white clients" aria-label="Companies we have helped">
        <div className="wrap clients-in">
          <h2>Companies we have helped</h2>
          <div className="marquee">
            <ul>
              {CLIENTS.map((c) => <li key={c}>{c}</li>)}
              {CLIENTS.map((c) => <li key={`${c}-again`} aria-hidden="true">{c}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="s s-mist sec-results">
        <ResultsBackground />
        <div className="wrap">
          <Head title="Results that matter" lede="Four measures Soothsayer publishes about the effect of its work." />
          <Results />
        </div>
      </section>

      <section className="s s-ink sec-cap" id="capabilities">
        <Backdrop kind="foresight" seed={seed(2)} />
        <div className="wrap">
          <Head title="Eight ways we apply AI" lede="Point at a capability to see the shape of the problem it solves." />
          <CapabilityExplorer />
        </div>
      </section>

      <section className="s s-white sec-flow">
        <div className="wrap">
          <Head title="From raw data to a system in daily use" lede="We stay through deployment and model management, on major cloud or on-premise infrastructure." />
          <Pipeline steps={DELIVERY} />
          <div className="row"><Button href="/bespoke-ai">How bespoke AI works</Button></div>
        </div>
      </section>

      <section className="s s-deep aug">
        <div className="wrap">
          <AugentShowcase>
            <h2>AuGENT, enterprise generative AI inside your own cloud</h2>
            <p>It goes beyond chat to reason, automate and adapt to your workflows, while your data stays under your control.</p>
            <div className="row"><Button href="https://www.augent.ai/" kind="sky">Explore AuGENT</Button></div>
          </AugentShowcase>
        </div>
      </section>

      <section className="s s-mist sec-ind">
        <Backdrop kind="mesh" seed={seed(4)} variant="left" className="vx-left" />
        <div className="wrap">
          <Head title="Work grounded in your industry" lede="Pick a sector to see recent problems we have taken on." />
          <Tabs label="Industries" tabs={SECTORS.map((k) => {
            const { name } = INDUSTRIES[k];
            const inSector = casesIn(cases, k);
            return {
              tabId: `t-${k}`, panelId: `p-${k}`, label: name,
              panel: (
                <div className="indp">
                  <div>
                    <strong>{inSector.length}</strong>
                    <p>case {inSector.length === 1 ? "study" : "studies"} in {name.toLowerCase()}</p>
                    <Button href={industryHref(k)}>Open this industry</Button>
                  </div>
                  <ul className="rows"><CaseRows cases={inSector.slice(0, 4)} /></ul>
                </div>
              ),
            };
          })} />
        </div>
      </section>

      <section className="s s-ink sec-comp">
        <div className="wrap">
          <Head title="Building digital competency" lede="A six-domain framework for organisations that want AI capability to last beyond the first project." />
          <CompetencyWheel />
          <div className="row more-row"><Button href="https://www.soothsayeranalytics.ai/digital-competency" kind="sky">Know More</Button></div>
        </div>
      </section>

      <section className="s s-white sec-idp">
        <Backdrop kind="mesh" seed={seed(6)} variant="right" className="vx-right" />
        <div className="wrap">
          <Head title="Intelligent document processing" lede="Agentic processing that carries a document from inbox to ERP, with checks along the way." />
          <ol className="flow">
            <li><h3>Ingest</h3><p>Collect invoices, orders and forms from wherever they arrive.</p></li>
            <li><h3>Classify</h3><p>Work out what each document is before reading it.</p></li>
            <li><h3>Extract</h3><p>Pull fields with an understanding of their context.</p></li>
            <li><h3>Validate</h3><p>Check values against rules and source systems.</p></li>
            <li><h3>Integrate</h3><p>Post clean records into your ERP.</p></li>
          </ol>
          <div className="row more-row"><Button href="https://www.augent.ai/intelligent-document-processing">Know More</Button></div>
          <ul className="rows" style={{ marginTop: 48 }}><CaseRows cases={cases.slice(1, 4)} /></ul>
        </div>
      </section>

      <section className="s s-mist darwin">
        <div className="wrap">
          <Darwin items={DARWIN}>
            <Head title="Responsible AI by design" lede="Our DARWIN framework puts governance into the build instead of adding it afterwards." />
          </Darwin>
          <div className="row more-row"><Button href="https://www.soothsayeranalytics.ai/responsible-ai">Know More</Button></div>
        </div>
      </section>

      <section className="s s-ink dots-bg sec-train">
        <div className="wrap train">
          <div>
            <h2>Your team learns while the work gets built</h2>
            <p>We help companies set up a data science centre of excellence, pairing strategy and delivery with mentorship. More than 25,000 leaders and professionals have been trained.</p>
            <div className="row"><Button href="/corporate-training" kind="sky">Corporate training</Button></div>
          </div>
          <ul className="rows">
            {TRAINING.map((t) => (
              <li key={t.path}><SmartLink href={t.path}><span>{t.title}</span><ArrowIcon /></SmartLink></li>
            ))}
          </ul>
        </div>
      </section>

      <Divider kind="learning" from="ink" to="white" />

      <section className="s s-white sec-pods">
        <div className="wrap">
          <Head title="SoothSight podcast" lede="Conversations about data science with people who lead and practise it." />
          <ul className="pods">
            {PODCASTS.map((p) => (
              <li key={p.name}>
                <SmartLink href={p.href}>
                  <div className="eq" aria-hidden="true">{p.bars.map((h, j) => <i key={j} style={{ height: `${h}%` }} />)}</div>
                  <h3>{p.name}</h3>
                  <span>Listen on SoothSight</span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="s s-mist sec-news">
        <Backdrop kind="mesh" seed={seed(8)} variant="bottom" className="vx-bottom" />
        <div className="wrap two">
          <div>
            <h2>News and partnerships</h2>
            <ul className="rows">
              {news.slice(0, 4).map((n) => (
                <li key={n.slug}><SmartLink href={`/media/${n.slug}`}><span>{n.title}</span><ArrowIcon /></SmartLink></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Common questions</h2>
            <Accordion name="faq" items={[
              ["What does Soothsayer Analytics do?", "We are a data science consulting firm that designs, develops and deploys machine learning and AI solutions end to end."],
              ["Do you only advise, or do you build?", "Both. Engagements run from strategy and blueprints to research, model building, applications and production operations."],
              ["Where can our solution run?", "We work across major cloud platforms and on-premise infrastructure. AuGENT is deployed into your own cloud."],
              ["We are just starting. Where should we begin?", "A strategy engagement identifies problems AI can solve, assesses your data and infrastructure and ranks use cases."],
            ]} />
          </div>
        </div>
      </section>

      <Cta title="Get started on your data science journey"
        body="Tell us the decision you want to make better. We will tell you whether AI is the right way to get there."
        city />
    </div>
  );
}
