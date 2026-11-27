import { Fragment } from "react";
import { EMAIL, OFFICES, PHONE, TEL, live } from "@/lib/data";
import { FOOTER_COLUMNS } from "@/lib/routes";
import { SmartLink } from "../ui/SmartLink";
import { Logo } from "./Logo";
import { OfficeDay } from "./OfficeDay";
import { SearchButton } from "./SearchButton";
import { Wordmark } from "./Wordmark";

/* only what the clocks and the map need, so the addresses are not sent to the browser twice */
const CLOCKS = [0, 3, 4, 5].map((i) => { const { name, lat, lon, timeZone } = OFFICES[i]; return { name, lat, lon, timeZone }; });

/* the three promises, each with a symbol of its analysis: a fitted line, a forecast, a best plan */
const PROMISES: [text: string, shape: string][] = [
  ["Explain the unknown.", "M3 3v18h18M6 17L19 6M8 13.500h.01M10 17h.01M12 10h.01M15 13h.01M16 5.500h.01M19 10.500h.01"],
  ["Predict the future.", "M3 3v18h18M5 16l3-4 3 2 3-5M14 9l7-5M14 9l7 5M14 9h2.500M18.500 9h2.500"],
  ["Optimize your business.", "M3 3v18h18M6 19C7 11 12 7 21 6M11 17h.01M15 14h.01M18 18h.01M10 6.200l.9 1.900 2.100.3-1.500 1.500.4 2.100-1.900-1-1.900 1 .4-2.100L7 8.400l2.100-.3z"],
];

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
          <h2>
            {PROMISES.map(([text, shape]) => (
              <Fragment key={text}>
                <span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={shape} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {text}
                </span>{" "}
              </Fragment>
            ))}
          </h2>
          <p className="foot-contact">
            <a href={`tel:${TEL}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
              {PHONE}
            </a>
            <a href={`mailto:${EMAIL}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3.500 6.500L12 13l8.500-6.500" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
              {EMAIL}
            </a>
          </p>
        </div>
        <OfficeDay offices={CLOCKS} />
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
