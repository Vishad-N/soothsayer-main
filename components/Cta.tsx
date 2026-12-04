import { CtaCity } from "./CtaCity";
import { Button } from "./ui/Button";

interface Action { label: string; href: string }

/** The closing call to action on most pages. `city` stands it on the city of data blocks; otherwise
    `backdrop` is the moving drawing behind it. */
export function Cta({
  title, body, backdrop, city = false, split = false,
  primary = { label: "Schedule a consultation", href: "/contact" },
  secondary = { label: "Read the case studies", href: "/case-studies" },
}: {
  title: React.ReactNode; body?: string; backdrop?: React.ReactNode; city?: boolean; primary?: Action;
  /** With `city`, for a long headline: pass it as two spans. They stand at either side, just above the
      city, with the button between them. */
  split?: boolean;
  /** Pass null to show the main button on its own. */
  secondary?: Action | null;
}) {
  return (
    <section className={city ? `s s-steel cta cta-night${split ? " cta-split" : ""}` : "s s-steel cta"}>
      {city ? <CtaCity /> : backdrop}
      <div className="wrap cta-in">
        <h2>{title}</h2>
        <div>
          {body && <p>{body}</p>}
          <div className="row">
            <Button href={primary.href} kind="sky">{primary.label}</Button>
            {secondary && <Button href={secondary.href} kind="line">{secondary.label}</Button>}
          </div>
        </div>
      </div>
    </section>
  );
}
