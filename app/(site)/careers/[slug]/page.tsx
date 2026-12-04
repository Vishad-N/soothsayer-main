import { FormContacts } from "@/components/forms/FormContacts";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { PageHero } from "@/components/content/PageHero";
import { RichText } from "@/components/content/RichText";
import { Divider } from "@/components/Divider";
import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { Button } from "@/components/ui/Button";
import { getJob, getOpenJobs } from "@/lib/content";
import { pageTitle } from "@/lib/content/format";
import "@/app/content.css";
import "@/app/forms.css";

interface Props { params: Promise<{ slug: string }> }

export const generateStaticParams = async () => (await getOpenJobs()).map((j) => ({ slug: j.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = await getJob((await params).slug);
  if (!job?.isOpen) return {};
  return { title: pageTitle(job), description: job.seoDescription || `${job.title}, ${job.location}. Apply to Soothsayer Analytics.` };
}

export default async function JobPage({ params }: Props) {
  const job = await getJob((await params).slug);
  if (!job) notFound();
  /* a temporary redirect: the job may be opened again at the same address */
  if (!job.isOpen) redirect("/careers");

  const facts: [string, string][] = [["Location", job.location], ["Experience", job.experience], ["Working hours", job.workType]];

  return (
    <div className="p-content">
      <PageHero title={job.title} long seed={2961}
        crumbs={[{ label: "Home", href: "/" }, { label: "Careers", href: "/careers" }, { label: "Job" }]}>
        <dl className="ph-facts">
          {facts.filter(([, value]) => value).map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
        </dl>
        <div className="row ph-actions"><Button href="#apply" kind="sky">Apply now</Button></div>
      </PageHero>

      <Divider kind="ruler" from="deep" to="white" />

      <section className="s s-white">
        <div className="wrap pc-column"><RichText blocks={job.body} /></div>
      </section>

      <section className="s s-steel" id="apply" aria-labelledby="apply-h">
        <div className="wrap fx-section">
          <div>
            <h2 id="apply-h">Apply for this job</h2>
            <p>{job.title}{job.location ? `, ${job.location}` : ""}</p>
            <FormContacts />
          </div>
          <div className="fx-card"><ApplicationForm jobTitle={job.title} /></div>
        </div>
      </section>
    </div>
  );
}
