"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { LeadForm } from "./LeadForm";
import "@/app/forms.css";
import "./consult.css";

const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID;

/* shown only once the enquiry has been accepted, which is when the prompt may stop asking */
function Thanks({ onShown }: { onShown: () => void }) {
  useEffect(() => { onShown(); }, [onShown]);
  return <p>Thank you. We will reply to the email address you gave.</p>;
}

/** The consultation form in a modal window. The browser keeps focus inside it and closes it on Escape. */
export default function ConsultDialog({ open, onClose, onSent }: { open: boolean; onClose: () => void; onSent: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  /* a drag that starts inside a field and ends outside must not close the window */
  const pressedOutside = useRef(false);

  useEffect(() => {
    const el = dialog.current!;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const press = (e: PointerEvent) => { pressedOutside.current = e.target === dialog.current; };

  return (
    <dialog ref={dialog} className="consult" aria-labelledby="consult-title" onClose={onClose} onPointerDown={press}
      onClick={(e) => { if (pressedOutside.current && e.target === dialog.current) dialog.current.close(); }}>
      <div className="consult-box">
        <div className="consult-head">
          <h2 id="consult-title">Schedule a consultation</h2>
          {/* the first thing focused, so a phone does not open its keyboard unasked */}
          <button type="button" className="consult-close" aria-label="Close" autoFocus onClick={() => dialog.current!.close()}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg>
          </button>
        </div>
        <div className="consult-body">
          <LeadForm formId={FORM_ID} label="Schedule a consultation" subject="Website enquiry: consultation pop-up"
            hidden={{ topic: "Consultation pop-up" }} submitLabel="Submit"
            sentTitle="Your enquiry has been sent" done={<Thanks onShown={onSent} />} />
        </div>
      </div>
    </dialog>
  );
}
