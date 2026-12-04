import { EMAIL, PHONE, TEL } from "@/lib/data";

/** The other two ways to get in touch, as published in the footer. It stands under the words beside a
    form, for anyone who would rather write or ring. */
export function FormContacts() {
  return (
    <ul className="fx-ways">
      <li>
        <a href={`mailto:${EMAIL}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 7 9-7" /></svg>
          <span>{EMAIL}</span>
        </a>
      </li>
      <li>
        <a href={`tel:${TEL}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h4l2 5-2.500 1.500a11 11 0 0 0 5 5L16 12l5 2v4a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z" /></svg>
          <span>{PHONE}</span>
        </a>
      </li>
    </ul>
  );
}
