import type { CSSProperties } from "react";
import { Backdrop } from "@/components/Backdrop";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { Seen } from "@/components/Seen";
import { Tabs } from "@/components/Tabs";
import { CapabilityExplorer } from "@/components/home/CapabilityExplorer";
import { CompetencyWheel } from "@/components/home/CompetencyWheel";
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

      <Divider kind="fan" from="deep" to="white" />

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

      <section className="s s-white grid-bg">
        <Backdrop kind="mesh" seed={seed(1)} variant="right" className="vx-right" />
        <div className="wrap">
          <Head title="Results that matter" lede="Four measures Soothsayer publishes about the effect of its work." />
          <Seen className="results">
            <div className="r r-money">
              <strong>$150M+</strong>
              <p>in procurement impact</p>
              <svg viewBox="0 0 600 130" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 118 C80 112 120 120 180 96 S290 100 350 70 S470 66 600 8 L600 130 L0 130Z" fill="#38627E" opacity=".12" />
                <path pathLength="1" d="M0 118 C80 112 120 120 180 96 S290 100 350 70 S470 66 600 8" fill="none" stroke="#38627E" strokeWidth="3" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <div className="r r-waffle">
              <div className="waffle" aria-hidden="true">
                {Array.from({ length: 100 }, (_, i) => <i key={i} style={delay(i)} className={i < 70 ? "on" : undefined} />)}
              </div>
              <div><strong>70%</strong><p>reduction in manual processes</p></div>
            </div>
            <div className="r r-ten">
              <strong>10x</strong>
              <p>return on investment, forecasting to fulfilment</p>
              <div className="tenx" aria-hidden="true">
                <b />
                <span>{Array.from({ length: 10 }, (_, i) => <i key={i} style={delay(i * 7)} />)}</span>
              </div>
            </div>
            <div className="r r-people"><strong>25,000+</strong><p>leaders and professionals trained</p></div>
          </Seen>
        </div>
      </section>

      <Divider kind="histogram" from="white" to="ink" />

      <section className="s s-ink" id="capabilities">
        <Backdrop kind="circuit" seed={seed(2)} />
        <div className="wrap">
          <Head title="Eight ways we apply AI" lede="Point at a capability to see the shape of the problem it solves." />
          <CapabilityExplorer />
        </div>
      </section>

      <Divider kind="halftone" from="ink" to="mist" />

      <section className="s s-mist dots-bg">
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

      <Divider kind="contour" from="mist" to="steel" />

      <section className="s s-steel aug">
        <Backdrop kind="neural" seed={seed(3)} className="vx-promo" />
        <div className="wrap aug-in">
          <div>
            <h2>AuGENT, enterprise generative AI inside your own cloud</h2>
            <p>It goes beyond chat to reason, automate and adapt to your workflows, while your data stays under your control.</p>
            <div className="row"><Button href="/augent" kind="sky">Explore AuGENT</Button></div>
          </div>
          <Seen as="ul" className="stack3d">
            <li><strong>Visual no-code workflow builder</strong></li>
            <li><strong>Multi-model orchestration</strong></li>
            <li><strong>Retrieval with scoring, versioning and traceability</strong></li>
            <li><strong>Live code execution</strong></li>
            <li><strong>Structured and unstructured data</strong></li>
          </Seen>
        </div>
      </section>

      <Divider kind="bell" from="steel" to="white" />

      <section className="s s-white">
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

      <Divider kind="signal" from="white" to="deep" />

      <section className="s s-deep grid-bg">
        <Backdrop kind="grid" seed={seed(5)} />
        <div className="wrap">
          <Head title="Building digital competency" lede="A six-domain framework for organisations that want AI capability to last beyond the first project." />
          <CompetencyWheel />
        </div>
      </section>

      <Divider kind="ruler" from="deep" to="mist" />

      <section className="s s-mist">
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

      <Divider kind="steps" from="mist" to="white" />

      <section className="s s-white darwin">
        <Backdrop kind="mesh" seed={seed(7)} variant="left" className="vx-left" />
        <div className="wrap">
          <Head title="Responsible AI by design" lede="Our DARWIN framework puts governance into the build instead of adding it afterwards." />
          <Tabs className="darwin-t" label="DARWIN framework" tabs={DARWIN.map(([letter, name, text], i) => ({
            tabId: `dt${i}`, panelId: `dp${i}`, label: letter, panel: <><h3>{name}</h3><p>{text}</p></>,
          }))} />
        </div>
      </section>

      <Divider kind="network" from="white" to="ink" />

      <section className="s s-ink dots-bg">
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

      <section className="s s-white">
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

      <section className="s s-mist">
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
        backdrop={<Backdrop kind="city" seed={seed(9)} />} />
    </div>
  );
}
