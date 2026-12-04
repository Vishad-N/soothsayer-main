import { Button } from "@/components/ui/Button";
import type { CasePreview as Preview } from "@/lib/content/previews";

/** The first page of the PDF, carrying on from the Background, then a way to the form for the rest. */
export function CasePreview({ preview, canDownload }: { preview: Preview; canDownload: boolean }) {
  return (
    <>
      <div className="prose pc-preview">
        {preview.sections.map((s) => (
          <section key={s.heading || "more"}>
            {s.heading && <h2>{s.heading}</h2>}
            {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </section>
        ))}
      </div>
      {canDownload && (
        <div className="pc-more">
          <p className="pc-more-t">This is the first page of the case study.</p>
          <p>{preview.hidden.length ? `The complete study goes on with ${list(preview.hidden)}.` : "The complete study carries on past this point."}</p>
          <Button href="#download" kind="sky">Get the complete case study</Button>
        </div>
      )}
    </>
  );
}

const list = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);
