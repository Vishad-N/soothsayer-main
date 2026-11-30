import type { Metadata } from "next";
import { ArticleIndex, KINDS } from "@/components/content/Articles";

export const metadata: Metadata = { title: `${KINDS.blogPost.name} | Soothsayer Analytics`, description: KINDS.blogPost.description };

export default function BlogPostListPage() {
  return <ArticleIndex type="blogPost" />;
}
