import type { Metadata } from "next";
import { Backdrop } from "@/components/Backdrop";
import { Divider } from "@/components/Divider";
import { PageHero } from "@/components/content/PageHero";
import { EnquirySection } from "@/components/forms/EnquirySection";
import { Button } from "@/components/ui/Button";
import "@/app/content.css";
import "./philanthropy.css";

/* Text from soothsayeranalytics.com/philanthropy as read on 2 December 2026, word for word apart from one capital letter fixed ("And" to "and"). */
const DESCRIPTION =
  "The objective of the Soothsayer Foundation is to raise awareness and solve problems such as the environmental crisis and the K-3 summer reading slide.";

export const metadata: Metadata = {
  title: "Philanthropy | Soothsayer Analytics",
  description: DESCRIPTION,
  alternates: { canonical: "/philanthropy" },
};

type Area = "environment" | "education" | "healthcare";

const AREAS: { key: Area; name: string }[] = [
  { key: "environment", name: "Environment" },
  { key: "education", name: "Education" },
  { key: "healthcare", name: "Healthcare" },
];

const PLAN: { area: Area; text: string }[] = [
  { area: "environment", text: "Firstly our intent is to raise awareness of the environmental crisis that we as a species have brought upon Earth and how to counter it. We will start by giving presentations at schools and business offices with detailed information about recycling and our enormously high plastic usage.  We will distribute a reusable multi-purpose bag, for free, at grocery stores, supermarket, schools, etc. During this time frame, we will also search for alternatives for carryout food packaging and then promote the solution among restaurants." },
  { area: "healthcare", text: "Next, we will move on to the public health care and hygiene crisis. There we will focus on daily health and clothing. We will run multiple clothing drives throughout the span of one year and will open the public eye to the number of people without these necessities and also to the dangers of improper hygiene." },
  { area: "education", text: "Along with the other two, we promote the necessity of STEAM education by counseling elementary and middle school kids to have them understand career opportunities in STEAM. Also, we are partnered with “Kids Read Now” and will aid in providing learning opportunities for disadvantaged children." },
  { area: "environment", text: "Lastly, we will promote aiding native animal and plants rather than the more competitive invasive species, among the general population. This will be done by distributing hand-outs to pedestrians and also to people entering an environment related to building such as the local nature center." },
];

/* the figures are the ones Kids Read Now's paragraph states */
const KRN_FIGURES = [
  { value: "2010", label: "Founded by Leib Lure and his wife Barbara" },
  { value: "160,000", label: "new books delivered" },
  { value: "27,000", label: "K-3 students helped, nearly" },
];

/* line drawings, no words: a leaf, an open book and a heart with a cross */
function AreaIcon({ area }: { area: Area }) {
  return (
    <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {area === "environment" && <><path d="M9 39C9 21 20 9 40 8c0 20-11 32-26 31" /><path d="M9 39c6-9 12-15 22-21" /></>}
      {area === "education" && <><path d="M24 14c-4-3-10-4-17-4v26c7 0 13 1 17 4 4-3 10-4 17-4V10c-7 0-13 1-17 4Z" /><path d="M24 14v26" /></>}
      {area === "healthcare" && <><path d="M24 40S7 30 7 18a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 22-17 22Z" /><path d="M24 20v10M19 25h10" /></>}
    </svg>
  );
}

const seed = (n: number) => n * 37 + 2263;

export default function PhilanthropyPage() {
  return (
    <div className="p-content p-philanthropy">
      <PageHero title="Philanthropy" seed={seed(0)} lede={DESCRIPTION}
        crumbs={[{ label: "Home", href: "/" }, { label: "Philanthropy" }]}
        art={
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/public/home/assets/img/soothsayer-foundation-logo.webp" alt="Soothsayer Foundation logo" width={2234} height={1180} fetchPriority="high" />
        }>
        <div className="row ph-actions">
          <Button href="#enquire" kind="sky">Reach out to us</Button>
        </div>
      </PageHero>

      <Divider kind="bell" from="deep" to="white" />

      <section className="s s-white" aria-labelledby="foundation-h">
        <div className="wrap">
          <div className="head">
            <h2 id="foundation-h">Soothsayer Foundation</h2>
            <p>Our goal is the betterment of not only the environment but also its residents. Our core focus will be on the:</p>
          </div>
          <ul className="phil-areas">
            {AREAS.map((a) => (
              <li key={a.key} className="phil-area">
                <AreaIcon area={a.key} />
                <h3>{a.name}</h3>
              </li>
            ))}
          </ul>
          <ol className="phil-plan">
            {PLAN.map((p, i) => (
              <li key={i}>
                <span className="phil-tag">{AREAS.find((a) => a.key === p.area)?.name}</span>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Divider kind="signal" from="white" to="ink" />

      <section className="s s-ink phil-krn" aria-labelledby="krn-h">
        <Backdrop kind="foresight" seed={seed(1)} className="vx-floor" />
        <div className="wrap phil-krn-in">
          <figure className="phil-plate">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/public/home/assets/img/readmore.webp" alt="Kids Read Now logo" width={2234} height={1180} loading="lazy" decoding="async" />
          </figure>
          <div>
            <h2 id="krn-h">Kids Read Now</h2>
            <p>Kids Read Now is a non-profit organization whose mission is to eliminate the k-3 summer reading slide, a phenomenon that causes young learners to lose two to three months of crucial reading skills each summer.</p>
            <p>Founded in 2010 by Leib Lure and his wife Barbara, Kids Read Now engages students, parents, and educators in a summer reading program that helps kids maintain or improve their reading skills over the summer break.</p>
            <p>Combining breakthrough communication technology and the research backed principles of choices, challenges, and rewards, Kids Read Now has delivered over 160,000 new books to help nearly 27,000 K-3 students build a love of reading.</p>
          </div>
        </div>
        <dl className="wrap phil-figures">
          {KRN_FIGURES.map((f) => <div key={f.value}><dd>{f.value}</dd><dt>{f.label}</dt></div>)}
        </dl>
      </section>

      <Divider kind="fan" from="ink" to="steel" />

      <EnquirySection from="Philanthropy"
        intro="Tell us how you would like to get involved with the Soothsayer Foundation. Fields marked * are required." />
    </div>
  );
}
