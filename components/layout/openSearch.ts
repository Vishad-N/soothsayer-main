/** Anything can open the site search by calling this; SearchDialog listens for it. */
export const SEARCH_EVENT = "site-search:open";
export const openSearch = () => window.dispatchEvent(new CustomEvent(SEARCH_EVENT));
