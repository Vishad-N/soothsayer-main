"use client";

import { useRef, useState, type FormEvent } from "react";
import { SmartLink } from "@/components/ui/SmartLink";
import { EMAIL, live } from "@/lib/data";

const TOPICS = ["a bespoke AI solution", "the AuGENT platform", "an AI strategy and roadmap", "training for our team", "a case study", "something else"];

/** The enquiry written as a letter. There is no server: it opens the visitor's own email app. */
export function EnquiryForm() {
  const name = useRef<HTMLInputElement>(null);
  const org = useRef<HTMLInputElement>(null);
  const topic = useRef<HTMLSelectElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const msg = useRef<HTMLTextAreaElement>(null);
  const ok = useRef<HTMLInputElement>(null);
  const [invalid, setInvalid] = useState<{ name?: boolean; email?: boolean }>({});
  const [status, setStatus] = useState({ text: "Opens in your email app so you can check it before sending.", error: false });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const who = name.current!.value.trim(), reply = email.current!.value.trim();
    const badName = !who;
    const badEmail = !reply || !email.current!.checkValidity();
    setInvalid({ name: badName, email: badEmail });

    const problems: string[] = [];
    if (badName) problems.push("add your name");
    if (badEmail) problems.push("add a valid work email");
    if (!ok.current!.checked) problems.push("agree to the privacy policy and terms");
    if (problems.length) {
      setStatus({ text: `To continue, ${problems.join(", ")}.`, error: true });
      return;
    }

    const company = org.current!.value.trim(), subject = topic.current!.value, note = msg.current!.value.trim();
    const body = `Hello, my name is ${who}${company ? ` and I work at ${company}` : ""}. I would like to talk about ${subject}.\nReply to ${reply}.\n\n${note}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Enquiry: ${subject}`)}&body=${encodeURIComponent(body)}`;
    setStatus({ text: `Email written. Send it from your email app, or write to ${EMAIL}.`, error: false });
  };

  return (
    <form id="enquiry" noValidate onSubmit={submit}>
      <p className="letter">
        Hello, my name is <span><label className="sr" htmlFor="name">Your name</label><input ref={name} id="name" name="name" placeholder="your name" autoComplete="name" required aria-invalid={invalid.name} /></span>{" "}
        and I work at <span><label className="sr" htmlFor="org">Company</label><input ref={org} id="org" name="org" placeholder="company" autoComplete="organization" /></span>. I would like to talk about{" "}
        <span><label className="sr" htmlFor="topic">Topic</label><select ref={topic} id="topic" name="topic">{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></span>. Reply to{" "}
        <span><label className="sr" htmlFor="email">Work email</label><input ref={email} id="email" name="email" type="email" placeholder="work email" autoComplete="email" required aria-invalid={invalid.email} /></span>.
      </p>
      <label htmlFor="msg">Anything we should know first?</label>
      <textarea ref={msg} id="msg" name="msg" rows={3} placeholder="The decision you want to improve, and the data you have" />
      <label className="consent">
        <input ref={ok} type="checkbox" id="ok" required />
        <span>I have read and agree to the <SmartLink href={live("/privacy-policy")}>privacy policy</SmartLink> and <SmartLink href={live("/terms-conditions")}>terms and conditions</SmartLink>.</span>
      </label>
      <div className="row">
        <button className="btn btn-sky" type="submit"><span>Write the email</span></button>
        <p id="status" role="status" className={status.error ? "err" : undefined}>{status.text}</p>
      </div>
    </form>
  );
}
