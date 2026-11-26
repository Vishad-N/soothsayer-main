/** `name` ties the items together so that opening one closes the others. */
export function Accordion({ items, name }: { items: [question: string, answer: string][]; name: string }) {
  return (
    <div className="acc">
      {items.map(([question, answer]) => (
        <details key={question} name={name}>
          <summary>{question}</summary>
          <div><p>{answer}</p></div>
        </details>
      ))}
    </div>
  );
}
