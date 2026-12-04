import { Backdrop } from "@/components/Backdrop";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { CapabilityExplorer } from "@/components/home/CapabilityExplorer";
import { AugentShowcase } from "@/components/home/AugentShowcase";
import { ClarityHero } from "@/components/home/ClarityHero";
import { CompetencyWheel } from "@/components/home/CompetencyWheel";
import { Darwin } from "@/components/home/Darwin";
import { Offer } from "@/components/home/Offer";
import { Results, ResultsBackground } from "@/components/home/Results";
import { Button } from "@/components/ui/Button";
import { Head } from "@/components/ui/Head";
import { SmartLink } from "@/components/ui/SmartLink";
import { getCases } from "@/lib/content";
import { BESPOKE, DOCUMENT_STEPS, EPISODES, HOME_CLIENTS, RESPONSIBLE, STRATEGY } from "@/lib/home-content";
import { generator } from "@/lib/random";
import "./home.css";

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 712;

const PODCASTS = EPISODES.map((episode, i) => {
  const r = generator(episode.guest);
  return { ...episode, bars: Array.from({ length: 34 }, (_, j) => Math.round(12 + Math.abs(Math.sin(j / 3 + i)) * 60 * r.uniform(0.4, 1))) };
});

export default async function HomePage() {
  const cases = await getCases();
  return (
    <div className="p-index">
      <ClarityHero caseCount={cases.length} />

      <section className="s-white clients" aria-label="Companies we have helped">
        <div className="wrap clients-in">
          <div className="clients-head">
            <h2>Companies we have helped</h2>
            <SmartLink href="/about#clients">Learn more</SmartLink>
          </div>
          <div className="marquee">
            <ul>
              {HOME_CLIENTS.map((c) => <li key={c}>{c}</li>)}
              {HOME_CLIENTS.map((c) => <li key={`${c}-again`} aria-hidden="true">{c}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="s s-mist sec-results">
        <ResultsBackground />
        <div className="wrap">
          <Head title="Results That Matter" />
          <Results />
        </div>
      </section>

      <section className="s s-ink sec-cap" id="capabilities">
        <Backdrop kind="foresight" seed={seed(2)} />
        <div className="wrap">
          <Head title="Bespoke AI Solutions" lede="designed to meet your unique business needs" />
          <CapabilityExplorer />
          <div className="row more-row"><Button href="/bespoke-ai" kind="sky">Learn More</Button></div>
        </div>
      </section>

      <section className="s s-white sec-bespoke">
        <div className="wrap">
          <div className="intro">
            <p className="eyebrow">Tailored AI for Maximum Impact</p>
            <h2>Bespoke AI Solutions</h2>
            <p>We design and implement AI systems specifically customized to address your business’s unique challenges and opportunities. Our solutions are crafted to deliver significant returns on investment and ensure effective operation.</p>
          </div>
          <Offer kind="bespoke" items={BESPOKE} />
        </div>
      </section>

      <section className="s s-deep aug">
        <div className="wrap">
          <AugentShowcase>
            <p className="eyebrow">Enterprise GenAI that Thinks With Your Business</p>
            <h2>AuGENT™ Guided Evolution of Neural Transformation</h2>
            <p>AuGENT is Soothsayer’s enterprise GenAI platform deployed directly into your cloud for full control and secure cognition at scale. It goes beyond chat to reason, automate, and adapt to your workflows.</p>
          </AugentShowcase>
          <div className="aug-close">
            <p>Activate Intelligence With Impact</p>
            <Button href="https://www.augent.ai/" kind="sky">Explore AuGENT</Button>
          </div>
        </div>
      </section>

      <section className="s s-ink sec-comp">
        <div className="wrap">
          <div className="comp-head">
            <div>
              <p className="eyebrow">Capability is the differentiator. Competency is the strategy</p>
              <h2>Building Digital Competency</h2>
            </div>
            <p>At Soothsayer, we do not deliver isolated pilots. We build institutional AI muscle: the ability to deploy, govern, and evolve AI across time, teams, and technologies.</p>
          </div>
          <h3 className="comp-lead">Our 6 Domain Framework includes</h3>
          <CompetencyWheel />
          <div className="comp-foot">
            <p>Competency is what makes AI scalable &amp; sustainable</p>
            <Button href="https://www.soothsayeranalytics.ai/digital-competency" kind="sky">Know More</Button>
          </div>
        </div>
      </section>

      <Divider kind="learning" from="ink" to="white" />

      <section className="s s-white sec-idp">
        <Backdrop kind="mesh" seed={seed(6)} variant="right" className="vx-right" />
        <div className="wrap">
          <div className="intro">
            <p className="eyebrow">Documents In. Insights Out. Instantly</p>
            <h2>Intelligent Document Processing</h2>
            <p>Soothsayer’s Agentic IDP deploys smart, goal-driven agents that understand unstructured documents, extract and analyze key data points, and deliver it ready for your systems.</p>
          </div>
          <ol className="flow">
            {DOCUMENT_STEPS.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
          <div className="row more-row"><Button href="https://www.augent.ai/intelligent-document-processing">Know More</Button></div>
        </div>
      </section>

      <section className="s s-ink sec-strategy">
        <div className="wrap">
          <div className="strat-head">
            <div>
              <p className="eyebrow">Crafting Data-Driven Futures</p>
              <h2>Strategy &amp; Blueprint</h2>
            </div>
            <p>We create comprehensive, data-driven strategies and multi-year roadmaps to help organizations adopt and advance their Data Science initiatives. Our approach addresses complex problems with detailed planning and scalable solutions.</p>
          </div>
          <Offer kind="strategy" items={STRATEGY} />
        </div>
      </section>

      <section className="s s-mist darwin">
        <div className="wrap">
          <Darwin items={[...RESPONSIBLE]}>
            <div className="intro">
              <p className="eyebrow">AI with Accountability</p>
              <h2>Responsible AI by Design</h2>
              <p>Responsible AI is nota slogan. It is a capability. Soothsayer helps enterprises embed ethics, governance, and sustainability into AI strategy through our DARWIN Framework</p>
            </div>
          </Darwin>
          <div className="row more-row"><Button href="https://www.soothsayeranalytics.ai/responsible-ai">Know More</Button></div>
        </div>
      </section>

      <section className="s s-white sec-pods">
        <div className="wrap">
          <Head title="Podcasts" />
          <ul className="pods">
            {PODCASTS.map((p) => (
              <li key={p.guest}>
                <SmartLink href={p.href}>
                  <div className="eq" aria-hidden="true">{p.bars.map((h, j) => <i key={j} style={{ height: `${h}%` }} />)}</div>
                  <h3>{p.title}</h3>
                  <strong>{p.guest}</strong>
                  <span>{p.role}</span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta title={<><span>Connect with Us to Leverage Advanced AI</span> <span>Solutions That Drive Efficiency &amp; Growth</span></>}
        primary={{ label: "Get in touch", href: "/contact" }} secondary={null} city split />
    </div>
  );
}
