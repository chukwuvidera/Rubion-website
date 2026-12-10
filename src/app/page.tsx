import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { FeatureIcon } from "@/components/ui/icon";
import { PlaceholderBlock, PlaceholderTag } from "@/components/ui/placeholder";
import { ArticleCard, IndustryCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { GemMark } from "@/components/brand/gem-mark";
import { Accent, AccentDark, Marquee, ScrubText, SplitWords } from "@/components/motion/text";
import { JsonLd, organizationJsonLd } from "@/components/seo/json-ld";
import { solutions } from "@/content/solutions";
import { launchIndustries, laterIndustries, getIndustryName } from "@/content/industries";
import { articles, caseStudies, partners, products } from "@/content/collections";
import { site } from "@/content/site";
import { getArmName } from "@/content/solutions";
import { showPlaceholders, visible } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";
import { photos } from "@/content/images";
import { servicePages } from "@/content/service-pages";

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

/** Labels floating around the hero gem: the service arms in short form. */
const heroTags = [
  { label: "Consulting", className: "top-[8%] left-[2%]", delay: "1.2s" },
  { label: "Cloud & Security", className: "top-[18%] right-[-4%]", delay: "1.4s" },
  { label: "GovTech", className: "bottom-[24%] left-[-6%]", delay: "1.6s" },
  { label: "Distribution", className: "bottom-[10%] right-[2%]", delay: "1.8s" },
  { label: "Training", className: "top-[52%] right-[-10%]", delay: "2s" },
];

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export default function HomePage() {
  const featured = visible(caseStudies).find((c) => c.featured);
  const latest = [...visible(articles)].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3);
  const liveProducts = visible(products).filter((p) => p.lifecycle !== "coming-soon");
  const approvedPartners = visible(partners);
  const method = solutions[0].methodology.steps;

  return (
    <>
      <JsonLd data={organizationJsonLd()} />

      {/* 1 — Hero ------------------------------------------------------------ */}
      <section className="relative isolate overflow-hidden bg-pearl">
        <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
        <div
          aria-hidden="true"
          className="glow-drift absolute -top-48 -right-32 -z-10 size-[44rem] rounded-full bg-[radial-gradient(circle,rgb(234_62_87/0.22),rgb(242_212_200/0.35)_40%,transparent_70%)] blur-2xl"
        />
        <div className="container-page grid min-h-[calc(100svh-var(--header-height))] items-center gap-12 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <p
              className="load-in mb-8 inline-flex items-center gap-2.5 rounded-full border border-steel/25 bg-white/70 px-4 py-2 text-caption font-medium text-charcoal backdrop-blur"
              style={delay(0)}
            >
              <span aria-hidden="true" className="pulse-dot size-2 rounded-full bg-ruby" />
              Full-spectrum ICT · Enterprise · Government · Institutions
            </p>
            <h1 className="font-display text-[3rem] leading-[1.02] tracking-[-0.01em] text-obsidian sm:text-[4.25rem] xl:text-[5.25rem]">
              <SplitWords mode="load" baseDelay={150}>
                Technology, engineered to <Accent>endure.</Accent>
              </SplitWords>
            </h1>
            <p className="load-in mt-8 max-w-xl text-lead text-steel" style={delay(650)}>
              Rubion is a full-spectrum ICT partner for enterprises, government and institutions — from strategy and
              secure infrastructure to the equipment, platforms and skills that keep them running.
            </p>
            <div className="load-in mt-10 flex flex-wrap gap-3" style={delay(800)}>
              <ButtonLink href="/contact#consulting" arrow data-magnetic="0.3">
                Request a Consulting Engagement
              </ButtonLink>
              <ButtonLink href="/solutions" variant="secondary" data-magnetic="0.3">
                Explore Solutions
              </ButtonLink>
            </div>
          </div>

          <div className="relative hidden lg:col-span-5 lg:block" aria-hidden="true">
            <div data-mouse-parallax="-28" className="relative mx-auto w-full max-w-[26rem]">
              <div className="absolute inset-[-18%] -z-10 rounded-full bg-[radial-gradient(circle,rgb(196_30_58/0.18),transparent_62%)]" />
              <div className="bob" style={{ "--delay": "2s" } as React.CSSProperties}>
                <GemMark assemble shine className="drop-shadow-[0_40px_40px_rgb(108_13_25/0.35)]" />
              </div>
            </div>
            {heroTags.map((t) => (
              <span key={t.label} data-mouse-parallax="14" className={`absolute ${t.className}`}>
                <span
                  className="tag-in block rounded-full border border-steel/20 bg-white/85 px-3.5 py-1.5 text-caption font-medium text-charcoal shadow-[var(--shadow-card)] backdrop-blur"
                  style={{ "--delay": t.delay } as React.CSSProperties}
                >
                  {t.label}
                </span>
              </span>
            ))}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="load-in absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-overline tracking-[0.2em] text-steel uppercase lg:flex"
          style={delay(1400)}
        >
          Scroll
          <span className="scroll-cue relative block h-12 w-px overflow-hidden bg-steel/20 text-ruby" />
        </div>
      </section>

      {/* 2 — Service marquee ---------------------------------------------------- */}
      <section aria-label="Rubion service arms" className="bg-ruby py-5 text-white">
        <Marquee
          items={solutions.map((s) => s.shortName)}
          itemClassName="font-display text-[1.75rem] italic"
          separator={
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-white/70">
              <path d="M8 0 16 8 8 16 0 8Z" />
            </svg>
          }
        />
      </section>

      {/* 3 — Statement (scroll-scrubbed) + value props ------------------------- */}
      <Section aria-label="About Rubion in brief" className="lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <p data-reveal="fade" className="inline-flex h-fit items-center gap-3 text-overline font-semibold tracking-[0.12em] text-ruby uppercase lg:col-span-3">
            <span aria-hidden="true" className="h-px w-8 bg-ruby/70" />
            Who we are
          </p>
          <div className="lg:col-span-9">
            <ScrubText
              text={site.description}
              className="font-display text-[1.75rem] leading-[1.25] text-obsidian sm:text-[2.5rem] lg:text-[2.875rem]"
            />
            <ul data-stagger className="mt-16 grid gap-x-8 gap-y-6 border-t border-steel/15 pt-10 sm:grid-cols-2">
              {valueProps.map((v) => (
                <li key={v.text} className="group flex items-start gap-4 text-charcoal">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white shadow-[var(--shadow-card)] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
                    <FeatureIcon name={v.icon} size={24} className="text-ruby" />
                  </span>
                  <span className="pt-2 font-medium">{v.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 3b — Landscape band (owner's Figma photography) --------------------------- */}
      <div className="bg-pearl pb-20 sm:pb-28">
        <div className="container-page">
          <figure data-reveal="clip" className="relative h-[20rem] overflow-hidden rounded-[16px] sm:h-[28rem] lg:h-[36rem]">
            <div className="absolute inset-x-0 -top-[14%] -bottom-[14%]" data-parallax="-0.14">
              <Image
                src={photos.coast.src}
                alt={photos.coast.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1400px) 1312px, 100vw"
                className="object-cover"
                style={{ objectPosition: photos.coast.position }}
              />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgb(26_10_12/0.55),transparent_45%)]" />
            <figcaption className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-4 sm:right-8 sm:bottom-8 sm:left-8">
              <span className="max-w-md font-display text-[1.5rem] leading-tight text-pearl sm:text-[2rem]">
                Technology shaped around the environments it serves.
              </span>
              <span className="rounded-full border border-pearl/40 bg-obsidian/40 px-4 py-2 font-mono text-[0.75rem] tracking-[0.14em] text-pearl uppercase backdrop-blur-md">
                Precision · Trust · Impact
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* 4 — Solutions (dark, spotlight cards) ------------------------------------ */}
      <section aria-labelledby="solutions-title" className="relative isolate overflow-hidden bg-obsidian surface-dark">
        <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10" />
        <div
          aria-hidden="true"
          className="glow-drift absolute -bottom-64 -left-40 -z-10 size-[48rem] rounded-full bg-[radial-gradient(circle,rgb(196_30_58/0.28),transparent_65%)] blur-3xl"
        />
        <div className="container-page py-20 sm:py-28">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p data-reveal="fade" className="mb-4 inline-flex items-center gap-3 text-overline font-semibold tracking-[0.12em] text-champagne uppercase">
                <span aria-hidden="true" className="h-px w-8 bg-champagne/70" />
                Solutions
              </p>
              <h2 id="solutions-title" className="font-display text-[2.5rem] leading-[1.05] text-pearl sm:text-[3.5rem]">
                <SplitWords>
                  Everything your technology needs, <AccentDark>under one roof.</AccentDark>
                </SplitWords>
              </h2>
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-lead text-pearl/80">
                Six service arms that work alone or together — so you plan, secure, equip, skill and run with one
                accountable partner.
              </p>
              <ButtonLink href="/solutions" variant="onDarkOutline" size="sm" arrow className="mt-6">
                All solutions
              </ButtonLink>
            </div>
          </div>

          <ul data-stagger className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-pearl/10 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((arm, i) => (
              <li key={arm.slug} className="bg-obsidian">
                <div
                  data-spotlight=""
                  className="group relative isolate flex h-full flex-col overflow-hidden p-8 [--spot:rgb(234_62_87/0.16)] sm:p-10"
                >
                  <Image
                    src={photos[servicePages[arm.slug]?.images.hero ?? "staircase"].src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="-z-10 scale-110 object-cover opacity-0 transition-[opacity,transform] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-25 group-focus-within:opacity-25"
                  />
                  <div className="flex items-start justify-between">
                    <FeatureIcon
                      name={arm.icon}
                      size={44}
                      className="text-rose-facet transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-110"
                    />
                    <span className="font-mono text-caption text-pearl/50">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-8 text-h3 font-semibold text-pearl">
                    <Link
                      href={arm.href}
                      className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-[-4px] focus-visible:after:outline-pearl"
                    >
                      {arm.shortName}
                    </Link>
                  </h3>
                  <p className="mt-3 text-pearl/70">{arm.summary}</p>
                  <span
                    aria-hidden="true"
                    className="mt-auto inline-flex size-11 items-center justify-center self-end rounded-full border border-pearl/20 pt-0 text-pearl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:border-rose-facet group-hover:bg-rose-facet"
                    style={{ marginTop: "2rem" }}
                  >
                    <ArrowUpRight size={18} weight="bold" />
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 — Why Rubion: approved core values (Brand Guideline p2) ------------- */}
      <Section aria-labelledby="why-title" className="lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                id="why-title"
                overline="Why Rubion"
                title={
                  <>
                    Formed under pressure. <Accent>Refined</Accent> into brilliance.
                  </>
                }
                intro={site.nameOrigin}
              />
              <div data-reveal className="mt-8">
                <ButtonLink href="/about" variant="secondary" arrow>
                  About Rubion
                </ButtonLink>
              </div>
            </div>
          </div>
          <ol data-stagger className="lg:col-span-7">
            {site.values.map((v, i) => (
              <li key={v.name} className="group relative border-t border-steel/15 py-8 last:border-b">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-px w-0 bg-ruby transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full"
                />
                <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 sm:grid-cols-[4rem_12rem_1fr] sm:items-baseline">
                  <span className="font-mono text-caption text-ruby">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-[1.75rem] leading-tight text-obsidian transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                    {v.name}
                  </h3>
                  <p className="col-start-2 text-steel sm:col-start-3">{v.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 6 — Featured case study -------------------------------------------------- */}
      {featured ? (
        <Section tone="mist" aria-labelledby="featured-title">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p data-reveal="fade" className="mb-3 inline-flex items-center gap-3 text-overline font-semibold tracking-[0.12em] text-ruby uppercase">
                <span aria-hidden="true" className="h-px w-8 bg-ruby/70" />
                Featured case study
              </p>
              <h2 id="featured-title" className="font-display text-h2 text-obsidian sm:text-[2.25rem] sm:leading-[1.15]">
                <SplitWords>{featured.title}</SplitWords>
              </h2>
              <p data-reveal className="mt-3 text-caption text-steel">
                {getIndustryName(featured.industry)} · {getArmName(featured.serviceArm)}
              </p>
              {featured.status === "placeholder" ? <PlaceholderTag className="mt-4" /> : null}
              <div data-reveal className="mt-8 flex flex-wrap items-center gap-5">
                <ButtonLink href={`/case-studies/${featured.slug}`} variant="secondary" arrow>
                  Read the case study
                </ButtonLink>
                <ButtonLink href="/case-studies" variant="ghost" size="inline" className="min-h-12">
                  View Case Studies
                </ButtonLink>
              </div>
            </div>
            <div data-reveal="scale" className="lg:col-span-7">
            <figure className="img-zoom relative aspect-[16/9] overflow-hidden rounded-[12px]">
              <Image
                src={photos.poleCamera.src}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
                style={{ objectPosition: "50% 30%" }}
              />
            </figure>
            <dl
              data-tilt="3"
              className="relative mx-4 -mt-24 grid gap-6 rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card-hover)] sm:mx-8 sm:p-10"
            >
              <div>
                <dt className="text-overline font-semibold tracking-[0.12em] text-steel uppercase">Challenge</dt>
                <dd className="mt-2 text-charcoal">{featured.challenge}</dd>
              </div>
              <div>
                <dt className="text-overline font-semibold tracking-[0.12em] text-steel uppercase">Rubion’s solution</dt>
                <dd className="mt-2 text-charcoal">{featured.solution}</dd>
              </div>
              <div>
                <dt className="text-overline font-semibold tracking-[0.12em] text-steel uppercase">Outcome</dt>
                <dd className="mt-2 grid gap-3 sm:grid-cols-2">
                  {featured.outcomes.map((o, i) => (
                    <p key={i} className="border-l-[3px] border-ruby pl-3">
                      <span className="block font-display text-h2 text-obsidian">{o.value}</span>
                      <span className="text-steel">{o.label}</span>
                    </p>
                  ))}
                </dd>
              </div>
            </dl>
            </div>
          </div>
        </Section>
      ) : null}

      {/* 7 — How we work ------------------------------------------------------------ */}
      <Section aria-labelledby="process-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="process-title"
            className="lg:col-span-7"
            overline="How we work"
            title={
              <>
                A clear process, <Accent>delivered properly.</Accent>
              </>
            }
          />
          <p data-reveal className="text-lead text-steel lg:col-span-5">
            Staged delivery with sign-off at every milestone, so you always know where your project stands.
          </p>
        </div>
        <ol data-stagger className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {method.map((step, i) => (
            <li key={step.title} className="group relative border-t-2 border-steel/15 pt-6">
              <span
                aria-hidden="true"
                className="absolute -top-0.5 left-0 h-0.5 w-10 bg-ruby transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full"
              />
              <span className="font-display text-[3.5rem] leading-none text-ruby/90 italic">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-h3 font-semibold text-obsidian">{step.title}</h3>
              <p className="mt-2 text-steel">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 8 — Products and platforms ----------------------------------------------- */}
      <section aria-labelledby="products-title" className="relative isolate overflow-hidden bg-midnight surface-dark">
        <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10" />
        <div
          aria-hidden="true"
          data-parallax="0.12"
          className="absolute top-1/2 right-[6%] -z-10 hidden w-56 -translate-y-1/2 opacity-30 lg:block"
        >
          <GemMark />
        </div>
        <div className="container-page grid gap-8 py-20 sm:py-24 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p data-reveal="fade" className="mb-4 inline-flex items-center gap-3 text-overline font-semibold tracking-[0.12em] text-champagne uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-champagne/70" />
              Products & Platforms
            </p>
            <h2 id="products-title" className="font-display text-[2.25rem] leading-[1.1] text-pearl sm:text-[3rem]">
              <SplitWords>
                {liveProducts.length ? "Rubion platforms" : "Rubion platforms — "}
                {liveProducts.length ? null : <AccentDark>coming soon.</AccentDark>}
              </SplitWords>
            </h2>
            <p data-reveal className="mt-5 max-w-2xl text-lead text-pearl/80">
              Rubion is developing proprietary software platforms for the organisations it serves. Register your
              interest and we will tell you when they are available.
            </p>
          </div>
          <div data-reveal className="lg:col-span-4 lg:text-right">
            <ButtonLink href="/products#interest" variant="onDark" arrow data-magnetic="0.3">
              Register interest
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 9 — Industries ------------------------------------------------------------- */}
      <Section tone="mist" aria-labelledby="industries-title">
        <SectionHeading
          id="industries-title"
          overline="Industries"
          title={
            <>
              Focused on sectors where technology carries <Accent>real responsibility.</Accent>
            </>
          }
        />
        <ul data-stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {launchIndustries.map((industry) => (
            <li key={industry.slug}>
              <IndustryCard industry={industry} />
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-8 text-steel">
          Also working towards: {laterIndustries.map((i) => i.name).join(", ")}.{" "}
          <Link href="/industries" className="link-fx font-semibold text-ruby">
            All industries
          </Link>
        </p>
      </Section>

      {/* 10 — Training ----------------------------------------------------------------- */}
      <Section aria-labelledby="training-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              id="training-title"
              overline="Training & capacity building"
              title={
                <>
                  Skills that make technology <Accent>investments last.</Accent>
                </>
              }
              intro="Professional ICT courses, corporate programmes, government capacity building and certification preparation — delivered in person, virtually or both."
            />
            <div data-reveal className="mt-8 flex flex-wrap items-center gap-5">
              <ButtonLink href="/training" variant="secondary" arrow>
                Explore training
              </ButtonLink>
              <ButtonLink href="/training#register" variant="ghost" size="inline" className="min-h-12">
                Register for a Programme
              </ButtonLink>
            </div>
          </div>
          <ul data-stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {["Professional ICT", "Corporate", "Government", "Certification Prep"].map((c) => (
              <li
                key={c}
                data-spotlight=""
                className="group relative flex items-center gap-3 rounded-[var(--radius-card)] bg-white p-5 font-semibold text-charcoal shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
              >
                <FeatureIcon name="graduation" size={28} className="text-ruby transition-transform duration-500 group-hover:-rotate-12" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 11 — Insights ------------------------------------------------------------------ */}
      {latest.length ? (
        <Section tone="mist" aria-labelledby="insights-title">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="insights-title"
              overline="Insights"
              title={
                <>
                  Latest <Accent>from Rubion.</Accent>
                </>
              }
            />
            <ButtonLink href="/insights" variant="ghost" size="inline" className="min-h-11" data-reveal>
              All insights
            </ButtonLink>
          </div>
          <ul data-stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {latest.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* 12 — Partners: logos only with written permission (PRD C5) -------------- */}
      {approvedPartners.length ? (
        <Section aria-labelledby="partners-title">
          <SectionHeading id="partners-title" overline="Partners" title="Working with trusted technology partners" />
          <ul data-stagger className="mt-10 flex flex-wrap items-center gap-10">
            {approvedPartners.map((p) => (
              <li key={p.name} className="text-steel grayscale transition hover:grayscale-0">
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

      {/* 13 — Final CTA -------------------------------------------------------------------- */}
      <CtaBand
        image={photos.mountains}
        title={
          <>
            Have a technology challenge? <AccentDark>Let’s solve it.</AccentDark>
          </>
        }
        text="Tell us about your objectives — an enterprise project, an institutional programme or a partnership — and the right Rubion team will respond."
        primary={{ label: "Request a Consulting Engagement", href: "/contact#consulting" }}
        secondary={{ label: "Become a Channel Partner", href: "/partnerships#inquiry" }}
      />
    </>
  );
}
