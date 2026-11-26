import { EMAIL, OFFICES, PHONE, TEL, live } from "@/lib/data";
import { FOOTER_COLUMNS } from "@/lib/routes";
import { LocalTime } from "../LocalTime";
import { SmartLink } from "../ui/SmartLink";
import { Logo } from "./Logo";
import { SearchButton } from "./SearchButton";

const CLOCKS = [0, 3, 4, 5].map((i) => OFFICES[i]);

const SOCIAL: [string, string][] = [
  ["LinkedIn", "https://linkedin.com/company/soothsayer-analytics"],
  ["X", "https://twitter.com/RealDataScience"],
  ["YouTube", "https://youtube.com/channel/UCnQ4cUNHXj93yftd2PTm74g"],
  ["Instagram", "https://instagram.com/soothsayeranalytics"],
  ["Facebook", "https://facebook.com/SoothsayerAnalytics"],
];

/* the forecast fan and the observed line behind the large wordmark */
const FAN = ([[150, 0.1], [100, 0.16], [52, 0.26]] as const).map(([spread, opacity]) => ({
  opacity,
  d: `M620 190 C 900 180, 1150 ${190 - spread * 0.8}, 1440 ${190 - spread} L1440 ${190 + spread * 0.55} C1150 ${190 + spread * 0.45}, 900 205, 620 190Z`,
}));
const HISTORY = "M0 232 " + Array.from({ length: 62 }, (_, i) => {
  const x = 10 + i * 10;
  return `L${x} ${(232 - x * 0.068 + 12 * Math.sin(x / 29) + 6 * Math.sin(x / 11)).toFixed(1)}`;
}).join(" ");

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-top">
        <div className="foot-lead">
          <Logo light />
          <h2>Explain the unknown. Predict the future. Optimize your business.</h2>
          <p><a href={`tel:${TEL}`}>{PHONE}</a><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
        <ul className="clocks" aria-label="Local time at our offices">
          {CLOCKS.map((o) => <li key={o.name}><span>{o.name}</span><LocalTime timeZone={o.timeZone} /></li>)}
        </ul>
      </div>
      <div className="wrap foot-cols">
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <h3>{col.title}</h3>
            <ul>{col.links.map((l) => <li key={l.href}><SmartLink href={l.href}>{l.label}</SmartLink></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="foot-mark" aria-hidden="true">
        <svg className="foot-fan" viewBox="0 0 1440 280" preserveAspectRatio="none">
          {FAN.map((f) => <path key={f.opacity} d={f.d} fill="#AADEEF" opacity={f.opacity} />)}
          <path d={HISTORY} fill="none" stroke="#00B4D8" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path d="M620 190 C 900 180, 1150 120, 1440 96" fill="none" stroke="#00B4D8" strokeWidth="2" strokeDasharray="6 8" vectorEffect="non-scaling-stroke" />
        </svg>
        <svg className="foot-word" viewBox="0 0 1200 210">
          <text x="600" y="168" textAnchor="middle" textLength="1180" lengthAdjust="spacingAndGlyphs">Soothsayer</text>
        </svg>
      </div>
      <div className="wrap foot-base">
        <span>© 2026 Soothsayer Analytics</span>
        <nav aria-label="Legal">
          <SmartLink href={live("/privacy-policy")}>Privacy policy</SmartLink>
          <SmartLink href={live("/terms-conditions")}>Terms and conditions</SmartLink>
          <SearchButton />
        </nav>
        <nav aria-label="Social">
          {SOCIAL.map(([name, href]) => <SmartLink key={name} href={href}>{name}</SmartLink>)}
        </nav>
      </div>
    </footer>
  );
}
