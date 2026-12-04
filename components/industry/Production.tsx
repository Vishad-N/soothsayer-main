import { OnScreen } from "@/components/OnScreen";
import { Head } from "@/components/ui/Head";
import type { ExtendedArt } from "@/lib/art/industry-health";
import type { ExtendedCopy } from "@/lib/industry-copy";

/** Why pilots stall and how we get past it: three cards, then what we start from. */
export function Production({ copy, art }: { copy: ExtendedCopy["production"]; art: ExtendedArt }) {
  return (
    <section className="s s-white pr" id="production">
      <div className="wrap">
        <Head title={copy.heading} lede={copy.intro} />
        <ol className="pr-cards">
          {copy.cards.map((card, i) => (
            <li key={card.title}>
              <div className="pr-art"><OnScreen className="iv" markup={art.production[i]} /></div>
              <span className="pr-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </li>
          ))}
        </ol>
        <div className="pr-band">
          <p><strong>{copy.bandStrong}</strong> {copy.band}</p>
          <OnScreen className="iv pr-blocks" markup={art.band} />
        </div>
      </div>
    </section>
  );
}
