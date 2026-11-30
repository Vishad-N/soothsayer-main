import type { Metadata } from "next";
import { Backdrop } from "@/components/Backdrop";
import { Divider } from "@/components/Divider";
import { LocalTime } from "@/components/LocalTime";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { OfficeClock } from "@/components/contact/OfficeClock";
import { Accordion } from "@/components/ui/Accordion";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Head } from "@/components/ui/Head";
import { SmartLink } from "@/components/ui/SmartLink";
import { EMAIL, OFFICES, PHONE, TEL } from "@/lib/data";
import { OFFICE_PINS } from "@/lib/vx/pins";
import "@/app/forms.css";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact us | Soothsayer Analytics",
  description: "Talk to Soothsayer Analytics about AI consulting, AuGENT, training or careers.",
};

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 914;

const PARTNERS = [
  { name: "Axis", phone: "+966 13 890 3019", email: "info@axis-inspection.com" },
  { name: "Mazrui", phone: "+971 2 513 9000", email: "info@mazruiinternational.ae" },
];

const ROUTES = [
  ["Looking for a job", "See open roles and apply.", "/careers"],
  ["Media and announcements", "Read the newsroom.", "/media"],
  ["Referring a candidate", "Use the referral program.", "/employee-referral-program"],
  ["Want proof first", "Browse the case studies.", "/case-studies"],
];

export default function ContactPage() {
  return (
    <div className="p-contact">
      <section className="hero h-con s-steel">
        <Backdrop kind="foresight" seed={seed(0)} className="vx-hero" />
        <div className="wrap">
          <h1>Tell us what you want to predict, explain or improve</h1>
          <EnquiryForm />
        </div>
      </section>

      <Divider kind="fan" from="steel" to="white" />

      <section className="s s-white grid-bg">
        <Backdrop kind="grid" seed={seed(1)} />
        <div className="wrap direct">
          <a href={`tel:${TEL}`}><span>Call us</span><strong>{PHONE}</strong><em>844-447-6684</em></a>
          <a href={`mailto:${EMAIL}`}><span>Email us</span><strong className="sm">{EMAIL}</strong><em>General enquiries</em></a>
          <a href="mailto:info_ME@SoothsayerAnalytics.com"><span>Middle East</span><strong className="sm">info_ME@<wbr />SoothsayerAnalytics.com</strong><em>Regional enquiries</em></a>
        </div>
      </section>

      <Divider kind="contour" from="white" to="ink" />

      <section className="s s-ink">
        <Backdrop kind="mesh" seed={seed(2)} variant="left" className="vx-left" />
        <div className="wrap">
          <Head title="Find the office nearest you" lede="Hands on each clock show the local time now." />
          <figure className="omap" role="img" aria-label="World map marking Toronto and Windsor, Detroit (headquarters), Columbus, the UAE, Bahrain, Saudi Arabia and Bahrain, and Hyderabad">
            <Backdrop kind="world" seed={seed(3)} variant="offices" className="vx-offices" pins={OFFICE_PINS} />
          </figure>
          <ul className="offs">
            {OFFICES.map((o) => (
              <li key={o.name}>
                <OfficeClock timeZone={o.timeZone} />
                <div>
                  <h3>{o.name}</h3>
                  <span>{o.region}</span>
                  <address>{o.address}</address>
                  <p>
                    <LocalTime timeZone={o.timeZone} /> local time.{" "}
                    <SmartLink href={`https://www.google.com/maps/search/?api=1&query=${o.lat},${o.lon}`}>Open the area in Maps</SmartLink>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Divider kind="network" from="ink" to="mist" />

      <section className="s s-mist">
        <Backdrop kind="mesh" seed={seed(4)} variant="right" className="vx-right" />
        <div className="wrap">
          <Head title="Partners in the Middle East" />
          <div className="partners">
            {PARTNERS.map((p) => (
              <div key={p.name}>
                <h3>{p.name}</h3>
                <p><a href={`tel:${p.phone.replace(/ /g, "")}`}>{p.phone}</a><br /><a href={`mailto:${p.email}`}>{p.email}</a></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider kind="steps" from="mist" to="white" />

      <section className="s s-white">
        <div className="wrap two-q">
          <h2>Here for something else?</h2>
          <ul className="rows">
            {ROUTES.map(([title, text, href]) => (
              <li key={title}><SmartLink href={href}><span><b>{title}</b> {text}</span><ArrowIcon /></SmartLink></li>
            ))}
          </ul>
        </div>
      </section>

      <Divider kind="bell" from="white" to="mist" />

      <section className="s s-mist dots-bg">
        <div className="wrap two-q">
          <h2>What happens next</h2>
          <Accordion name="cq" items={[
            ["What should I include?", "The decision or process you want to improve, the data you already have and any deadline."],
            ["Do I need clean data before we talk?", "No. Assessing data readiness is part of strategy and data engineering work."],
            ["Can we start small?", "Yes. A single use case is a common starting point."],
          ]} />
        </div>
      </section>

      <Divider kind="signal" from="mist" to="deep" />
    </div>
  );
}
