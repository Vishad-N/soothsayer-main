/** The company's figures, as the page states them. */
export function FigureBand({ figures }: { figures: { value: string; label: string }[] }) {
  return (
    <section className="s s-white figure-band" aria-label="Soothsayer in numbers">
      <dl className="wrap">
        {figures.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
      </dl>
    </section>
  );
}
