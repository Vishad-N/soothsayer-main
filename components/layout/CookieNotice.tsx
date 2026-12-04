"use client";

import { useEffect, useState } from "react";
import { SmartLink } from "../ui/SmartLink";
import "./cookie.css";

const KEY = "cookie-notice-ok";

/** The live site's cookie notice, in its words. It tells visitors about cookies and links to the privacy
    policy; it does not switch anything off. It stays away once "Okay" has been pressed. */
export function CookieNotice() {
  /* only the browser knows whether it has been dismissed, so it appears after the page has loaded */
  const [show, setShow] = useState(false);

  useEffect(() => {
    try { setShow(!localStorage.getItem(KEY)); } catch { setShow(true); }
  }, []);

  if (!show) return null;

  const accept = () => {
    try { localStorage.setItem(KEY, "1"); } catch { /* it will show again on the next visit */ }
    setShow(false);
  };

  return (
    <aside className="cookie" aria-label="Cookie notice">
      <p>This site uses cookies to improve your site experience, Click here to read our <SmartLink href="/privacy-policy">privacy policy</SmartLink>.</p>
      <button type="button" onClick={accept}>Okay</button>
    </aside>
  );
}
