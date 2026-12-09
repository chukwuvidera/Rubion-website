import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WarningCircle } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { FeatureIcon } from "@/components/ui/icon";
import { CaseStudyCard, SolutionCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { getIndustry, launchIndustries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import { caseStudies } from "@/content/collections";
import { visible } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return launchIndustries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const industry = getIndustry((await params).slug);
  if (!industry) return {};
  return pageMetadata({
    title: `ICT Solutions for ${industry.name}`,
    description: industry.summary,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const industry = getIndustry((await params).slug);
  if (!industry) notFound();
  const arms = industry.relevantArms.map((slug) => solutions.find((s) => s.slug === slug)).filter((s) => s !== undefined);
  const studies = visible(caseStudies).filter((c) => c.industry === industry.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: `/industries/${industry.slug}` },
        ]}
        overline="Industries"
        title={`Technology for ${industry.name}`}
        intro={industry.summary}
        actions={<ButtonLink href="/contact#consulting">Request a Consulting Engagement</ButtonLink>}
        aside={
          <div className="hidden justify-center lg:flex">
            <span className="bob flex size-44 items-center justify-center rounded-full bg-white shadow-[var(--shadow-card-hover)] ring-8 ring-white/60">
              <FeatureIcon name={industry.icon} size={88} className="text-ruby" />
            </span>
          </div>
        }
      />
      <Section aria-labelledby="challenges-title">
        <SectionHeading id="challenges-title" overline="The context" title="Common challenges in the sector" />
        <ul data-stagger className="mt-10 grid gap-4 md:grid-cols-2">
          {industry.challenges.map((c) => (
            <li key={c} className="flex gap-3 rounded-[var(--radius-card)] bg-white p-5 text-charcoal shadow-[var(--shadow-card)]">
              <WarningCircle size={24} weight="duotone" aria-hidden="true" className="shrink-0 text-ruby" />
              {c}
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="mist" aria-labelledby="help-title">
        <SectionHeading id="help-title" overline="How Rubion helps" title="Relevant services" />
        <ul data-stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {arms.map((arm) => (
            <li key={arm.slug}>
              <SolutionCard arm={arm} />
            </li>
          ))}
        </ul>
      </Section>
      {studies.length ? (
        <Section aria-labelledby="studies-title">
          <SectionHeading id="studies-title" overline="Proof" title={`Case studies in ${industry.name}`} />
          <ul data-stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {studies.map((c) => (
              <li key={c.slug}>
                <CaseStudyCard study={c} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
      <CtaBand
        title={`Discuss your ${industry.name.toLowerCase()} requirements`}
        text="Tell us about your organisation and objectives. The right Rubion team will respond."
        primary={{ label: "Request a Consulting Engagement", href: "/contact#consulting" }}
        secondary={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </>
  );
}
