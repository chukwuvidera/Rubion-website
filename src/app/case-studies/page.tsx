import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { CaseStudyCard } from "@/components/sections/cards";
import { FilterGrid } from "@/components/sections/filter-grid";
import { CtaBand } from "@/components/sections/cta-band";
import { caseStudies } from "@/content/collections";
import { getIndustryName } from "@/content/industries";
import { getArmName } from "@/content/solutions";
import { visible } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";
import { photos } from "@/content/images";

export const metadata: Metadata = pageMetadata({
  title: "Case Studies",
  description:
    "How Rubion Technologies helps enterprises, public institutions and educational organisations solve technology challenges. Filter by industry and service.",
  path: "/case-studies",
});

const unique = (values: string[]) => [...new Set(values)];

export default function CaseStudiesPage() {
  const list = visible(caseStudies);
  return (
    <>
      <PageHero
        crumbs={[{ name: "Case Studies", path: "/case-studies" }]}
        image={photos.poleCamera}
        overline="Case studies"
        title="Our work in practice"
        intro="Examples of the challenges Rubion helps organisations solve. Client names appear only with written permission; otherwise engagements are anonymised."
      />
      <Section tone="mist">
        <h2 className="sr-only">All case studies</h2>
        <FilterGrid
          noun={["case study", "case studies"]}
          filters={[
            {
              name: "industry",
              label: "Industry",
              options: unique(list.map((c) => c.industry)).map((v) => ({ value: v, label: getIndustryName(v) })),
            },
            {
              name: "service",
              label: "Service",
              options: unique(list.map((c) => c.serviceArm)).map((v) => ({ value: v, label: getArmName(v) })),
            },
          ]}
          items={list.map((c) => ({
            id: c.slug,
            facets: { industry: c.industry, service: c.serviceArm },
            card: <CaseStudyCard study={c} />,
          }))}
          emptyMessage={
            <>
              Case studies will be published here soon. In the meantime,{" "}
              <Link href="/contact" className="font-semibold text-ruby underline">
                contact us
              </Link>{" "}
              to discuss relevant experience.
            </>
          }
        />
      </Section>
      <CtaBand
        title="Facing a similar challenge?"
        text="Tell us what you are working on and we will share how Rubion can help."
        primary={{ label: "Request a Consulting Engagement", href: "/contact#consulting" }}
      />
    </>
  );
}
