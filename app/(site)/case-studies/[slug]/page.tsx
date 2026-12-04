import { FormContacts } from "@/components/forms/FormContacts";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/content/PageHero";
import { Picture, imageSrc } from "@/components/content/Picture";
import { RichText } from "@/components/content/RichText";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { DownloadForm } from "@/components/forms/DownloadForm";
import { Button } from "@/components/ui/Button";
import { CaseRows } from "@/components/ui/CaseRows";
import { getCaseStudy, getCaseStudyList, getCases } from "@/lib/content";
import { CasePreview } from "@/components/case-studies/CasePreview";
import { pageTitle } from "@/lib/content/format";
import { getCasePreview } from "@/lib/content/previews";
import { INDUSTRIES, casesIn } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import "@/app/content.css";
import "@/app/forms.css";

interface Props { params: Promise<{ slug: string }> }

export const generateStaticParams = async () => (await getCaseStudyList()).map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await getCaseStudy((await params).slug);
  if (!study) return {};
  const title = pageTitle(study);
  const description = study.seoDescription || study.summary || undefined;
  return {
    title,
    description,
    openGraph: { type: "article", title, description, url: `/case-studies/${study.slug}`, ...(study.cover ? { images: [imageSrc(study.cover.src, 1200)] } : {}) },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const study = await getCaseStudy((await params).slug);
  if (!study) notFound();

  const all = await getCases();
  const related = casesIn(all, study.industry).filter((c) => c.slug !== study.slug).slice(0, 4);
  const industry = INDUSTRIES[study.industry]?.name ?? INDUSTRIES.cross.name;
  const preview = getCasePreview(study.slug, study.body);

  return (
    <div className="p-content">
      <PageHero title={study.title} long seed={2850}
        crumbs={[{ label: "Home", href: "/" }, { label: "Case studies", href: "/case-studies" }, { label: "Case study" }]}
        meta={<span>{industry}</span>}
        art={study.cover && <Picture image={{ ...study.cover, alt: "" }} width={900} eager />}>
        {study.pdf && <div className="row ph-actions"><Button href="#download" kind="sky">Get the full case study</Button></div>}
      </PageHero>

      <Divider kind="histogram" from="deep" to="white" />

      <section className="s s-white">
        <div className="wrap pc-column">
          {study.body.length > 0
            ? <RichText blocks={study.body} />
            : !preview && <p className="pc-empty">{study.pdf ? "Ask for the full case study below." : "Write to us and we will send you the details of this study."}</p>}
          {preview && <CasePreview preview={preview} canDownload={Boolean(study.pdf)} />}
        </div>
      </section>

      {study.pdf ? (
        <section className="s s-steel" id="download" aria-labelledby="download-h">
          <div className="wrap fx-section">
            <div>
              <h2 id="download-h">Interested to see the complete case study?</h2>
              <p>Fill in your details and the download appears here. Fields marked * are required.</p>
              <FormContacts />
            </div>
            <div className="fx-card">
              <DownloadForm study={study.title} pdf={study.pdf} pdfAddress={new URL(study.pdf, SITE_URL).toString()} />
            </div>
          </div>
        </section>
      ) : (
        <Cta title="Want the complete case study?" body="Send us its name and we will reply with what we can share."
          primary={{ label: "Ask about this study", href: "/contact" }} />
      )}

      {related.length > 0 && (
        <section className="s s-mist" aria-labelledby="related-h">
          <div className="wrap">
            <div className="head"><h2 id="related-h">Related work</h2><p>More from {industry.toLowerCase()}.</p></div>
            <ul className="rows"><CaseRows cases={related} /></ul>
          </div>
        </section>
      )}
    </div>
  );
}
