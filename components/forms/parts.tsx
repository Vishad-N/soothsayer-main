"use client";

import { useEffect, useRef, type InputHTMLAttributes, type ReactNode } from "react";
import { SmartLink } from "@/components/ui/SmartLink";
import { EMAIL } from "@/lib/data";
import type { Status } from "./useFormspree";

/** The words under a field that needs attention. The field points to it only while it is there. */
export function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? <p className="fx-error" id={id}><b aria-hidden="true">!</b> {message}</p> : null;
}

export const errorProps = (id: string, message?: string, hint?: string) => ({
  "aria-invalid": Boolean(message),
  "aria-describedby": [hint, message ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined,
});

type Props = InputHTMLAttributes<HTMLInputElement> & {
  /** Unique on the page. */
  id: string;
  name: string;
  label: string;
  error?: string;
  hint?: string;
  /** Takes the full width of the form. */
  wide?: boolean;
  /** Its share of a row where the form is wide (app/forms.css). Half if not said. */
  span?: "third" | "two-thirds";
  multiline?: boolean;
};

export function Field({ id, label, error, hint, wide, span, multiline, required, ...rest }: Props) {
  const shared = { id, required, ...errorProps(id, error, hint ? `${id}-hint` : undefined) };
  return (
    <div className={wide ? "fx-field fx-wide" : span ? `fx-field fx-${span}` : "fx-field"}>
      <label htmlFor={id}>{label}{required ? <span aria-hidden="true"> *</span> : <small> (optional)</small>}</label>
      {hint && <p className="fx-hint" id={`${id}-hint`}>{hint}</p>}
      {multiline
        ? <textarea rows={4} name={rest.name} maxLength={rest.maxLength} {...shared} />
        : <input maxLength={200} {...rest} {...shared} />}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function Consent({ id, error }: { id: string; error?: string }) {
  return (
    <div className="fx-field fx-wide fx-agree">
      <label className="fx-consent" htmlFor={id}>
        <input id={id} type="checkbox" name="consent" value="agreed" required {...errorProps(id, error)} />
        {/* the policies open in a new tab, so nothing typed here is lost */}
        <span>I have read and agree to the <SmartLink href="/privacy-policy" newTab>Privacy Policy</SmartLink> and <SmartLink href="/terms-conditions" newTab>Terms &amp; Conditions</SmartLink>.</span>
      </label>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

/** A field people cannot see. Programs that fill in every field give themselves away; Formspree drops them. */
export function Honeypot() {
  return <input type="text" name="_gotcha" className="fx-pot" tabIndex={-1} autoComplete="off" aria-hidden="true" />;
}

export function Failure({ status, reason }: { status: Status; reason: string }) {
  return (
    <div role="alert" className="fx-wide">
      {status === "failed" && (
        <p className="fx-failed">
          {reason} What you typed is still here. You can try again, or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      )}
    </div>
  );
}

export function Announcement({ text }: { text: string }) {
  return <span className="sr" aria-live="polite">{text}</span>;
}

export function SubmitButton({ status, children }: { status: Status; children: ReactNode }) {
  const busy = status === "sending";
  return (
    <button className="btn btn-sky" type="submit" disabled={busy}>
      <span>{busy ? "Sending…" : children}</span>
    </button>
  );
}

/** Replaces the form once it has been sent, and takes the focus so it is read out. */
export function Sent({ title, children }: { title: string; children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, []);
  return (
    <div className="fx-sent" role="status">
      <h3 ref={heading} tabIndex={-1}>{title}</h3>
      {children}
    </div>
  );
}
