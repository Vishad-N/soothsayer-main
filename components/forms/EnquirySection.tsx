import type { ReactNode } from "react";
import { FormContacts } from "./FormContacts";
import { LeadForm } from "./LeadForm";
import "@/app/forms.css";

const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID;

/** The enquiry form for pages that offered the contact form on the old site. */
export function EnquirySection({ from, className, aside, intro }: { from: string; className?: string; aside?: ReactNode; intro?: string }) {
  return (
    <section className={className ? `s s-steel ${className}` : "s s-steel"} id="enquire" aria-labelledby="enquire-h">
      <div className="wrap fx-section">
        <div>
          <h2 id="enquire-h">Reach Out To Us</h2>
          <p>{intro ?? "Tell us what you want to predict, explain or improve. Fields marked * are required."}</p>
          {/* the predictive page brings its own words and address */}
          {aside || <FormContacts />}
        </div>
        <div className="fx-card">
          <LeadForm formId={FORM_ID} label="Enquiry" subject={`Website enquiry: ${from}`} hidden={{ topic: from }}
            submitLabel="Send enquiry" sentTitle="Your enquiry has been sent" done={<p>Thank you. We will reply to the email address you gave.</p>} />
        </div>
      </div>
    </section>
  );
}
