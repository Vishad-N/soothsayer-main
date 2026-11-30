"use client";

import { useEffect, useRef, useState, type FocusEvent, type FormEvent, type ChangeEvent } from "react";

export type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
export type Status = "idle" | "sending" | "sent" | "failed";
/** What to say about each field that needs it, by field name. */
export type Messages = Record<string, string>;

/* the browser checks the format; these check what it lets through */
function problem(el: Control, message: string): string | undefined {
  if (el instanceof HTMLInputElement && el.type === "checkbox") return el.required && !el.checked ? message : undefined;
  const value = el.type === "file" ? el.value : el.value.trim();
  if (el.required && !value) return message;
  if (!value) return undefined;
  if (el.type === "tel" && value.replace(/\D/g, "").length < 7) return message;
  if (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return message;
  if (el.type === "url" && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(value)) return message;
  return el.validity.valid ? undefined : message;
}

/**
 * Sends a form to Formspree without leaving the page. A field is checked when the visitor leaves it
 * having typed in it, its error goes as soon as it is put right, and a failed send keeps every value.
 */
export function useFormspree(formId: string | undefined, subject: (data: FormData) => string, messages: Messages) {
  const form = useRef<HTMLFormElement>(null);
  const edited = useRef(new Set<string>());
  const sending = useRef(false);
  const [errors, setErrors] = useState<Messages>({});
  const [status, setStatus] = useState<Status>("idle");
  const [reason, setReason] = useState("");
  /* one polite message for screen readers when leaving a field turns up a problem */
  const [announcement, setAnnouncement] = useState("");
  const announcing = useRef<number>(undefined);

  /* set here, so that without JavaScript the browser still checks the fields before an ordinary post */
  useEffect(() => { if (form.current) form.current.noValidate = true; }, []);
  useEffect(() => () => clearTimeout(announcing.current), []);

  const controls = () => Array.from(form.current?.elements ?? []).filter((el): el is Control => Boolean((el as Control).name && messages[(el as Control).name]));

  const check = (el: Control) => {
    const found = problem(el, messages[el.name]);
    setErrors((all) => {
      if (found === all[el.name]) return all;
      const next = { ...all };
      if (found) next[el.name] = found;
      else delete next[el.name];
      return next;
    });
    clearTimeout(announcing.current);
    setAnnouncement("");
    return found;
  };

  const onBlur = (e: FocusEvent<HTMLFormElement>) => {
    const el = e.target as unknown as Control;
    if (!messages[el.name] || !edited.current.has(el.name)) return;
    const found = check(el);
    /* a short wait, so it does not talk over the name of the field that has just taken focus */
    if (found) announcing.current = window.setTimeout(() => setAnnouncement(found), 500);
  };

  const onChange = (e: ChangeEvent<HTMLFormElement> | FormEvent<HTMLFormElement>) => {
    const el = e.target as unknown as Control;
    if (!messages[el.name]) return;
    edited.current.add(el.name);
    /* while typing, only ever take an error away */
    if (errors[el.name] && !problem(el, messages[el.name])) check(el);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending.current) return;
    const element = e.currentTarget;
    const found: Messages = {};
    let first: Control | undefined;
    for (const el of controls()) {
      const message = problem(el, messages[el.name]);
      if (message) {
        found[el.name] = message;
        first ??= el;
      }
    }
    setErrors(found);
    if (first) {
      setStatus("idle");
      first.focus();
      return;
    }

    const data = new FormData(element);
    data.set("_subject", subject(data));
    data.set("page", window.location.href);
    if (!formId) {
      setReason("This form is not connected yet.");
      setStatus("failed");
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST", body: data, headers: { Accept: "application/json" }, signal: AbortSignal.timeout(30_000),
      });
      if (res.ok) {
        setStatus("sent");
      } else {
        /* this also covers the monthly limit of the plan being used up */
        setReason("The form service did not accept your message.");
        setStatus("failed");
      }
    } catch {
      setReason("The form service could not be reached.");
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  };

  return {
    errors, status, reason, announcement,
    formProps: {
      ref: form, method: "post" as const, action: formId ? `https://formspree.io/f/${formId}` : undefined, onSubmit, onBlur, onChange,
    },
  };
}
