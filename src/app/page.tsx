import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { FeatureIcon } from "@/components/ui/icon";
import { PlaceholderBlock, PlaceholderTag } from "@/components/ui/placeholder";
import { ArticleCard, IndustryCard, SolutionCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd, organizationJsonLd } from "@/components/seo/json-ld";
import { solutions } from "@/content/solutions";
import { launchIndustries, laterIndustries } from "@/content/industries";
import { articles, caseStudies, partners, products } from "@/content/collections";
import { site } from "@/content/site";
import { getArmName } from "@/content/solutions";
import { getIndustryName } from "@/content/industries";
import { showPlaceholders, visible } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Full-Spectrum ICT Solutions",
    description:
      "Rubion Technologies delivers enterprise IT consulting, government technology, cybersecurity and cloud, technology distribution and ICT training for organisations in Nigeria.",
    path: "/",
  }),
  title: { absolute: "Rubion Technologies | Full-Spectrum ICT Solutions" },
};

/** Value proposition strip (PRD §3.1). Describes the offer; makes no performance claims. */
const valueProps = [
  { icon: "cube", text: "Six service arms under one accountable partner" },
  { icon: "buildings", text: "Built for enterprises, government and institutions" },
  { icon: "shield", text: "Security considered from the first conversation" },
  { icon: "graduation", text: "Skills transfer so your team can run what we build" },
] as const;

