import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaretDown, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { PlaceholderTag } from "@/components/ui/placeholder";
import { ArticleCard, CaseStudyCard } from "@/components/sections/cards";
import { FormSection } from "@/components/sections/form-section";
import { Accent, AccentDark, ScrubText } from "@/components/motion/text";
import { JsonLd } from "@/components/seo/json-ld";
import { engagementModelInfo, getSolution, solutionPages, solutions } from "@/content/solutions";
import { servicePages } from "@/content/service-pages";
import { photos } from "@/content/images";
import { getIndustry } from "@/content/industries";
import { articles, caseStudies } from "@/content/collections";
import { showPlaceholders, visible } from "@/lib/placeholders";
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

/**
 * Service page, laid out after the Services frames in the owner's Rubion Figma
 * file: photo banner, problem and promise statements, overview, audience,
 * approach, what's included (accordion), engagement process, case study,
 * closing call to action, then the inquiry form (PRD §5.2).
 */
export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const arm = getSolution(slug);
  const page = arm ? servicePages[arm.slug] : undefined;
  if (!arm || !page) notFound();

  // PRD §8.1: each service page links to at least two case studies and one insight.
  const allStudies = visible(caseStudies);
  const studies = [
    ...allStudies.filter((c) => c.serviceArm === arm.slug),
    ...allStudies.filter((c) => c.serviceArm !== arm.slug),
  ].slice(0, 2);
  const [featured, second] = studies;
  const insight = visible(articles)[0];
  const industries = arm.relatedIndustries.map(getIndustry).filter((i) => i !== undefined);
  const related = solutions.filter((s) => s.slug !== arm.slug);
  const caseImage = page.images.overview === "poleCamera" ? photos.servers : photos.poleCamera;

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
        image={photos[page.images.hero]}
        overline="Solutions for organisations"
        title={arm.name}
        intro={arm.hero.headline}
        actions={
          <>
            <ButtonLink href="#inquiry" variant="onDark" arrow data-magnetic="0.25">
              {arm.inquiryCta}
            </ButtonLink>
            <ButtonLink href="/case-studies" variant="onDarkOutline" data-magnetic="0.25">
              View Case Studies
            </ButtonLink>
          </>
        }
      />

      {/* Problem and promise */}
      <section aria-label="Why this matters" className="relative isolate overflow-hidden bg-pearl py-20 sm:py-28">
        <div aria-hidden="true" className="absolute top-1/2 -left-40 -z-10 hidden size-[34rem] -translate-y-1/4 rotate-12 lg:block" data-parallax="0.08">
          <div className="absolute inset-0 rounded-[64px] border border-ruby/15" />
          <div className="absolute inset-16 rounded-[48px] border border-ruby/15" />
          <div className="absolute inset-32 rounded-[32px] border border-ruby/15" />
        </div>
        <div className="container-page">
          <div className="max-w-3xl">
            <span aria-hidden="true" data-reveal className="block h-1 w-12 rounded-full bg-ruby" />
            <ScrubText
              text={page.problem}
              className="mt-7 font-display text-[1.75rem] leading-[1.22] text-obsidian sm:text-[2.375rem] lg:text-[2.75rem]"
            />
          </div>
          <div className="mt-20 ml-auto max-w-3xl sm:mt-28 sm:text-right">
            <span aria-hidden="true" data-reveal className="block h-1 w-12 rounded-full bg-ruby sm:ml-auto" />
            <p data-reveal className="mt-7 font-display text-[1.75rem] leading-[1.22] text-obsidian sm:text-[2.375rem] lg:text-[2.75rem]">
              {page.promise}
            </p>
            <div data-reveal className="mt-10 flex flex-wrap gap-3 sm:justify-end" style={{ "--d": 2 } as React.CSSProperties}>
              <ButtonLink href="#inquiry" arrow data-magnetic="0.25">
                Start a project
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" data-magnetic="0.25">
                Contact us
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Overview + audience, on a soft rose wash */}
      <div className="relative isolate overflow-hidden bg-pearl">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(70%_45%_at_0%_30%,rgb(234_62_87/0.13),transparent_70%),radial-gradient(60%_40%_at_100%_75%,rgb(242_212_200/0.6),transparent_70%)]"
        />
        <Section tone="pearl" className="bg-transparent" aria-labelledby="overview-title">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeading size="lg" id="overview-title" title={<>Service <Accent>overview</Accent></>} />
              <p data-reveal className="mt-3 font-semibold text-ruby">
                {page.overviewSubtitle}
              </p>
              <div data-reveal className="prose-rubion mt-6" style={{ "--d": 1 } as React.CSSProperties}>
                {arm.overview.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <figure data-reveal="clip" className="img-zoom relative aspect-[4/3] overflow-hidden rounded-[12px] shadow-[0_30px_60px_-30px_rgb(26_10_12/0.45)] lg:aspect-[5/6]">
                <Image
                  src={photos[page.images.overview].src}
                  alt={photos[page.images.overview].alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: photos[page.images.overview].position ?? "50% 50%" }}
                />
              </figure>
            </div>
          </div>
        </Section>

        <Section tone="pearl" className="bg-transparent pt-4 sm:pt-6 lg:pt-8" aria-labelledby="audience-title">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <figure data-reveal="clip" className="img-zoom relative aspect-[4/3] overflow-hidden rounded-[12px] shadow-[0_30px_60px_-30px_rgb(26_10_12/0.45)] lg:aspect-[4/5]">
                <Image
                  src={photos[page.images.audience].src}
                  alt={photos[page.images.audience].alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: photos[page.images.audience].position ?? "50% 50%" }}
                />
              </figure>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
              <SectionHeading size="lg" id="audience-title" title={<>Who <Accent>this service</Accent> is for</>} />
              <p data-reveal className="mt-3 font-semibold text-ruby">
                {page.audience.subtitle}
              </p>
              <ul data-stagger className="mt-7 space-y-4">
                {page.audience.items.map((item) => (
                  <li key={item} className="flex gap-3 text-charcoal">
                    <CheckCircle size={22} weight="duotone" aria-hidden="true" className="mt-0.5 shrink-0 text-ruby" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      </div>

      {/* Approach */}
      <Section aria-labelledby="approach-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <SectionHeading
              size="lg"
              id="approach-title"
              overline="How we work"
              title={<>Our <Accent>approach</Accent></>}
              intro="Every engagement is shaped around your organisation’s capacity, timeline and objectives."
            />
          </div>
          <div className="lg:col-span-8">
            <div
              data-reveal="scale"
              data-spotlight=""
              className="surface-dark relative isolate overflow-hidden rounded-[16px] bg-deep-ruby p-8 sm:p-12 lg:p-14"
            >
              <div aria-hidden="true" className="bg-lines absolute inset-0 -z-10" />
              <div aria-hidden="true" className="absolute -top-16 -left-10 -z-10 size-64 rotate-12 rounded-[40px] border border-pearl/15" />
              <div aria-hidden="true" className="absolute -right-24 -bottom-28 -z-10 size-80 rounded-full bg-[radial-gradient(circle,rgb(234_62_87/0.45),transparent_65%)] blur-2xl" />
              <p className="font-display text-[1.375rem] leading-[1.4] text-pearl sm:text-[1.75rem]">{page.approach}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* What's included */}
      <Section className="relative isolate overflow-hidden" aria-labelledby="included-title">
        <div aria-hidden="true" className="bg-rings absolute top-10 -right-48 -z-10 size-[44rem]" data-parallax="0.06" />
        <SectionHeading
          size="lg"
          id="included-title"
          align="center"
          title={<>What’s <Accent>included</Accent></>}
          intro={page.included.intro}
        />
        {page.included.status === "placeholder" && showPlaceholders ? (
          <p className="mt-4 text-center">
            <PlaceholderTag>Scope to confirm</PlaceholderTag>
          </p>
        ) : null}
        <div data-stagger className="mx-auto mt-12 max-w-3xl border-t border-steel/20">
          {page.included.groups.map((group, i) => (
            <details key={group.title} className="acc group border-b border-steel/20" open={i === 0}>
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-6 py-6 focus-visible:outline-offset-4">
                <h3 className="font-display text-[1.5rem] leading-tight text-charcoal transition-colors duration-300 group-open:text-ruby group-hover:text-ruby sm:text-[1.875rem]">
                  {group.title}
                </h3>
                <span className="acc-chevron flex size-10 shrink-0 items-center justify-center rounded-full border border-steel/25 text-ruby transition-colors group-hover:border-ruby">
                  <CaretDown size={18} aria-hidden="true" />
                </span>
              </summary>
              <ul className="acc-body grid gap-x-8 gap-y-3 pb-7 sm:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3 text-steel">
                    <CheckCircle size={20} weight="duotone" aria-hidden="true" className="mt-0.5 shrink-0 text-ruby" />
                    {item}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </Section>

      {/* How we engage */}
      <Section aria-labelledby="engage-title" className="pt-0 sm:pt-0 lg:pt-0">
        <div className="surface-dark relative isolate overflow-hidden rounded-[16px] bg-obsidian px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <Image src="/brand/bg-glow.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-right opacity-80" />
          <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10" />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p data-reveal="fade" className="font-mono text-overline font-medium tracking-[0.14em] text-champagne uppercase">
                {page.engagement.overline}
              </p>
              <h2 id="engage-title" className="mt-4 font-display text-[2.25rem] leading-[1.1] text-pearl sm:text-[3rem]">
                How we <AccentDark>engage</AccentDark>
              </h2>
            </div>
            <p data-reveal className="text-pearl/85 lg:col-span-5 lg:col-start-8 lg:text-right">
              {page.engagement.text}
            </p>
          </div>
          <h3 className="mt-14 text-h3 font-semibold text-pearl">Our process</h3>
          <ol data-stagger className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {arm.methodology.steps.map((step, i) => (
              <li key={step.title} style={{ "--d": i } as React.CSSProperties}>
                <div className="flex items-center gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-rich-crimson text-caption font-semibold text-white ring-4 ring-rich-crimson/30">
                    {i + 1}
                  </span>
                  <span aria-hidden="true" className="draw-line h-px flex-1 bg-pearl/25" style={{ "--d": i } as React.CSSProperties} />
                </div>
                <p className="mt-5 font-semibold text-pearl">
                  Phase {i + 1}: {step.title}
                </p>
                <p className="mt-2 text-caption text-pearl/75">{step.text}</p>
              </li>
            ))}
          </ol>
          {arm.engagementModels.length ? (
            <div className="mt-14 border-t border-pearl/15 pt-8">
              <h3 className="font-mono text-overline font-medium tracking-[0.14em] text-champagne uppercase">Engagement models</h3>
              <ul data-stagger className="mt-5 grid gap-6 md:grid-cols-3">
                {arm.engagementModels.map((m) => (
                  <li key={m} className="border-l-[3px] border-rose-facet pl-4">
                    <p className="font-semibold text-pearl">{engagementModelInfo[m].name}</p>
                    <p className="mt-1 text-caption text-pearl/75">{engagementModelInfo[m].text}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </Section>

      {/* What we've built */}
      {featured ? (
        <Section aria-labelledby="built-title" className="pt-4 sm:pt-6 lg:pt-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading size="lg" id="built-title" overline="Case study" title={<>What <Accent>we’ve built</Accent></>} />
            <p data-reveal className="max-w-md text-steel lg:text-right">
              A structured, methodology-driven process that keeps complex technology work on time and within scope.
            </p>
          </div>
          <article
            data-reveal="scale"
            className="surface-dark group mt-10 grid overflow-hidden rounded-[16px] bg-obsidian lg:grid-cols-2"
          >
            <div className="p-8 sm:p-12">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-pearl/10 px-3 py-1 text-caption font-medium text-pearl">
                  {getIndustry(featured.industry)?.name ?? featured.industry}
                </span>
                {featured.status === "placeholder" && showPlaceholders ? (
                  <PlaceholderTag className="border-pearl/50 bg-transparent text-pearl/85" />
                ) : null}
              </div>
              <h3 className="mt-5 font-display text-[1.75rem] leading-[1.15] text-pearl sm:text-[2.25rem]">{featured.title}</h3>
              <p className="mt-4 text-pearl/80">{featured.summary}</p>
              <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
                {featured.outcomes.map((o, i) => (
                  <div key={i} className="flex flex-col-reverse">
                    <dt className="mt-2 text-caption text-pearl/75">{o.label}</dt>
                    <dd className="font-display text-[2.25rem] leading-none text-pearl">{o.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href={`/case-studies/${featured.slug}`} variant="onDark" size="sm" arrow>
                  See case study<span className="sr-only">: {featured.title}</span>
                </ButtonLink>
                <ButtonLink href="/case-studies" variant="onDarkOutline" size="sm">
                  View all case studies
                </ButtonLink>
              </div>
            </div>
            <div className="img-zoom relative min-h-72 overflow-hidden">
              <Image
                src={caseImage.src}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: caseImage.position ?? "50% 50%" }}
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-obsidian),transparent_35%)] lg:bg-[linear-gradient(90deg,var(--color-obsidian),transparent_45%)]" />
            </div>
          </article>
          {second || insight ? (
            <ul data-stagger className="mt-6 grid gap-6 md:grid-cols-2">
              {second ? (
                <li>
                  <CaseStudyCard study={second} />
                </li>
              ) : null}
              {insight ? (
                <li>
                  <ArticleCard article={insight} />
                </li>
              ) : null}
            </ul>
          ) : null}
        </Section>
      ) : null}

      {/* Closing call to action */}
      <Section aria-labelledby="closing-title" className="pt-4 sm:pt-6 lg:pt-8">
        <div
          data-reveal="scale"
          className="relative isolate overflow-hidden rounded-[16px] border border-champagne bg-white px-6 py-14 text-center shadow-[var(--shadow-card)] sm:px-12 sm:py-16"
        >
          <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-70" />
          <div aria-hidden="true" className="absolute -top-32 left-1/2 -z-10 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(242_212_200/0.9),transparent)]" />
          <h2 id="closing-title" className="mx-auto max-w-3xl font-display text-[2rem] leading-[1.12] text-obsidian sm:text-[2.75rem]">
            {page.closing.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lead text-steel">{page.closing.text}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="#inquiry" arrow data-magnetic="0.25">
              {arm.inquiryCta}
            </ButtonLink>
            {site.companyProfileUrl ? (
              <ButtonLink href={site.companyProfileUrl} variant="secondary" data-magnetic="0.25">
                Download company profile
              </ButtonLink>
            ) : (
              <ButtonLink href="/contact" variant="secondary" data-magnetic="0.25">
                Contact us
              </ButtonLink>
            )}
          </div>
          <nav aria-label="Related industries and services" className="mx-auto mt-12 max-w-4xl border-t border-mist pt-8">
            <ul className="flex flex-wrap justify-center gap-2.5">
              {industries.map((industry) => (
                <li key={industry.slug}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="inline-flex min-h-11 items-center rounded-full bg-mist px-4 text-caption font-medium text-charcoal transition-colors hover:bg-ruby hover:text-white"
                  >
                    {industry.name}
                  </Link>
                </li>
              ))}
              {related.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={s.href}
                    className="inline-flex min-h-11 items-center rounded-full border border-steel/30 px-4 text-caption font-medium text-charcoal transition-colors hover:border-ruby hover:text-ruby"
                  >
                    {s.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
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
