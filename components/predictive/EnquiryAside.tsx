import { EMAIL } from "@/lib/data";

/* The three verbs of the form's introduction, each as a prompt. New wording; needs client approval. */
const ASKS = [
  ["Predict", "What you need to know ahead of time."],
  ["Explain", "What keeps happening, and you want to know why."],
  ["Improve", "The decision or result you want to change."],
];

export function EnquiryAside() {
  return (
    <>
      <dl className="pa-asks">
        {ASKS.map(([verb, ask]) => <div key={verb}><dt>{verb}</dt><dd>{ask}</dd></div>)}
      </dl>
      <p className="pa-mail">Prefer email? <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
    </>
  );
}
