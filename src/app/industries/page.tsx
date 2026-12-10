import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { FeatureIcon } from "@/components/ui/icon";
import { IndustryCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { launchIndustries, laterIndustries } from "@/content/industries";
import { pageMetadata } from "@/lib/seo";
import { photos } from "@/content/images";

export const metadata: Metadata = pageMetadata({
  title: "Industries We Serve",
  description:
    "ICT solutions for finance and banking, the public sector and education, with healthcare, energy, FMCG and telecoms to follow.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }]}
        image={photos.townAerial}
        overline="Industries"
        title="Technology for sectors that carry real responsibility"
        intro="Every sector has its own regulations, risks and expectations. Rubion shapes each engagement around the context your organisation operates in."
      />
      <Section aria-labelledby="focus-title">
        <SectionHeading id="focus-title" title="Our focus sectors" />
        <ul data-stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {launchIndustries.map((i) => (
            <li key={i.slug}>
              <IndustryCard industry={i} />
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="mist" aria-labelledby="next-title">
        <SectionHeading
          id="next-title"
          title="Sectors we are expanding into"
          intro="Sector pages for these industries will follow. In the meantime, contact us to discuss your requirements."
        />
        <ul data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {laterIndustries.map((i) => (
            <li
              key={i.slug}
              className="flex items-center gap-3 rounded-[var(--radius-card)] bg-white p-5 font-semibold text-charcoal shadow-[var(--shadow-card)]"
            >
              <FeatureIcon name={i.icon} size={28} className="text-ruby" />
              {i.name}
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand
        title="Discuss a sector-specific requirement"
        text="Tell us about your organisation’s context and we will show how Rubion can help."
        primary={{ label: "Request a Consulting Engagement", href: "/contact#consulting" }}
      />
    </>
  );
}
