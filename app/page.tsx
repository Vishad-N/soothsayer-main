import type { CSSProperties } from "react";
import { Backdrop } from "@/components/Backdrop";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { Tabs } from "@/components/Tabs";
import { CapabilityExplorer } from "@/components/home/CapabilityExplorer";
import { AugentShowcase } from "@/components/home/AugentShowcase";
import { CompetencyWheel } from "@/components/home/CompetencyWheel";
import { CtaCity } from "@/components/home/CtaCity";
import { Darwin } from "@/components/home/Darwin";
import { Results, ResultsBackground } from "@/components/home/Results";
import { TriptychHero } from "@/components/home/TriptychHero";
import { INDUSTRY_PAGES } from "@/lib/industries";
import { Accordion } from "@/components/ui/Accordion";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Button } from "@/components/ui/Button";
import { CaseRows } from "@/components/ui/CaseRows";
import { Head } from "@/components/ui/Head";
import { SmartLink } from "@/components/ui/SmartLink";
import { CASES, CLIENTS, INDUSTRIES, NEWS, TRAINING, casesFor, live } from "@/lib/data";
import { generator } from "@/lib/random";
import "./home.css";

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 712;

const SECTORS = ["mfg", "retail", "ins", "energy", "health"] as const;
const industryHref = (key: (typeof SECTORS)[number]) => INDUSTRY_PAGES.find((i) => i.key === key)!.href;

const DARWIN: [letter: string, name: string, text: string][] = [
  ["D", "Data", "Know where data comes from, who may use it and how good it is."],
  ["A", "Architecture", "Design systems that are secure, observable and replaceable."],
  ["R", "Responsibility", "Name who answers for each model's decisions."],
  ["W", "Workflow", "Keep people in the loop where judgement matters."],
  ["I", "Integration", "Fit AI into existing tools and controls."],
  ["N", "Nexus", "Connect the pieces so governance covers the whole."],
];

const PODCASTS = ["Dr. Soumitra Dutta", "Paul Bessire", "Julian Morris", "Dr. Lloyd Colegrove"].map((name, i) => {
  const r = generator(name);
  return { name, bars: Array.from({ length: 34 }, (_, j) => Math.round(12 + Math.abs(Math.sin(j / 3 + i)) * 60 * r.uniform(0.4, 1))) };
});

const delay = (d: number) => ({ "--d": d }) as CSSProperties;

export default function HomePage() {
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
        <Backdrop kind="circuit" seed={seed(2)} />
        <div className="wrap">
          <Head title="Eight ways we apply AI" lede="Point at a capability to see the shape of the problem it solves." />
          <CapabilityExplorer />
        </div>
      </section>

      <section className="s s-white sec-flow">
        <div className="wrap">
          <Head title="From raw data to a system in daily use" lede="We stay through deployment and model management, on major cloud or on-premise infrastructure." />
          <ol className="flow" style={{ "--n": 4 } as CSSProperties}>
            <li><h3>Data engineering</h3><p>Ingest, store and prepare structured and unstructured data for machine learning.</p></li>
            <li><h3>Machine learning modelling</h3><p>Build models that improve over time with limited human intervention.</p></li>
            <li><h3>Application development</h3><p>Put a dashboard or interface in front of the people who need the answer.</p></li>
            <li><h3>DevOps and MLOps</h3><p>Deploy, monitor and maintain the solution in production.</p></li>
          </ol>
          <div className="row" style={{ marginTop: 44 }}><Button href="/bespoke-ai">How bespoke AI works</Button></div>
        </div>
      </section>

      <section className="s s-deep aug">
        <div className="wrap">
          <AugentShowcase>
            <h2>AuGENT, enterprise generative AI inside your own cloud</h2>
            <p>It goes beyond chat to reason, automate and adapt to your workflows, while your data stays under your control.</p>
            <div className="row"><Button href="/augent" kind="sky">Explore AuGENT</Button></div>
          </AugentShowcase>
        </div>
      </section>

      <section className="s s-mist sec-ind">
        <Backdrop kind="mesh" seed={seed(4)} variant="left" className="vx-left" />
        <div className="wrap">
          <Head title="Work grounded in your industry" lede="Pick a sector to see recent problems we have taken on." />
          <Tabs label="Industries" tabs={SECTORS.map((k) => {
            const { name } = INDUSTRIES[k];
            const cases = casesFor(k);
            return {
              tabId: `t-${k}`, panelId: `p-${k}`, label: name,
              panel: (
                <div className="indp">
                  <div>
                    <strong>{cases.length}</strong>
                    <p>case {cases.length === 1 ? "study" : "studies"} in {name.toLowerCase()}</p>
                    <Button href={industryHref(k)}>Open this industry</Button>
                  </div>
                  <ul className="rows"><CaseRows cases={cases.slice(0, 4)} /></ul>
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
          <ul className="rows" style={{ marginTop: 48 }}><CaseRows cases={CASES.slice(1, 4)} /></ul>
        </div>
      </section>

      <section className="s s-mist darwin">
        <div className="wrap">
          <Darwin items={DARWIN}>
            <Head title="Responsible AI by design" lede="Our DARWIN framework puts governance into the build instead of adding it afterwards." />
          </Darwin>
        </div>
      </section>

      <section className="s s-ink dots-bg sec-train">
        <div className="wrap train">
          <div>
            <h2>Your team learns while the work gets built</h2>
            <p>We help companies set up a data science centre of excellence, pairing strategy and delivery with mentorship. More than 25,000 leaders and professionals have been trained.</p>
            <div className="row"><Button href={live("/corporate-training")} kind="sky">Corporate training</Button></div>
          </div>
          <ul className="rows">
            {TRAINING.map((t) => (
              <li key={t.path}><SmartLink href={live(t.path)}><span>{t.title}</span><ArrowIcon /></SmartLink></li>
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
                <SmartLink href={live("/podcasts")}>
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
              {NEWS.slice(0, 4).map((n) => (
                <li key={n.slug}><SmartLink href={live(`/media/${n.slug}`)}><span>{n.title}</span><ArrowIcon /></SmartLink></li>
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
        backdrop={<CtaCity />} />
    </div>
  );
}
