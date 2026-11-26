import { EMAIL, OFFICES, PHONE, TEL, live } from "@/lib/data";
import { FOOTER_COLUMNS } from "@/lib/routes";
import { LocalTime } from "../LocalTime";
import { SmartLink } from "../ui/SmartLink";
import { Logo } from "./Logo";
import { SearchButton } from "./SearchButton";
import { Wordmark } from "./Wordmark";

const CLOCKS = [0, 3, 4, 5].map((i) => OFFICES[i]);

const SOCIAL: [string, string][] = [
  ["LinkedIn", "https://linkedin.com/company/soothsayer-analytics"],
  ["X", "https://twitter.com/RealDataScience"],
  ["YouTube", "https://youtube.com/channel/UCnQ4cUNHXj93yftd2PTm74g"],
  ["Instagram", "https://instagram.com/soothsayeranalytics"],
  ["Facebook", "https://facebook.com/SoothsayerAnalytics"],
];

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
        <Wordmark />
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