export default function HomePage() {
  const featured = visible(caseStudies).find((c) => c.featured);
  const latest = [...visible(articles)].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3);
  const liveProducts = visible(products).filter((p) => p.lifecycle !== "coming-soon");
  const approvedPartners = visible(partners);

  return (
    <>
      <JsonLd data={organizationJsonLd()} />

      {/* 1 — Hero */}
      <section className="relative overflow-hidden bg-pearl">
        <div className="container-page grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <p className="mb-4 text-overline font-semibold tracking-[0.12em] text-ruby uppercase">
              Rubion Technologies
            </p>
            <h1 className="font-display text-display text-obsidian">
              Technology that helps organisations work better, safer and at scale
            </h1>
            <p className="mt-6 max-w-2xl text-lead text-steel">
              Rubion is a full-spectrum ICT partner for enterprises, government and institutions — from strategy and
              secure infrastructure to the equipment, platforms and skills that keep them running.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact#consulting">Request a Consulting Engagement</ButtonLink>
              <ButtonLink href="/solutions" variant="secondary">
                Explore Solutions
              </ButtonLink>
            </div>
          </div>
          <div className="hidden justify-center lg:col-span-5 lg:flex">
            <div className="relative flex aspect-square w-full max-w-md items-center justify-center rounded-full bg-[radial-gradient(circle_at_center,var(--color-champagne)_0%,transparent_68%)]">
              <Image
                src="/brand/rubion-gem.svg"
                alt=""
                width={260}
                height={280}
                priority
                className="h-auto w-[58%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Value proposition strip */}
      <section aria-label="What Rubion offers" className="border-y border-mist bg-white">
        <ul className="container-page grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((v) => (
            <li key={v.text} className="flex items-center gap-3 text-charcoal">
              <FeatureIcon name={v.icon} size={32} className="text-ruby" />
              <span className="font-medium">{v.text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3 — Solutions overview */}
      <Section aria-labelledby="solutions-title">
        <SectionHeading
          id="solutions-title"
          overline="Solutions"
          title="Six ways we help organisations use technology well"
          intro="Each service arm can stand alone or combine with the others, so you work with one partner from planning to support."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((arm) => (
            <li key={arm.slug}>
              <SolutionCard arm={arm} />
            </li>
          ))}
        </ul>
      </Section>

      {/* 4 — Why Rubion: approved core values (Brand Guideline p2) */}
      <section aria-labelledby="why-title" className="relative isolate overflow-hidden bg-obsidian surface-dark">
        <Image src="/brand/bg-glow.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-70" />
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <SectionHeading
            id="why-title"
            dark
            overline="Why Rubion"
            title="Engineered excellence, built on five values"
            intro={site.nameOrigin}
          />
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {site.values.map((v) => (
              <li key={v.name}>
                <FeatureIcon name={v.icon} size={36} className="text-rose-facet" />
                <h3 className="mt-4 text-h3 font-semibold text-pearl">{v.name}</h3>
                <p className="mt-2 text-pearl/80">{v.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <ButtonLink href="/about" variant="onDarkOutline">
              About Rubion
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 5 — Featured case study */}
      {featured ? (
        <Section aria-labelledby="featured-title">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="mb-3 text-overline font-semibold tracking-[0.12em] text-ruby uppercase">
                Featured case study
              </p>
              <h2 id="featured-title" className="font-display text-h2 text-obsidian">
                {featured.title}
              </h2>
              <p className="mt-3 text-caption text-steel">
                {getIndustryName(featured.industry)} · {getArmName(featured.serviceArm)}
              </p>
              {featured.status === "placeholder" ? <PlaceholderTag className="mt-4" /> : null}
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={`/case-studies/${featured.slug}`} variant="secondary">
                  Read the case study
                </ButtonLink>
                <ButtonLink href="/case-studies" variant="ghost" size="inline" className="min-h-12">
                  View Case Studies <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
            <dl className="grid gap-6 rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-7">
              <div>
                <dt className="text-overline font-semibold tracking-[0.12em] text-steel uppercase">Challenge</dt>
                <dd className="mt-2 text-charcoal">{featured.challenge}</dd>
              </div>
              <div>
                <dt className="text-overline font-semibold tracking-[0.12em] text-steel uppercase">
                  Rubion’s solution
                </dt>
                <dd className="mt-2 text-charcoal">{featured.solution}</dd>
              </div>
              <div>
                <dt className="text-overline font-semibold tracking-[0.12em] text-steel uppercase">Outcome</dt>
                <dd className="mt-2 grid gap-3 sm:grid-cols-2">
                  {featured.outcomes.map((o, i) => (
                    <p key={i} className="border-l-[3px] border-ruby pl-3">
                      <span className="block font-display text-h3 text-obsidian">{o.value}</span>
                      <span className="text-steel">{o.label}</span>
                    </p>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </Section>
      ) : null}

      {/* 6 — Products and platforms */}
      <section aria-labelledby="products-title" className="bg-midnight surface-dark">
        <div className="container-page grid gap-8 py-14 sm:py-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="mb-3 text-overline font-semibold tracking-[0.12em] text-champagne uppercase">
              Products & Platforms
            </p>
            <h2 id="products-title" className="font-display text-h2 text-pearl">
              {liveProducts.length ? "Rubion platforms" : "Rubion platforms — more information coming soon"}
            </h2>
            <p className="mt-4 max-w-2xl text-lead text-pearl/85">
              Rubion is developing proprietary software platforms for the organisations it serves. Register your
              interest and we will tell you when they are available.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <ButtonLink href="/products#interest" variant="onDark">
              Register interest
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 7 — Industries */}
      <Section tone="mist" aria-labelledby="industries-title">
        <SectionHeading
          id="industries-title"
          overline="Industries"
          title="Focused on sectors where technology carries real responsibility"
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {launchIndustries.map((industry) => (
            <li key={industry.slug}>
              <IndustryCard industry={industry} />
            </li>
          ))}
        </ul>
        <p className="mt-8 text-steel">
          Also working towards: {laterIndustries.map((i) => i.name).join(", ")}.{" "}
          <Link href="/industries" className="font-semibold text-ruby underline-offset-4 hover:underline">
            All industries
          </Link>
        </p>
      </Section>

      {/* 8 — Training */}
      <Section aria-labelledby="training-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              id="training-title"
              overline="Training & capacity building"
              title="Skills that make technology investments last"
              intro="Professional ICT courses, corporate programmes, government capacity building and certification preparation — delivered in person, virtually or both."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/training" variant="secondary">
                Explore training
              </ButtonLink>
              <ButtonLink href="/training#register" variant="ghost" size="inline" className="min-h-12">
                Register for a Programme <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {["Professional ICT", "Corporate", "Government", "Certification Prep"].map((c) => (
              <li
                key={c}
                className="flex items-center gap-3 rounded-[var(--radius-card)] bg-white p-5 font-semibold text-charcoal shadow-[var(--shadow-card)]"
              >
                <FeatureIcon name="graduation" size={28} className="text-ruby" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 9 — Insights */}
      {latest.length ? (
        <Section tone="mist" aria-labelledby="insights-title">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="insights-title" overline="Insights" title="Latest from Rubion" />
            <Link href="/insights" className="font-semibold text-ruby underline-offset-4 hover:underline">
              All insights
            </Link>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {latest.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* 10 — Partners: logos only with written permission (PRD C5) */}
      {approvedPartners.length ? (
        <Section aria-labelledby="partners-title">
          <SectionHeading id="partners-title" overline="Partners" title="Working with trusted technology partners" />
          <ul className="mt-10 flex flex-wrap items-center gap-10">
            {approvedPartners.map((p) => (
              <li key={p.name} className="text-steel">
                {p.logo ? <Image src={p.logo} alt={p.name} width={140} height={56} /> : p.name}
              </li>
            ))}
          </ul>
        </Section>
      ) : showPlaceholders ? (
        <Section aria-labelledby="partners-title">
          <h2 id="partners-title" className="sr-only">
            Partners
          </h2>
          <PlaceholderBlock title="Partner logos">
            Technology partner logos appear here once Rubion has written permission to display them (PRD C5). This
            block is hidden in production builds.
          </PlaceholderBlock>
        </Section>
      ) : null}

      {/* 11 — Final CTA */}
      <CtaBand
        title="Let’s discuss what your organisation needs next"
        text="Tell us about your objectives — an enterprise project, an institutional programme or a partnership — and the right Rubion team will respond."
        primary={{ label: "Request a Consulting Engagement", href: "/contact#consulting" }}
        secondary={{ label: "Become a Channel Partner", href: "/partnerships#inquiry" }}
      />
    </>
  );
}
