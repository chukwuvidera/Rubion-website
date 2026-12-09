import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: "The terms that apply when you use the Rubion Technologies website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      path="/terms"
      intro="The terms that apply when you use rubion.ng."
      sections={[
        { heading: "Using this website", body: <p>[Acceptable use and conditions of access.]</p> },
        { heading: "Intellectual property", body: <p>[Ownership of content, the Rubion name and brand marks.]</p> },
        { heading: "Information on this website", body: <p>[Disclaimer on accuracy and that content does not form an offer or contract.]</p> },
        { heading: "Links to other websites", body: <p>[Responsibility for third-party sites.]</p> },
        { heading: "Liability", body: <p>[Limitation of liability.]</p> },
        { heading: "Governing law", body: <p>[Governing law and jurisdiction — Federal Republic of Nigeria, to be confirmed.]</p> },
      ]}
    />
  );
}
