import { getArticleList } from "./content";
import { NEWS } from "./data";

/** The announcements picked for the home and About pages, less any that have been unpublished. */
export async function getPublishedNews() {
  const published = new Set((await getArticleList("mediaArticle")).map((a) => a.slug));
  return NEWS.filter((n) => published.has(n.slug));
}
