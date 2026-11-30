/* formatted in UTC so the server and every browser agree on the day */
const DAY = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function formatDate(value: string | undefined) {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? DAY.format(date) : undefined;
}

export const pageTitle = (doc: { title: string; seoTitle?: string }) => doc.seoTitle || `${doc.title} | Soothsayer Analytics`;
