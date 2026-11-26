"use client";

import { openSearch } from "./openSearch";

export function SearchButton() {
  return <button type="button" onClick={openSearch}>Search the site</button>;
}
