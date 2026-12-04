"use client";

import { useId, useState } from "react";
import { Announcement, Consent, Failure, Field, Honeypot, Sent, SubmitButton } from "./parts";
import { useFormspree, type Messages } from "./useFormspree";

const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_CAREERS_ID;
/* file uploads need a paid Formspree plan */
const UPLOADS = process.env.NEXT_PUBLIC_FORMSPREE_UPLOADS === "true";

const MESSAGES: Messages = {
  firstName: "Enter your first name.",
  lastName: "Enter your last name.",
  email: "Enter an email address like name@example.com.",
  phone: "Enter a phone number with at least 7 digits.",
  city: "Enter your city.",
  state: "Enter your state or region.",
  country: "Enter your country.",
  resumeLink: "Enter a full link to your resume, starting with https://.",
  additionalDocumentLink: "Enter a full link starting with https://, or leave this empty.",
  linkedin: "Enter the full address of your LinkedIn profile, starting with https://.",
  recentJobTitle: "Enter your most recent job title.",
  source: "Tell us how you heard about this job.",
  consent: "Agree to the Privacy Policy and Terms & Conditions to continue.",
};

export function ApplicationForm({ jobTitle }: { jobTitle: string }) {
  const id = useId();
  const [hasFile, setHasFile] = useState(false);
  const subject = `Job application: ${jobTitle}`;
  const { errors, status, reason, announcement, formProps } = useFormspree(FORM_ID, () => subject, MESSAGES);

  if (status === "sent") {
    return (
      <div className="fx">
        <Sent title="Your application has been sent">
          <p>Thank you for applying for {jobTitle}. If your experience matches the role, we will contact you.</p>
        </Sent>
      </div>
    );
  }

  const field = (name: string) => ({ id: `${id}${name}`, name, error: errors[name] });
  return (
    <form className="fx fx-grid" aria-label={`Apply for ${jobTitle}`} encType={UPLOADS ? "multipart/form-data" : undefined} {...formProps}>
      <p className="fx-wide fx-note">
        Fields marked * are required.{" "}
        {UPLOADS
          ? "Attach your resume, or give a link to it."
          : "This form cannot take file uploads. Put your resume in a cloud drive, set the link so anyone who has it can view it, and paste the link below."}
      </p>
      <Field {...field("firstName")} span="third" label="First name" autoComplete="given-name" required />
      <Field {...field("lastName")} span="third" label="Last name" autoComplete="family-name" required />
      <Field {...field("email")} span="third" label="Email" type="email" autoComplete="email" spellCheck={false} required />
      <Field {...field("phone")} span="third" label="Phone" type="tel" autoComplete="tel" required />
      <Field {...field("city")} span="third" label="City" autoComplete="address-level2" required />
      <Field {...field("state")} span="third" label="State or region" autoComplete="address-level1" required />
      <Field {...field("country")} span="third" label="Country" autoComplete="country-name" required />
      {UPLOADS && (
        <>
          <div className="fx-field fx-wide">
            <label htmlFor={`${id}resumeFile`}>Resume file <small>(optional if you give a link)</small></label>
            <input id={`${id}resumeFile`} type="file" name="resumeFile" accept=".pdf,.doc,.docx" onChange={(e) => setHasFile(Boolean(e.target.files?.length))} />
          </div>
          <div className="fx-field fx-wide">
            <label htmlFor={`${id}additionalFile`}>Additional document file <small>(optional)</small></label>
            <input id={`${id}additionalFile`} type="file" name="additionalFile" accept=".pdf,.doc,.docx" />
          </div>
        </>
      )}
      <Field {...field("resumeLink")} label="Resume link" type="url" inputMode="url" spellCheck={false} span="two-thirds" required={!hasFile} maxLength={1000} />
      <Field {...field("additionalDocumentLink")} label="Additional document link" type="url" inputMode="url" spellCheck={false} maxLength={1000} />
      <Field {...field("linkedin")} label="LinkedIn profile link" type="url" inputMode="url" autoComplete="url" spellCheck={false} required maxLength={1000} />
      <Field {...field("recentJobTitle")} label="Most recent job title" autoComplete="organization-title" required />
      <Field {...field("source")} label="How did you hear about this job?" required />
      <input type="hidden" name="jobTitle" value={jobTitle} />
      <input type="hidden" name="_subject" value={subject} />
      <Honeypot />
      <Announcement text={announcement} />
      <Consent id={`${id}consent`} error={errors.consent} />
      <Failure status={status} reason={reason} />
      <div className="fx-wide fx-send"><SubmitButton status={status}>Send application</SubmitButton></div>
    </form>
  );
}
