/** Section heading with its short introduction beside it. */
export function Head({ title, lede }: { title: string; lede?: string }) {
  return (
    <div className="head">
      <h2>{title}</h2>
      {lede && <p>{lede}</p>}
    </div>
  );
}
