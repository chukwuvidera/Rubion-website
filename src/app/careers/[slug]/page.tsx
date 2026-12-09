import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { PlaceholderTag } from "@/components/ui/placeholder";
import { FormSection } from "@/components/sections/form-section";
import { JsonLd } from "@/components/seo/json-ld";
import { jobs } from "@/content/collections";
import { site } from "@/content/site";
import { isPlaceholder, staticSlugs, visible } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

function getJob(slug: string) {
  return visible(jobs).find((j) => j.slug === slug);
}

export function generateStaticParams() {
  return staticSlugs(visible(jobs));
}

export async function generateMetadata({ params }: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const job = getJob((await params).slug);
  if (!job) return {};
  return pageMetadata({
    title: `${job.title.replace("[Placeholder] ", "")} — Careers`,
    description: job.summary,
    path: `/careers/${job.slug}`,
    noindex: isPlaceholder(job),
  });
}

export default async function JobPage({ params }: PageProps<"/careers/[slug]">) {
  const job = getJob((await params).slug);
  if (!job) notFound();
  const path = `/careers/${job.slug}`;

  return (
    <>
      {/* JobPosting structured data only for real roles (PRD §8.2). */}
      {!isPlaceholder(job) ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: job.title,
            description: [job.summary, ...job.description].join(" "),
            datePosted: job.postedAt,
            ...(job.closingDate ? { validThrough: job.closingDate } : {}),
            employmentType: job.type,
            hiringOrganization: { "@type": "Organization", name: site.legalName, sameAs: site.url },
            jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: "NG", addressLocality: job.location } },
          }}
        />
      ) : null}
      <PageHero
        crumbs={[
          { name: "Careers", path: "/careers" },
          { name: job.title, path },
        ]}
        overline={job.department}
        title={job.title}
        intro={
          <>
            <p>{job.summary}</p>
            {isPlaceholder(job) ? <PlaceholderTag className="mt-4" /> : null}
          </>
        }
        actions={<ButtonLink href="#apply">Apply for this role</ButtonLink>}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div className="prose-rubion">
              <h2>About the role</h2>
              {job.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <h2>What you’ll bring</h2>
              <ul>
                {job.requirements.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <dl className="divide-y divide-mist rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-card)]">
              {[
                ["Department", job.department],
                ["Location", job.location],
                ["Employment type", job.type],
                ["Posted", formatDate(job.postedAt)],
                ...(job.closingDate ? [["Closing date", formatDate(job.closingDate)]] : []),
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-3 gap-4 p-5">
                  <dt className="text-caption text-steel">{label}</dt>
                  <dd className="col-span-2 font-medium text-charcoal">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Section>
      <FormSection
        id="apply"
        title="Apply for this role"
        intro={<p>Attach your CV and a short cover note. We will contact shortlisted candidates.</p>}
        formId="job"
        formProps={{ hidden: ["role"], defaultValues: { role: job.title } }}
      />
    </>
  );
}
