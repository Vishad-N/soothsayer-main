/* The blog and the newsroom share these two views. */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { getArticle, getArticleList, type ArticleType } from "@/lib/content";
import { formatDate, pageTitle } from "@/lib/content/format";
import { PageHero } from "./PageHero";
import { Picture, imageSrc } from "./Picture";
import { RichText } from "./RichText";
import "@/app/content.css";

export const KINDS = {
  blogPost: { base: "/blog", name: "Blog", seed: 2600, intro: "Notes on data science and AI from our team.", description: "Articles on data science, machine learning and AI from Soothsayer Analytics." },
  mediaArticle: { base: "/media", name: "Media", seed: 2711, intro: "Announcements, partnerships and events.", description: "News, partnerships and announcements from Soothsayer Analytics." },
} as const;

export async function ArticleIndex({ type }: { type: ArticleType }) {
  const kind = KINDS[type];
  const list = await getArticleList(type);
  return (
    <div className="p-content">
      <PageHero title={kind.name} lede={kind.intro} seed={kind.seed} crumbs={[{ label: "Home", href: "/" }, { label: kind.name }]} />
      <Divider kind="signal" from="deep" to="white" />
      <section className="s s-white" aria-labelledby="list-h">
        <div className="wrap">
          <h2 id="list-h" className="sr">All articles</h2>
          {list.length === 0 && <p>Nothing has been published here yet.</p>}
          <ul className="art-grid">
            {list.map((a, i) => (
              <li key={a.slug}>
                <Link href={`${kind.base}/${a.slug}`} prefetch={false}>
                  <span className="art-pic">
                    {a.cover && <Picture image={{ ...a.cover, alt: "" }} width={720} eager={i < 3} />}
                  </span>
                  {formatDate(a.publishedAt) && <span className="art-date">{formatDate(a.publishedAt)}</span>}
                  <h3>{a.title}</h3>
                  {a.excerpt && <p>{a.excerpt}</p>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Cta title="Have a question about something you read?" primary={{ label: "Talk to us", href: "/contact" }} />
    </div>
  );
}

export async function articleMetadata(type: ArticleType, slug: string): Promise<Metadata> {
  const article = await getArticle(type, slug);
  if (!article) return {};
  const title = pageTitle(article);
  const description = article.seoDescription || article.excerpt || undefined;
  return {
    title,
    description,
    openGraph: {
      type: "article", title, description, publishedTime: article.publishedAt, url: `${KINDS[type].base}/${slug}`,
      ...(article.cover ? { images: [imageSrc(article.cover.src, 1200)] } : {}),
    },
  };
}

export async function ArticleView({ type, slug }: { type: ArticleType; slug: string }) {
  const article = await getArticle(type, slug);
  if (!article) notFound();
  const kind = KINDS[type];
  const date = formatDate(article.publishedAt);
  const more = (await getArticleList(type)).filter((a) => a.slug !== slug).slice(0, 3);
  /* the cover is left out when the article already opens with the same picture */
  const repeated = article.body.some((b) => b._type === "image" && b.src === article.cover?.src);

  return (
    <div className="p-content">
      <PageHero title={article.title} long seed={kind.seed + 37}
        crumbs={[{ label: "Home", href: "/" }, { label: kind.name, href: kind.base }, { label: "Article" }]}
        meta={(date || article.author) && <>{date && <time dateTime={article.publishedAt}>{date}</time>}{article.author && <span>{article.author}</span>}{article.tag && <span>{article.tag}</span>}</>} />
      <Divider kind="ruler" from="deep" to="white" />
      <article className="s s-white">
        <div className="wrap pc-column">
          {article.cover && !repeated && <figure className="pc-cover"><Picture image={{ ...article.cover, alt: article.cover.alt }} eager /></figure>}
          <RichText blocks={article.body} />
          <p className="pc-back"><Link href={kind.base}>Back to {kind.name.toLowerCase()}</Link></p>
        </div>
      </article>
      {more.length > 0 && (
        <section className="s s-mist" aria-labelledby="more-h">
          <div className="wrap">
            <div className="head stack"><h2 id="more-h">Read next</h2></div>
            <ul className="rows">
              {more.map((a) => <li key={a.slug}><Link href={`${kind.base}/${a.slug}`} prefetch={false}><span>{a.title}</span></Link></li>)}
            </ul>
          </div>
        </section>
      )}
      <Cta title="Tell us what you want to predict, explain or improve" primary={{ label: "Talk to us", href: "/contact" }} />
    </div>
  );
}
