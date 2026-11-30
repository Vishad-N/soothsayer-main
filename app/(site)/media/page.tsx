import type { Metadata } from "next";
import { ArticleIndex, KINDS } from "@/components/content/Articles";

export const metadata: Metadata = { title: `${KINDS.mediaArticle.name} | Soothsayer Analytics`, description: KINDS.mediaArticle.description };

export default function MediaArticleListPage() {
  return <ArticleIndex type="mediaArticle" />;
}
