"use client";

import { useState, type FormEvent } from "react";
import { EMAIL, caseHref, casesIn, type CaseStudy, type IndustryKey } from "@/lib/data";
import { ASK_INDUSTRIES } from "@/lib/preview";
import { ArrowIcon } from "../ui/ArrowIcon";
import { SmartLink } from "../ui/SmartLink";

type Field = "decision" | "email" | "consent";
const MESSAGES: Record<Field, string> = {
  decision: "Describe the decision in a sentence or two.",
  email: "Enter a work email address, such as name@company.com.",
  consent: "Agree to the privacy policy and terms to continue.",
};
/* the order of the fields on screen, so focus goes to the first one with a problem */
const ORDER: Field[] = ["decision", "email", "consent"];

/** The closing question. There is no server yet: it opens the visitor's own email app. */
export function AskForm({ cases }: { cases: readonly CaseStudy[] }) {
  const [industry, setIndustry] = useState<IndustryKey | null>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [written, setWritten] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const el = (name: Field) => form.elements.namedItem(name) as HTMLInputElement;
    const decision = el("decision").value.trim(), email = el("email").value.trim();
    const next = {
      decision: !decision,
      email: !email || !el("email").checkValidity(),
      consent: !el("consent").checked,
    };
    setErrors(next);
    const first = ORDER.find((name) => next[name]);
    if (first) {
      setWritten(false);
      el(first).focus();
      return;
    }
    const sector = ASK_INDUSTRIES.find(([key]) => key === industry)?.[1];
    const body = `The decision I want to make better:\n${decision}\n\n${sector ? `Industry: ${sector}\n` : ""}Reply to: ${email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("A decision to make better")}&body=${encodeURIComponent(body)}`;
    setWritten(true);
  };

  const invalid = (name: Field) => ({
    "aria-invalid": errors[name] || undefined,
    "aria-describedby": errors[name] ? `ask-${name}-error` : undefined,
    onChange: () => { if (errors[name]) setErrors((all) => ({ ...all, [name]: false })); },
  });
  const error = (name: Field) => errors[name] && <p className="pv-error" id={`ask-${name}-error`} role="alert">{MESSAGES[name]}</p>;

  const related = industry ? casesIn(cases, industry).slice(0, 2) : [];

  return (
    <div className="pv-ask">
      <form noValidate onSubmit={submit}>
        <div className="pv-field">
          <label htmlFor="ask-decision">The decision</label>
          <textarea id="ask-decision" name="decision" rows={3} required {...invalid("decision")} />
          {error("decision")}
        </div>
        <fieldset className="pv-field">
          <legend>Industry <small>optional</small></legend>
          <div className="pv-chips">
            {ASK_INDUSTRIES.map(([key, label]) => (
              <label key={key}>
                <input type="radio" name="industry" value={key} checked={industry === key} onChange={() => setIndustry(key)} />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="pv-field">
          <label htmlFor="ask-email">Work email</label>
          <input id="ask-email" name="email" type="email" autoComplete="email" required {...invalid("email")} />
          {error("email")}
        </div>
        <div className="pv-field">
          <label className="pv-consent">
            <input name="consent" type="checkbox" required {...invalid("consent")} />
            <span>I have read and agree to the <SmartLink href="/privacy-policy">privacy policy</SmartLink> and <SmartLink href="/terms-conditions">terms and conditions</SmartLink>.</span>
          </label>
          {error("consent")}
        </div>
        <button className="btn btn-sky" type="submit"><span>Write the email</span></button>
        <p className="pv-status" role="status">
          {written ? `Email written. Send it from your email app, or write to ${EMAIL}.` : "Opens in your email app so you can check it before sending."}
        </p>
      </form>

      <aside aria-live="polite">
        <h3>Related work</h3>
        {related.length ? (
          <>
            <ul>
              {related.map((c) => (
                <li key={c.slug}><SmartLink href={caseHref(c.slug)}><span>{c.title}</span><ArrowIcon /></SmartLink></li>
              ))}
            </ul>
            <SmartLink className="pv-all" href="/case-studies">Browse the case study library</SmartLink>
          </>
        ) : (
          <p>Choose an industry to see case studies close to your question.</p>
        )}
      </aside>
    </div>
  );
}
