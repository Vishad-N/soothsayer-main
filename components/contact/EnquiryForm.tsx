"use client";

import { Announcement, Consent, Failure, Honeypot, Sent, SubmitButton, errorProps } from "@/components/forms/parts";
import { useFormspree } from "@/components/forms/useFormspree";
import { LEAD_MESSAGES } from "@/components/forms/LeadForm";

const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID;
const TOPICS = ["a bespoke AI solution", "the AuGENT platform", "an AI strategy and roadmap", "training for our team", "a case study", "something else"];

/* the order the fields appear in the letter, so the list of problems reads the same way */
const ORDER = ["name", "company", "email", "phone", "consent"];

/** The enquiry written as a letter, with its blanks for the visitor to fill in. */
export function EnquiryForm() {
  const { errors, status, reason, announcement, formProps } = useFormspree(FORM_ID, (data) => `Website enquiry: ${data.get("topic")}`, LEAD_MESSAGES);

  if (status === "sent") {
    return (
      <div id="enquiry" className="fx">
        <Sent title="Your enquiry has been sent">
          <p>Thank you. We will reply to the email address you gave.</p>
        </Sent>
      </div>
    );
  }

  /* each blank is a labelled field set inside the sentence */
  const blank = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <span>
      <label className="sr" htmlFor={`c-${name}`}>{label}</label>
      <input id={`c-${name}`} name={name} maxLength={200} {...props} {...errorProps(`c-${name}`, errors[name])} />
    </span>
  );
  const problems = ORDER.filter((name) => errors[name] && name !== "consent");

  return (
    <form id="enquiry" className="fx" aria-label="Enquiry" {...formProps}>
      <p className="letter">
        Hello, my name is {blank("name", "Your name (required)", { placeholder: "your name", autoComplete: "name", required: true })}{" "}
        and I work at {blank("company", "Company (required)", { placeholder: "company", autoComplete: "organization", required: true })}{" "}
        as {blank("title", "Job title (optional)", { placeholder: "title, optional", autoComplete: "organization-title" })}. I would like to talk about{" "}
        <span><label className="sr" htmlFor="c-topic">Topic</label><select id="c-topic" name="topic">{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></span>. Reply to{" "}
        {blank("email", "Email (required)", { type: "email", placeholder: "work email", autoComplete: "email", spellCheck: false, required: true })}{" "}
        or call {blank("phone", "Phone (required)", { type: "tel", placeholder: "phone", autoComplete: "tel", required: true })}.
      </p>
      {/* a blank inside a sentence has no room beside it, so its message is listed underneath */}
      {problems.length > 0 && (
        <ul className="fx-summary">
          {problems.map((name) => (
            <li key={name} className="fx-error" id={`c-${name}-error`}><b aria-hidden="true">!</b> <a href={`#c-${name}`}>{errors[name]}</a></li>
          ))}
        </ul>
      )}
      <label htmlFor="msg">Anything we should know first? <small>(optional)</small></label>
      <textarea id="msg" name="message" rows={3} maxLength={4000} placeholder="The decision you want to improve, and the data you have" />
      <Honeypot />
      <Announcement text={announcement} />
      <Consent id="c-consent" error={errors.consent} />
      <Failure status={status} reason={reason} />
      <div className="row">
        <SubmitButton status={status}>Send enquiry</SubmitButton>
        <p id="status" role="status">{status === "sending" ? "Sending your enquiry." : "Fields in the letter are required, except your title."}</p>
      </div>
    </form>
  );
}
