import { OnScreen } from "@/components/OnScreen";
import { PREDICTIVE_EXAMPLES } from "@/lib/art/predictive";

/** The page's second paragraph, word for word, with one drawing for each example it gives. */
export function Examples({ paragraph }: { paragraph: string }) {
  return (
    <section className="s s-white">
      <div className="wrap">
        <p className="pa-statement">{paragraph}</p>
        <ul className="pa-examples">
          {PREDICTIVE_EXAMPLES.map((e) => (
            <li key={e.title}>
              <div className="pa-stage s-deep" role="img" aria-label={e.label}><OnScreen className="pa-art" markup={e.art} /></div>
              <h2>{e.title}</h2>
              <ul className="pa-keys">
                {e.keys.map(([mark, text]) => <li key={text}><i className={mark} aria-hidden="true" />{text}</li>)}
              </ul>
            </li>
          ))}
        </ul>
        <p className="pa-note">The drawings are illustrative and show no client data.</p>
      </div>
    </section>
  );
}
