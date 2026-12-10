import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { ImagePlaceholder, PlaceholderTag } from "@/components/ui/placeholder";
import { CaseStudyCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { caseStudies } from "@/content/collections";
import { getIndustryName } from "@/content/industries";
import { getArmName, solutions } from "@/content/solutions";
import { isPlaceholder, staticSlugs, visible } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";

function getStudy(slug: string) {
  return visible(caseStudies).find((c) => c.slug === slug);
}

export function generateStaticParams() {
  return staticSlugs(visible(caseStudies));
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const study = getStudy((await params).slug);
  if (!study) return {};
  return pageMetadata({
    title: study.title.replace("[Placeholder] ", ""),
    description: study.summary,
    path: `/case-studies/${study.slug}`,
    noindex: isPlaceholder(study),
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const study = getStudy((await params).slug);
  if (!study) notFound();
  const arm = solutions.find((s) => s.slug === study.serviceArm);
  const more = visible(caseStudies).filter((c) => c.slug !== study.slug).slice(0, 3);

  const blocks = [
    { title: "The challenge", text: study.challenge },
    { title: "Scope and Rubion’s role", text: study.scope },
    { title: "The solution", text: study.solution },
  ].filter((b): b is { title: string; text: string } => Boolean(b.text));

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Case Studies", path: "/case-studies" },
          { name: study.title, path: `/case-studies/${study.slug}` },
        ]}
        overline={`${getIndustryName(study.industry)} · ${getArmName(study.serviceArm)}`}
        title={study.title}
        intro={
          <>
            <p>{study.summary}</p>
            <p className="mt-3 text-caption">Client: {study.clientLabel}</p>
            {isPlaceholder(study) ? <PlaceholderTag className="mt-4" /> : null}
          </>
        }
      />

      <Section aria-labelledby="outcomes-title" className="pb-0 sm:pb-0 lg:pb-0">
        <h2 id="outcomes-title" className="sr-only">
          Outcomes
        </h2>
        <ul data-stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {study.outcomes.map((o, i) => (
            <li key={i} className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
              <p className="font-display text-h2 text-ruby">{o.value}</p>
              <p className="mt-1 text-charcoal">{o.label}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            {blocks.map((b) => (
              <div key={b.title}>
                <h2 className="font-display text-h2 text-obsidian">{b.title}</h2>
                <p className="mt-3 text-charcoal">{b.text}</p>
              </div>
            ))}
            {study.testimonial ? (
              <figure className="border-l-[3px] border-ruby pl-6">
                <blockquote className="font-display text-h3 text-obsidian">“{study.testimonial.quote}”</blockquote>
                <figcaption className="mt-3 text-caption text-steel">{study.testimonial.attribution}</figcaption>
              </figure>
            ) : null}
          </div>
          <aside className="space-y-6 lg:col-span-5">
            <ImagePlaceholder label="Approved project image" ratio="4/3" />
            {study.technology?.length ? (
              <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
                <h2 className="text-h3 font-semibold text-obsidian">Technology</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {study.technology.map((t) => (
                    <li key={t} className="rounded-full bg-mist px-3 py-1 font-mono text-caption text-charcoal">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {arm ? (
              <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
                <h2 className="text-h3 font-semibold text-obsidian">Related service</h2>
                <p className="mt-2 text-steel">{arm.summary}</p>
                <ButtonLink href={arm.href} variant="secondary" size="sm" className="mt-4">
                  {arm.shortName}
                </ButtonLink>
              </div>
            ) : null}
          </aside>
        </div>
      </Section>

      {more.length ? (
        <Section tone="mist" aria-labelledby="more-title">
          <SectionHeading id="more-title" title="More case studies" />
          <ul data-stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {more.map((c) => (
              <li key={c.slug}>
                <CaseStudyCard study={c} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <CtaBand
        title="Facing a similar challenge?"
        text="Tell us what you are working on and we will share how Rubion can help."
        primary={{ label: "Request a Consulting Engagement", href: "/contact#consulting" }}
        secondary={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </>
  );
}
