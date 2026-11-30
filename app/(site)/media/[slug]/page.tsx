import type { Metadata } from "next";
import { ArticleView, articleMetadata } from "@/components/content/Articles";
import { getArticleList } from "@/lib/content";

interface Props { params: Promise<{ slug: string }> }

/* published articles are built ahead of time; new ones are built when first visited */
export const generateStaticParams = async () => (await getArticleList("mediaArticle")).map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return articleMetadata("mediaArticle", (await params).slug);
}

export default async function MediaArticlePage({ params }: Props) {
  return <ArticleView type="mediaArticle" slug={(await params).slug} />;
}
