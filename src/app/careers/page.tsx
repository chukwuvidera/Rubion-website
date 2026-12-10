import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { FeatureIcon } from "@/components/ui/icon";
import { PlaceholderBlock } from "@/components/ui/placeholder";
import { JobCard } from "@/components/sections/cards";
import { FilterGrid } from "@/components/sections/filter-grid";
import { FormSection } from "@/components/sections/form-section";
import { benefits, jobs } from "@/content/collections";
import { site } from "@/content/site";
import { showPlaceholders, visible } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";
import { photos } from "@/content/images";

export const metadata: Metadata = pageMetadata({
  title: "Careers at Rubion",
  description:
    "Build your career in ICT with Rubion Technologies. See our values, open roles and how to apply.",
  path: "/careers",
});

export default function CareersPage() {
  const list = visible(jobs);
  const departments = [...new Set(list.map((j) => j.department))];
  return (
    <>
      <PageHero
        crumbs={[{ name: "Careers", path: "/careers" }]}
        image={photos.parkPath}
        overline="Careers"
        title="Do meaningful work on technology that matters"
        intro="Rubion brings together people who care about doing technology properly — for organisations that rely on it every day."
        actions={<ButtonLink href="#listings" variant="onDark" arrow>View Open Roles</ButtonLink>}
      />

      <Section aria-labelledby="culture-title">
        <SectionHeading id="culture-title" overline="Our culture" title="What we value" />
        <ul data-stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {site.values.map((v) => (
            <li key={v.name} className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
              <FeatureIcon name={v.icon} size={32} className="text-ruby" />
              <h3 className="mt-4 text-h3 font-semibold text-obsidian">{v.name}</h3>
              <p className="mt-2 text-caption text-steel">{v.text}</p>
            </li>
          ))}
        </ul>
        {benefits.length ? (
          <div className="mt-14">
            <h3 className="text-h3 font-semibold text-obsidian">Benefits</h3>
            <ul data-stagger className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((b) => (
                <li key={b} className="text-charcoal">
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ) : showPlaceholders ? (
          <PlaceholderBlock title="Benefits" className="mt-14">
            Employee benefits will be listed here once confirmed by Rubion HR.
          </PlaceholderBlock>
        ) : null}
      </Section>

      <Section tone="mist" id="listings" aria-labelledby="listings-title">
        <SectionHeading id="listings-title" overline="Open roles" title="Current opportunities" className="mb-10" />
        <FilterGrid
          noun={["role", "roles"]}
          filters={[{ name: "department", label: "Department", options: departments.map((d) => ({ value: d, label: d })) }]}
          items={list.map((j) => ({ id: j.slug, facets: { department: j.department }, card: <JobCard job={j} /> }))}
          emptyMessage="There are no open roles right now. You are welcome to send a general application below."
        />
      </Section>

      <FormSection
        id="apply"
        tone="pearl"
        title="General application"
        intro={
          <p>
            Don’t see the right role? Send us your CV and a short note about the work you would like to do. Our privacy
            policy explains how we handle applicant information.
          </p>
        }
        formId="job"
        formProps={{ hidden: ["role"], defaultValues: { role: "General application" } }}
      />
    </>
  );
}
