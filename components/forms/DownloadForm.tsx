"use client";

import { LeadForm } from "./LeadForm";

const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_DOWNLOAD_ID;

/**
 * The download button appears once the details have been accepted. This asks for details; it does not
 * protect the file, which stays at its public address so that old links keep working.
 */
export function DownloadForm({ study, pdf, pdfAddress }: { study: string; pdf: string; pdfAddress: string }) {
  return (
    <LeadForm formId={FORM_ID} label="Get the full case study" subject={`Case study download: ${study}`}
      hidden={{ caseStudy: study, pdfUrl: pdfAddress }} submitLabel="Get the case study" sentTitle="Your case study is ready"
      done={
        <>
          <p>Thank you. Download it below.</p>
          <a className="btn btn-sky" href={pdf} target="_blank" rel="noopener noreferrer"><span>Download the PDF</span></a>
        </>
      } />
  );
}
