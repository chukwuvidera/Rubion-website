import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaretDown, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { ArticleCard, CaseStudyCard } from "@/components/sections/cards";
import { ENGAGEMENT_HREF } from "@/lib/engagement";
import { Accent, ScrubText } from "@/components/motion/text";
import { JsonLd } from "@/components/seo/json-ld";
import { engagementModelInfo } from "@/content/solutions";
import { getServiceDetail, serviceDetails, type ServiceDetail } from "@/content/services";
import { photos, type Photo } from "@/content/images";
import { getIndustry } from "@/content/industries";
import { articles, caseStudies } from "@/content/collections";
import { visible } from "@/lib/placeholders";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";

export function generateStaticParams() {
  return serviceDetails.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceDetail(slug);
  if (!service) return {};
  return pageMetadata({ title: service.seo.title, description: service.seo.description, path: service.href });
}

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

/**
 * Service page, built from the Services frames in the owner's Figma file
 * (Custom Software Development, Managed IT, Security Advisory, Technology
 * Partnerships; December 2026): photo banner, two statements, overview,
 * audience, approach, what's included (accordion), how we engage, case study and
 * a closing call to action. The PRD service arms use the same template (PRD §5.2).
 * Content: src/content/services.ts. The inquiry form opens in the engagement dialog.
 */
