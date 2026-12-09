import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { FeatureIcon } from "@/components/ui/icon";
import { PlaceholderTag } from "@/components/ui/placeholder";
import { ArticleCard, CaseStudyCard, IndustryCard } from "@/components/sections/cards";
import { FormSection } from "@/components/sections/form-section";
import { JsonLd } from "@/components/seo/json-ld";
import { engagementModelInfo, getSolution, solutionPages, solutions } from "@/content/solutions";
import { getIndustry } from "@/content/industries";
import { articles, caseStudies } from "@/content/collections";
import { visible } from "@/lib/placeholders";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export function generateStaticParams() {
  return solutionPages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const arm = getSolution(slug);
  if (!arm) return {};
  return pageMetadata({ title: arm.seo.title, description: arm.seo.description, path: arm.href });
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const arm = getSolution(slug);
  if (!arm) notFound();

  // PRD §8.1: each service page links to at least two case studies and one insight.
  const allStudies = visible(caseStudies);
  const studies = [
    ...allStudies.filter((c) => c.serviceArm === arm.slug),
    ...allStudies.filter((c) => c.serviceArm !== arm.slug),
  ].slice(0, 2);
  const insight = visible(articles)[0];
  const industries = arm.relatedIndustries.map(getIndustry).filter((i) => i !== undefined);
  const related = solutions.filter((s) => s.slug !== arm.slug).slice(0, 5);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: arm.name,
          description: arm.seo.description,
          provider: { "@type": "Organization", name: site.legalName, url: site.url },
          areaServed: "NG",
          url: absoluteUrl(arm.href),
        }}
      />
      <PageHero
        crumbs={[
          { name: "Solutions", path: "/solutions" },
          { name: arm.shortName, path: arm.href },
        ]}
        overline={arm.name}
        title={arm.hero.headline}
        intro={arm.hero.intro}
        actions={
          <>
            <ButtonLink href="#inquiry">{arm.inquiryCta}</ButtonLink>
            <ButtonLink href="/case-studies" variant="secondary">
              View Case Studies
            </ButtonLink>
          </>
        }
        aside={
          <div className="hidden justify-center lg:flex">
            <span className="bob flex size-44 items-center justify-center rounded-full bg-white shadow-[var(--shadow-card-hover)] ring-8 ring-white/60">
              <FeatureIcon name={arm.icon} size={88} className="text-ruby" />
            </span>
          </div>
        }
      />

      {/* Problem context + approach */}
      <Section aria-labelledby="overview-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading id="overview-title" overline="Overview" title="The challenge and our approach" />
            <div className="prose-rubion mt-6">
              {arm.overview.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
          <aside aria-labelledby="capabilities-title" className="lg:col-span-5">
            <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="capabilities-title" className="text-h3 font-semibold text-obsidian">
                  What this service covers
                </h2>
                {arm.subServices.status === "placeholder" ? <PlaceholderTag>To confirm</PlaceholderTag> : null}
              </div>
              <ul data-stagger className="mt-5 space-y-3">
                {arm.subServices.items.map((item) => (
                  <li key={item} className="flex gap-3 text-charcoal">
                    <CheckCircle size={22} weight="duotone" aria-hidden="true" className="mt-0.5 shrink-0 text-ruby" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      {/* Methodology */}
      <Section tone="mist" aria-labelledby="method-title">
        <SectionHeading id="method-title" overline="How we work" title="A clear, staged delivery method" />
        <ol data-stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {arm.methodology.steps.map((step, i) => (
            <li key={step.title} data-spotlight="" className="relative rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <span className="font-display text-[2.75rem] leading-none text-ruby italic">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-h3 font-semibold text-obsidian">{step.title}</h3>
              <p className="mt-2 text-steel">{step.text}</p>
            </li>
          ))}
        </ol>
        {arm.engagementModels.length ? (
          <div className="mt-14">
            <h3 className="text-h3 font-semibold text-obsidian">Engagement models</h3>
            <ul data-stagger className="mt-5 grid gap-4 md:grid-cols-3">
              {arm.engagementModels.map((m) => (
                <li key={m} className="border-l-[3px] border-ruby pl-4">
                  <p className="font-semibold text-charcoal">{engagementModelInfo[m].name}</p>
                  <p className="mt-1 text-caption text-steel">{engagementModelInfo[m].text}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Section>

      {/* Proof */}
      {studies.length || insight ? (
        <Section aria-labelledby="proof-title">
          <SectionHeading id="proof-title" overline="Proof" title="Related work and insight" />
          <ul data-stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {studies.map((c) => (
              <li key={c.slug}>
                <CaseStudyCard study={c} />
              </li>
            ))}
            {insight ? (
              <li>
                <ArticleCard article={insight} />
              </li>
            ) : null}
          </ul>
        </Section>
      ) : null}

      {/* Related industries + services */}
      <Section tone="mist" aria-labelledby="related-title">
        <SectionHeading id="related-title" overline="Related" title="Industries we serve with this offering" />
        <ul data-stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {industries.map((industry) => (
            <li key={industry.slug}>
              <IndustryCard industry={industry} />
            </li>
          ))}
        </ul>
        <nav aria-label="Other services" className="mt-12">
          <h3 className="text-h3 font-semibold text-obsidian">Other services</h3>
          <ul data-stagger className="mt-4 flex flex-wrap gap-3">
            {related.map((s) => (
              <li key={s.slug}>
                <Link
                  href={s.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-steel/40 bg-white px-4 text-caption font-medium text-charcoal hover:border-ruby hover:text-ruby"
                >
                  {s.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      <FormSection
        id="inquiry"
        tone="pearl"
        title={arm.inquiryCta}
        intro={<p>Tell us about your organisation and objectives. The right Rubion specialists will respond with next steps.</p>}
        formId="consulting"
        formProps={{ defaultValues: { serviceInterest: arm.name } }}
      />
    </>
  );
}
