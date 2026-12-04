"use client";

import { useId, type ReactNode } from "react";
import { Announcement, Consent, Failure, Field, Honeypot, Sent, SubmitButton } from "./parts";
import { useFormspree, type Messages } from "./useFormspree";

export const LEAD_MESSAGES: Messages = {
  name: "Enter your name.",
  email: "Enter an email address like name@company.com.",
  phone: "Enter a phone number with at least 7 digits.",
  company: "Enter the name of your company.",
  consent: "Agree to the Privacy Policy and Terms & Conditions to continue.",
};

/**
 * Name, contact details and a message. Used for enquiries and for case study downloads.
 * `hidden` travels with the message; `done` is shown only after it has been accepted.
 */
export function LeadForm({ formId, subject, hidden = {}, submitLabel, sentTitle, done, label }: {
  formId: string | undefined;
  subject: string;
  hidden?: Record<string, string>;
  submitLabel: string;
  sentTitle: string;
  done: ReactNode;
  /** Names the form for screen readers. */
  label: string;
}) {
  const id = useId();
  const { errors, status, reason, announcement, formProps } = useFormspree(formId, () => subject, LEAD_MESSAGES);

  if (status === "sent") return <div className="fx"><Sent title={sentTitle}>{done}</Sent></div>;

  const field = (name: string) => ({ id: `${id}${name}`, name, error: errors[name] });
  return (
    <form className="fx fx-grid" aria-label={label} {...formProps}>
      <Field {...field("name")} span="third" label="Name" autoComplete="name" required />
      <Field {...field("email")} span="third" label="Email" type="email" autoComplete="email" spellCheck={false} required />
      <Field {...field("phone")} span="third" label="Phone" type="tel" autoComplete="tel" required />
      <Field {...field("company")} label="Company" autoComplete="organization" required />
      <Field {...field("title")} label="Job title" autoComplete="organization-title" />
      <Field {...field("message")} label="Message" multiline maxLength={4000} wide />
      {Object.entries(hidden).map(([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}
      <input type="hidden" name="_subject" value={subject} />
      <Honeypot />
      <Announcement text={announcement} />
      <Consent id={`${id}consent`} error={errors.consent} />
      <Failure status={status} reason={reason} />
      <div className="fx-wide fx-send"><SubmitButton status={status}>{submitLabel}</SubmitButton></div>
    </form>
  );
}