export default async function ServicePage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const service = getServiceDetail(slug);
  if (!service) notFound();

  // PRD §8.1: each service page links to case studies and an insight.
  const allStudies = visible(caseStudies);
  const armSlug = service.arm?.slug;
  const studies = [
    ...allStudies.filter((c) => c.serviceArm === armSlug),
    ...allStudies.filter((c) => c.serviceArm !== armSlug),
  ];
  const figmaCase = service.caseStudy ? visible([service.caseStudy])[0] : undefined;
  const collectionCase = figmaCase ? undefined : studies[0];
  const caseCard: CaseCardData | undefined = figmaCase
    ? { title: figmaCase.title, summary: figmaCase.summary, outcomes: figmaCase.outcomes, photo: photos[figmaCase.photo] }
    : collectionCase
      ? {
          title: collectionCase.title,
          summary: collectionCase.summary,
          outcomes: collectionCase.outcomes,
          photo: service.overview.photo === "poleCamera" ? photos.servers : photos.poleCamera,
          href: `/case-studies/${collectionCase.slug}`,
          tag: getIndustry(collectionCase.industry)?.name ?? collectionCase.industry,
        }
      : undefined;
  const moreStudy = studies.find((c) => c.slug !== collectionCase?.slug);
  const insight = visible(articles)[0];

  const industries = (service.arm?.relatedIndustries ?? []).map(getIndustry).filter((i) => i !== undefined);
  const related = serviceDetails.filter((s) => s.slug !== service.slug);
  const secondAlign = service.statements.firstAlign === "left" ? "right" : "left";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          description: service.seo.description,
          provider: { "@type": "Organization", name: site.legalName, url: site.url },
          areaServed: "NG",
          url: absoluteUrl(service.href),
        }}
      />
      <PageHero
        crumbs={[
          { name: "Solutions", path: "/solutions" },
          { name: service.shortName, path: service.href },
        ]}
        image={photos[service.hero.photo]}
        overline={service.hero.overline}
        title={service.name}
        intro={service.hero.subtitle}
      />

      {/* Statements → what's included sit on the Figma rose wash, which deepens down the page and fades out. */}
      <div className="relative isolate overflow-hidden bg-[linear-gradient(180deg,var(--color-pearl)_0%,var(--color-pearl)_18%,#fdeeee_45%,#f9dfe1_70%,var(--color-pearl)_100%)]">
        <div
          aria-hidden="true"
          className="absolute top-[28%] -right-40 -z-10 hidden size-[40rem] lg:block"
          data-parallax="0.06"
        >
          <div className="bg-rings absolute inset-0" />
        </div>

        {/* Problem and promise */}
        <section aria-label="Why this matters" className="py-20 sm:py-28">
          <div className="container-page space-y-20 sm:space-y-28">
            <Statement align={service.statements.firstAlign}>
              <ScrubText
                text={service.statements.first}
                className="mt-8 font-display text-[2rem] leading-[1.15] text-obsidian sm:text-[2.75rem] lg:text-[3.5rem] lg:leading-[1.14]"
              />
            </Statement>
            <Statement align={secondAlign}>
              <p data-reveal className="mt-8 font-display text-[2rem] leading-[1.15] text-obsidian sm:text-[2.75rem] lg:text-[3.5rem] lg:leading-[1.14]">
                {service.statements.second}
              </p>
              {service.statements.tagline ? (
                <p data-reveal className="mt-8 text-[1.125rem] font-medium text-obsidian sm:text-[1.5rem]" style={d(1)}>
                  {service.statements.tagline}
                </p>
              ) : null}
              <div data-reveal className={cn("mt-8 flex flex-wrap gap-3", secondAlign === "right" && "sm:justify-end")} style={d(2)}>
                <ButtonLink href={ENGAGEMENT_HREF} data-service={service.name} data-magnetic="0.25">
                  Start a project
                </ButtonLink>
                <ButtonLink href="/contact" variant="secondary" data-magnetic="0.25">
                  Contact Us
                </ButtonLink>
              </div>
            </Statement>
          </div>
        </section>

        {/* Overview */}
        <Section className="bg-transparent pt-0 sm:pt-0 lg:pt-4" aria-labelledby="overview-title">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeading size="lg" id="overview-title" title={<>Service <Accent>overview</Accent></>} />
              {service.overview.subtitle ? (
                <p data-reveal className="mt-3 text-[1.125rem] text-rich-crimson sm:text-[1.25rem]">
                  {service.overview.subtitle}
                </p>
              ) : null}
              <div data-reveal className="mt-6 space-y-4 text-steel" style={d(1)}>
                {service.overview.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              {service.overview.technologies ? (
                <Technologies {...service.overview.technologies} />
              ) : service.overview.photo ? (
                <PhotoFrame photo={photos[service.overview.photo]} className="aspect-[4/3] lg:aspect-[6/5]" />
              ) : null}
            </div>
          </div>
        </Section>

        {/* Audience */}
        <Section className="bg-transparent pt-4 sm:pt-6 lg:pt-8" aria-labelledby="audience-title">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className={cn("lg:col-span-5", service.audience.photoSide === "left" ? "order-2 lg:order-1" : "order-2 lg:col-start-8")}>
              <PhotoFrame photo={photos[service.audience.photo]} className="aspect-[4/3] lg:aspect-[6/5]" />
            </div>
            <div
              className={cn(
                "order-1 lg:col-span-6",
                service.audience.photoSide === "left" ? "lg:order-2 lg:col-start-7" : "lg:col-start-1 lg:row-start-1",
              )}
            >
              <SectionHeading size="lg" id="audience-title" title={<>Who <Accent>this service</Accent> is for</>} />
              {service.audience.subtitle ? (
                <p data-reveal className="mt-3 text-[1.125rem] text-rich-crimson sm:text-[1.25rem]">
                  {service.audience.subtitle}
                </p>
              ) : null}
              <ul data-stagger className="mt-7 space-y-4">
                {service.audience.items.map((item) => (
                  <li key={item} className="flex gap-3 font-medium text-charcoal">
                    <CheckCircle size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-rich-crimson" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {service.approach ? <Approach approach={service.approach} /> : null}

      {/* What's included */}
      <Section className="bg-transparent" aria-labelledby="included-title">
        {service.included.layout === "side" ? (
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 lg:self-center">
              <span aria-hidden="true" data-reveal className="block h-2 w-[4.75rem] rounded-md bg-ruby" />
              <SectionHeading size="lg" id="included-title" className="mt-8" title={<>What’s <Accent>included</Accent></>} intro={service.included.intro} />
            </div>
            <div className="lg:col-span-8">
              <Included groups={service.included.groups} />
            </div>
          </div>
        ) : (
          <>
            <SectionHeading size="lg" id="included-title" align="center" title={<>What’s <Accent>included</Accent></>} intro={service.included.intro} />
            <div className="mx-auto mt-12 max-w-3xl">
              <Included groups={service.included.groups} />
            </div>
          </>
        )}
      </Section>
      </div>

      {/* How we engage */}
      <Section aria-labelledby="engage-title" className="pt-0 sm:pt-0 lg:pt-0">
        <div className="surface-dark relative isolate overflow-hidden rounded-[12px] bg-obsidian px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_100%_0%,rgb(108_13_25/0.75),transparent_70%),radial-gradient(50%_60%_at_0%_100%,rgb(108_13_25/0.35),transparent_70%)]"
          />
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p data-reveal="fade" className="text-[1rem] font-medium tracking-[0.04em] text-white uppercase sm:text-[1.125rem]">
                {service.engagement.overline}
              </p>
              <h2 id="engage-title" className="mt-4 font-display text-[2.5rem] leading-[1.1] text-white sm:text-[3.5rem]">
                How we engage
              </h2>
            </div>
            <p data-reveal className="text-[#e0d5d5] lg:col-span-5 lg:col-start-8 lg:text-right">
              {service.engagement.text}
            </p>
          </div>
          <h3 className="mt-14 text-[1.25rem] font-medium text-white sm:text-[1.5rem]">{service.engagement.processTitle ?? "Our process"}</h3>
          <ol data-stagger className="mt-10 flex flex-wrap justify-center gap-y-12 sm:-mx-4">
            {service.engagement.steps.map((step, i) => (
              <li key={step.title} className="w-full sm:w-1/2 sm:px-4 lg:w-1/3" style={d(i)}>
                <div className="flex items-center gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-rich-crimson text-caption font-semibold text-white ring-4 ring-rich-crimson/30">
                    {i + 1}
                  </span>
                  <span aria-hidden="true" className="draw-line h-px flex-1 bg-white/20" style={d(i)} />
                </div>
                <p className="mt-5 text-[1.25rem] leading-snug font-medium text-white sm:text-[1.5rem]">{step.title}</p>
                <p className="mt-3 text-[#e0d5d5]">{step.text}</p>
              </li>
            ))}
          </ol>
          {service.arm?.engagementModels.length ? (
            <div className="mt-14 border-t border-white/15 pt-8">
              <h3 className="text-[1rem] font-medium tracking-[0.04em] text-white uppercase">Engagement models</h3>
              <ul data-stagger className="mt-5 grid gap-6 md:grid-cols-3">
                {service.arm.engagementModels.map((m) => (
                  <li key={m} className="border-l-[3px] border-rose-facet pl-4">
                    <p className="font-semibold text-white">{engagementModelInfo[m].name}</p>
                    <p className="mt-1 text-[#e0d5d5]">{engagementModelInfo[m].text}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </Section>

      {/* What we've built */}
      {caseCard ? (
        <Section aria-labelledby="built-title" className="pt-4 sm:pt-6 lg:pt-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading size="lg" id="built-title" overline="Case study" title={<>What <Accent>we’ve built</Accent></>} />
            <p data-reveal className="max-w-md text-steel lg:text-right">
              A structured, methodology-driven process ensuring complex IT transformations are delivered on time and within scope.
            </p>
          </div>
          <CaseCard data={caseCard} />
          {moreStudy || insight ? (
            <ul data-stagger className="mt-6 grid gap-6 md:grid-cols-2">
              {moreStudy ? (
                <li>
                  <CaseStudyCard study={moreStudy} />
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
        <div data-reveal="scale" className="relative isolate overflow-hidden rounded-xl border border-rose-gold bg-champagne px-6 py-14 text-center sm:px-12 sm:py-16">
          <h2 id="closing-title" className="mx-auto max-w-4xl font-display text-[2rem] leading-[1.15] text-obsidian sm:text-[3rem]">
            {service.closing.title}
          </h2>
          <div className="mx-auto mt-5 max-w-3xl space-y-1 text-[1.125rem] text-steel">
            {service.closing.text.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <ButtonLink href={ENGAGEMENT_HREF} data-service={service.name} variant="crimson" data-magnetic="0.25">
              {service.inquiryCta}
            </ButtonLink>
            <ButtonLink
              href={site.companyProfileUrl ?? "/contact"}
              variant="onDark"
              className="text-rich-crimson [--btn-fill:var(--color-white)]"
              data-magnetic="0.25"
            >
              {site.companyProfileUrl ? "Download company profile" : "Contact Us"}
            </ButtonLink>
          </div>
          <nav aria-label="Related industries and services" className="mx-auto mt-12 max-w-4xl border-t border-rose-gold/50 pt-8">
            <ul className="flex flex-wrap justify-center gap-2.5">
              {industries.map((industry) => (
                <li key={industry.slug}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="inline-flex min-h-11 items-center rounded-full bg-pearl px-4 text-caption font-medium text-charcoal transition-colors hover:bg-rich-crimson hover:text-white"
                  >
                    {industry.name}
                  </Link>
                </li>
              ))}
              {related.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={s.href}
                    className="inline-flex min-h-11 items-center rounded-full border border-rose-gold px-4 text-caption font-medium text-charcoal transition-colors hover:border-rich-crimson hover:text-rich-crimson"
                  >
                    {s.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Section>
    </>
  );
}

/** Large statement with the short Polished Ruby rule above it (Figma). */
function Statement({ align, children }: { align: "left" | "right"; children: React.ReactNode }) {
  return (
    <div className={cn("max-w-[52rem]", align === "right" && "ml-auto sm:text-right")}>
      <span aria-hidden="true" data-reveal className={cn("block h-2 w-[4.75rem] rounded-md bg-ruby", align === "right" && "sm:ml-auto")} />
      {children}
    </div>
  );
}

function PhotoFrame({ photo, className }: { photo: Photo; className?: string }) {
  return (
    <figure
      data-reveal="clip"
      className={cn("img-zoom relative overflow-hidden rounded-[6px] shadow-[0_30px_60px_-30px_rgb(26_10_12/0.45)]", className)}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        placeholder="blur"
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="object-cover"
        style={{ objectPosition: photo.position ?? "50% 50%" }}
      />
    </figure>
  );
}

/**
 * Platforms panel (Technology Partnerships). Figma shows brand logos here; logos need
 * each owner's written permission, so the platforms are named in text instead.
 */
function Technologies({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="relative isolate py-6">
      <div aria-hidden="true" className="bg-rings absolute top-1/2 left-1/2 -z-10 size-[30rem] -translate-1/2" />
      <h3 data-reveal className="text-center text-[1.25rem] text-rich-crimson sm:text-[1.5rem]">
        {title}
      </h3>
      <ul
        data-stagger
        className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[6px] border border-champagne bg-champagne shadow-[var(--shadow-card)] sm:grid-cols-4"
      >
        {items.map((name) => (
          <li key={name} className="flex min-h-20 items-center justify-center bg-white px-3 text-center text-[0.9375rem] font-semibold text-obsidian">
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Approach({ approach }: { approach: NonNullable<ServiceDetail["approach"]> }) {
  const heading = (
    <SectionHeading
      size="lg"
      id="approach-title"
      overline="How we work"
      title={<>Our <Accent>approach</Accent></>}
      intro={approach.intro}
      align={approach.layout === "center" ? "center" : "left"}
    />
  );
  const card = (
    <div
      data-reveal="scale"
      data-spotlight=""
      className={cn(
        "surface-dark relative isolate overflow-hidden rounded-[12px] p-8 sm:p-12 lg:p-16",
        approach.tone === "ruby" ? "bg-deep-ruby" : "bg-midnight",
      )}
    >
      <div aria-hidden="true" className="absolute -top-20 -left-10 -z-10 size-72 rotate-[24deg] rounded-[48px] border border-white/10" />
      <div aria-hidden="true" className="absolute -right-16 -bottom-40 -z-10 size-96 -rotate-12 rounded-[64px] border border-white/10" />
      <p className="max-w-4xl text-[1.25rem] leading-[1.5] text-white sm:text-[1.625rem]">{approach.text}</p>
    </div>
  );
  return (
    <Section className="bg-transparent pt-4 sm:pt-6 lg:pt-8" aria-labelledby="approach-title">
      {approach.layout === "side" ? (
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">{heading}</div>
          <div className="lg:col-span-7">{card}</div>
        </div>
      ) : (
        <>
          {heading}
          <div className="mt-10">{card}</div>
        </>
      )}
    </Section>
  );
}

/** One group open at a time (shared `name`), first open by default. */
function Included({ groups }: { groups: ServiceDetail["included"]["groups"] }) {
  return (
    <div data-stagger className="border-t border-steel/20">
      {groups.map((group, i) => (
        <details key={group.title} name="included" className="acc group border-b border-steel/20" open={i === 0}>
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-6 py-6 focus-visible:outline-offset-4">
            <div className="min-w-0">
              <h3 className="font-display text-[1.625rem] leading-tight text-steel transition-colors duration-300 group-open:text-ruby group-hover:text-ruby sm:text-[2.25rem]">
                {group.title}
              </h3>
              {group.description ? <p className="mt-2 max-w-xl text-steel">{group.description}</p> : null}
            </div>
            <span className="acc-chevron flex size-10 shrink-0 items-center justify-center rounded-full border border-steel/25 text-ruby transition-colors group-hover:border-ruby">
              <CaretDown size={18} aria-hidden="true" />
            </span>
          </summary>
          <ul className="acc-body grid gap-x-8 gap-y-3 pb-7 sm:grid-cols-2">
            {(group.items.length ? group.items : ["Details for this area are being finalised."]).map((item) => (
              <li key={item} className="flex gap-3 text-steel">
                <CheckCircle size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-rich-crimson" />
                {item}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}

interface CaseCardData {
  title: string;
  summary: string;
  outcomes: { value: string; label: string }[];
  photo: Photo;
  href?: string;
  tag?: string;
}

/** Dark case-study card with the photograph on the right (Figma). */
function CaseCard({ data }: { data: CaseCardData }) {
  return (
    <article data-reveal="scale" className="surface-dark group mt-10 grid overflow-hidden rounded-[12px] bg-obsidian lg:grid-cols-2">
      <div className="p-8 sm:p-12">
        {data.tag ? <span className="rounded-full bg-white/10 px-3 py-1 text-caption font-medium text-white">{data.tag}</span> : null}
        <h3 className={cn("font-display text-[1.75rem] leading-[1.15] text-white sm:text-[2.5rem]", data.tag && "mt-5")}>{data.title}</h3>
        <p className="mt-4 text-[#e0d5d5]">{data.summary}</p>
        <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
          {data.outcomes.map((o) => (
            <div key={o.label} className="flex flex-col-reverse">
              <dt className="mt-2 text-caption text-[#e0d5d5]">{o.label}</dt>
              <dd className="font-display text-[2.25rem] leading-none text-white">{o.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 flex flex-wrap gap-3">
          {data.href ? (
            <ButtonLink href={data.href} variant="crimson" size="sm">
              See case study<span className="sr-only">: {data.title}</span>
            </ButtonLink>
          ) : null}
          <ButtonLink href="/case-studies" variant="onDark" size="sm" className="text-rich-crimson [--btn-fill:var(--color-white)]">
            View all case studies
          </ButtonLink>
        </div>
      </div>
      <div className="img-zoom relative min-h-72 overflow-hidden">
        <Image
          src={data.photo.src}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
          style={{ objectPosition: data.photo.position ?? "50% 50%" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-obsidian),transparent_35%)] lg:bg-[linear-gradient(90deg,var(--color-obsidian),transparent_45%)]"
        />
      </div>
    </article>
  );
}
