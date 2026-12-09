import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Rubion Technologies collects, uses and protects personal data under the Nigeria Data Protection Act and NDPR.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      intro="How Rubion Technologies Ltd collects, uses and protects personal information, in line with the Nigeria Data Protection Act 2023 and NDPR."
      sections={[
        { heading: "Who we are", body: <p>[Data controller details: Rubion Technologies Ltd, registered address and data protection contact.]</p> },
        {
          heading: "Information we collect",
          body: (
            <p>
              Information you submit through our forms — such as your name, organisation, job title, email address,
              phone number, the content of your message and, for job applications, your CV. [Plus technical data and
              cookies, as set out in the Cookie Policy.]
            </p>
          ),
        },
        { heading: "How we use it", body: <p>To respond to inquiries, process registrations and applications, send newsletters you have subscribed to, and improve our website. [Lawful bases to be confirmed by legal adviser.]</p> },
        { heading: "Sharing and processors", body: <p>[Service providers used to operate forms, email, CRM, hosting and analytics, and where data is processed.]</p> },
        { heading: "Retention", body: <p>[Retention periods for each category of data.]</p> },
        { heading: "Your rights", body: <p>[Rights of access, rectification, erasure, objection, withdrawal of consent and complaint to the Nigeria Data Protection Commission, and how to exercise them.]</p> },
        { heading: "Security", body: <p>[Summary of the technical and organisational measures used to protect personal data.]</p> },
      ]}
    />
  );
}
