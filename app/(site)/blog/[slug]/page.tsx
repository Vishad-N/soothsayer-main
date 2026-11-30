import type { Metadata } from "next";
import { ArticleView, articleMetadata } from "@/components/content/Articles";
import { getArticleList } from "@/lib/content";

interface Props { params: Promise<{ slug: string }> }

/* published articles are built ahead of time; new ones are built when first visited */
export const generateStaticParams = async () => (await getArticleList("blogPost")).map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return articleMetadata("blogPost", (await params).slug);
}

export default async function BlogPostPage({ params }: Props) {
  return <ArticleView type="blogPost" slug={(await params).slug} />;
}
