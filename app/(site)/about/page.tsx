import type { Metadata } from "next";
import { Backdrop } from "@/components/Backdrop";
import { Cta } from "@/components/Cta";
import { CtaCity } from "@/components/CtaCity";
import { Divider } from "@/components/Divider";
import { LocalTime } from "@/components/LocalTime";
import { AboutHero } from "@/components/about/AboutHero";
import { Button } from "@/components/ui/Button";
import { Head } from "@/components/ui/Head";
import { SmartLink } from "@/components/ui/SmartLink";
import { CLIENTS, CLIENTS_AMERICAS, CLIENTS_EMEA, OFFICES, TEAM } from "@/lib/data";
import { getPublishedNews } from "@/lib/news";
import "./about.css";

export const metadata: Metadata = {
  title: "About us | Soothsayer Analytics",
  description: "An AI and data science company working since 2014, with a global headquarters in Livonia, Michigan.",
};

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 712;

const ROLLS: [string, readonly string[]][] = [["Americas", CLIENTS_AMERICAS], ["Europe, Middle East and Africa", CLIENTS_EMEA]];

/* each person gets their own pattern of rings, so the list reads as a set without photographs */
function Avatar({ name, index }: { name: string; index: number }) {
  const parts = name.replace("Dr. ", "").split(/\s+/);
  return (
    <div className="av" aria-hidden="true">
      <svg viewBox="0 0 300 300">
        {Array.from({ length: 6 }, (_, k) => (
          <circle key={k} cx="150" cy="150" r={40 + k * (18 + index * 3)} fill="none" stroke="currentColor"
            strokeWidth={k % 2 ? 1.2 : 3} strokeDasharray={`${(index + 1) * k * 5 + 6} ${k * 3 + index * 4}`} />
        ))}
      </svg>
      <b>{parts[0][0] + parts[parts.length - 1][0]}</b>
    </div>
  );
}

export default async function AboutPage() {
  const news = await getPublishedNews();
  return (
    <div className="p-about">
      <section className="hero h-about s-deep">
        <CtaCity />
        <AboutHero />
      </section>

      <Divider kind="bell" from="deep" to="white" />

      <section className="s s-white">
        <Backdrop kind="mesh" seed={seed(1)} variant="right" className="vx-right" />
        <div className="wrap belief">
          <h2>We see AI as the biggest opportunity to create competitive advantage</h2>
          <div>
            <p>That belief shapes how we work. A model is only useful when the people it was built for trust it and use it, so we plan for adoption from the first conversation.</p>
            <p>Our work spans consulting, strategy, research and training, along with the AuGENT platform and solutions for ESG analytics and multilingual assistance.</p>
          </div>
        </div>
        <div className="wrap">
          <dl className="orbits">
            <div><dd>50+</dd><dt>clients</dt></div>
            <div><dd>120+</dd><dt>professionals</dt></div>
            <div><dd>65+</dd><dt>case studies</dt></div>
            <div><dd>25,000+</dd><dt>people trained</dt></div>
          </dl>
        </div>
      </section>

      <Divider kind="steps" from="white" to="mist" />

      <section className="s s-mist grid-bg">
        <Backdrop kind="grid" seed={seed(2)} />
        <div className="wrap">
          <Head title="Core team" lede="The people accountable for our direction and science." />
          <ul className="team">
            {TEAM.map((m, i) => (
              <li key={m.name}><Avatar name={m.name} index={i} /><h3>{m.name}</h3><p>{m.role}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <Divider kind="contour" from="mist" to="steel" />

      <section className="s s-steel" id="clients">
        <Backdrop kind="rings" seed={seed(3)} variant="center" className="vx-center" />
        <div className="wrap">
          <Head title="Some of the companies we have helped" lede="Across the Americas, Europe, the Middle East and Africa." />
          <ul className="clientwall">{CLIENTS.map((c) => <li key={c}>{c}</li>)}</ul>
          <details className="roster">
            <summary>Show all {CLIENTS_AMERICAS.length + CLIENTS_EMEA.length} companies</summary>
            <div className="rolls">
              {ROLLS.map(([title, names]) => (
                <div key={title}><h3>{title}, {names.length}</h3><ul>{names.map((n) => <li key={n}>{n}</li>)}</ul></div>
              ))}
            </div>
          </details>
        </div>
      </section>

      <Divider kind="halftone" from="steel" to="white" />

      <section className="s s-white">
        <div className="wrap">
          <Head title="Partnerships and milestones" lede="Selected announcements from our newsroom." />
          <ol className="spine">
            {news.map((n) => <li key={n.slug}><SmartLink href={`/media/${n.slug}`}><h3>{n.title}</h3></SmartLink></li>)}
          </ol>
          <div className="row" style={{ justifyContent: "center", marginTop: 40 }}>
            <Button href="/media">Visit the newsroom</Button>
          </div>
        </div>
      </section>

      <Divider kind="signal" from="white" to="ink" />

      <section className="s s-ink">
        <Backdrop kind="world" seed={seed(4)} className="vx-floor" />
        <div className="wrap">
          <Head title="Offices and partner locations" lede="Local time shown at each. Middle East locations include partner offices." />
          <ul className="offices">
            {OFFICES.map((o) => (
              <li key={o.name}><h3>{o.name}</h3><span>{o.region}</span><address>{o.address}</address><LocalTime timeZone={o.timeZone} /></li>
            ))}
          </ul>
        </div>
      </section>

      <Divider kind="fan" from="ink" to="mist" />

      <section className="s s-mist dots-bg">
        <div className="wrap give">
          <div>
            <h2>Beyond client work</h2>
            <p>Our philanthropy and community initiatives have their own page, including work with education-focused organisations.</p>
          </div>
          <div className="row">
            <Button href="/philanthropy">Read about philanthropy</Button>
            <Button href="/careers" kind="line">Join the team</Button>
          </div>
        </div>
      </section>

      <Divider kind="network" from="mist" to="steel" />

      <Cta title="Work with a team that stays through production"
        body="Start with a conversation about the decision you want to improve."
        primary={{ label: "Schedule a consultation", href: "/contact" }}
        secondary={{ label: "Read the case studies", href: "/case-studies" }}
        backdrop={<Backdrop kind="tunnel" seed={seed(5)} />} />
    </div>
  );
}
