import Image from "next/image";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { LeadForm } from "@/components/forms/lead-form";
import { HomeCarousel } from "@/components/sections/home-carousel";
import { SplitWords } from "@/components/motion/text";
import { JsonLd, organizationJsonLd } from "@/components/seo/json-ld";
import {
  homeCaseStudies,
  homeCta,
  homeFigures,
  homeHero,
  homeServices,
  homeSubtitle,
  precisionCards,
  type HomeService,
} from "@/content/home";
import { photos } from "@/content/images";
import { solutionPages } from "@/content/solutions";
import { ENGAGEMENT_HREF } from "@/lib/engagement";
import { visible } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Full-Spectrum ICT Solutions",
    description:
      "Rubion Technologies delivers enterprise IT consulting, government technology, cybersecurity and cloud, technology distribution and ICT training for organisations in Nigeria.",
    path: "/",
  }),
  title: { absolute: "Rubion Technologies | Full-Spectrum ICT Solutions" },
};

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

/**
 * Home page, built from the owner's Figma file (Homepage frame 267:15635, December 2026).
 * Layout and colours follow Figma; headings use the brand's DM Serif Display (owner, 2026-12-11).
 * Copy lives in src/content/home.ts.
 */
export default function HomePage() {
  // The four Figma services are placeholder copy. Without placeholders, the confirmed service arms stand in.
  const figmaServices = visible(homeServices);
  const services: HomeService[] = figmaServices.length
    ? figmaServices
    : solutionPages.slice(0, 4).map((s) => ({
        eyebrow: "Solutions",
        title: s.shortName,
        text: s.summary,
        href: s.href,
        photo: photos.tree,
        status: "draft",
      }));
  const figures = visible([homeFigures])[0];
  const featured = visible([homeCaseStudies.featured])[0];
  const moreWork = visible(homeCaseStudies.more);

  return (
    <>
      <JsonLd data={organizationJsonLd()} />

      {/* Hero ------------------------------------------------------------------ */}
      <section className="relative isolate flex min-h-[40rem] flex-col overflow-hidden bg-obsidian lg:min-h-[calc(100svh-var(--header-height))]">
        <Image
          src={photos.mountains.src}
          alt=""
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          className="hero-zoom -z-20 object-cover"
          style={{ objectPosition: photos.mountains.position }}
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-deep-ruby/15" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-obsidian/50 via-obsidian/35 to-obsidian/60" />

        <div className="container-page flex flex-1 flex-col items-center justify-center py-20 text-center surface-dark">
          <h1 className="max-w-[59rem] font-display text-[2.75rem] leading-[1.08] text-white sm:text-[3.75rem] lg:text-[4.5rem] lg:leading-[5rem]">
            <SplitWords mode="load" baseDelay={150}>
              {homeHero.title}
            </SplitWords>
          </h1>
          <p className="load-in mt-6 max-w-[40rem] text-[1.125rem] leading-[1.6] text-white sm:text-[1.25rem] sm:leading-8" style={delay(550)}>
            {homeHero.intro}
          </p>
          <div className="load-in mt-10 flex flex-wrap justify-center gap-4" style={delay(750)}>
            <ButtonLink href={ENGAGEMENT_HREF} variant="crimson" data-magnetic="0.2">
              Start a Project
            </ButtonLink>
            <ButtonLink href="/solutions" variant="onDark" className="text-rich-crimson" data-magnetic="0.2">
              Explore Solutions
            </ButtonLink>
          </div>
        </div>

        <p className="load-in border-t border-white/10 bg-pearl/12 px-4 py-4 text-center text-body text-white backdrop-blur-sm" style={delay(950)}>
          {homeHero.strip}
        </p>
      </section>

      {/* Precision, landscape and services share one soft rose wash ------------- */}
      <div className="relative isolate overflow-hidden bg-pearl">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(50%_28%_at_82%_42%,rgb(234_62_87/0.24),transparent_72%),radial-gradient(55%_24%_at_68%_64%,rgb(234_62_87/0.22),transparent_72%)]"
        />

        {/* Precision */}
        <section aria-labelledby="precision-title" className="container-page pt-24 lg:pt-[7.5rem]">
          <HomeHeading
            id="precision-title"
            overline="Precision"
            title={
              <>
                Meet your <Em>enterprise expert</Em>
              </>
            }
            intro={homeSubtitle}
          />
          <ul data-stagger className="mx-auto mt-14 grid max-w-[65rem] gap-6 md:grid-cols-3 lg:gap-10">
            {precisionCards.map((card, i) => (
              <li
                key={card.title}
                style={{ "--d": i } as React.CSSProperties}
                className={cn(
                  "card-rings relative isolate min-h-[13.5rem] overflow-hidden rounded-[var(--radius-button)] p-8 shadow-[0_4px_16px_rgb(0_0_0/0.05)]",
                  card.tone === "ruby" && "bg-ruby text-white [--ring:rgb(255_255_255/0.16)]",
                  card.tone === "champagne" && "border border-rose-facet bg-champagne text-steel [--ring:rgb(196_30_58/0.12)]",
                  card.tone === "rose-gold" && "border border-rose-facet bg-rose-gold text-obsidian [--ring:rgb(255_255_255/0.2)]",
                )}
              >
                <h3 className={cn("text-[1.5rem] leading-tight font-medium", card.tone === "ruby" ? "text-white" : "text-obsidian")}>
                  {card.title}
                </h3>
                <p className="mt-6">{card.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Landscape */}
        <div className="container-page mt-20 lg:mt-24">
          <div data-reveal="clip" className="relative mx-auto aspect-[1232/638] max-w-[77rem] overflow-hidden rounded-[var(--radius-button)]">
            <Image
              src={photos.coast.src}
              alt={photos.coast.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 1280px) 1232px, 100vw"
              className="object-cover"
              style={{ objectPosition: photos.coast.position }}
            />
          </div>
        </div>

        {/* What we do */}
        <section aria-labelledby="services-title" className="container-page py-24 lg:py-[7.5rem]">
          <HomeHeading
            id="services-title"
            overline="What we do"
            title={
              <>
                What <Em>we are good</Em> at
              </>
            }
            intro={homeSubtitle}
          />
          <ul data-stagger className="mx-auto mt-14 grid max-w-[77rem] gap-8 md:grid-cols-2">
            {services.map((s, i) => (
              <li
                key={s.title}
                style={{ "--d": i } as React.CSSProperties}
                className="group flex flex-col overflow-hidden rounded-[var(--radius-button)] border border-rose-gold bg-pearl shadow-[0_4px_16px_rgb(0_0_0/0.05)] transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="img-zoom relative h-40 overflow-hidden sm:h-[13.3rem]">
                  {/* The Figma file shows the same tree canopy on all four cards. */}
                  <Image src={photos.tree.src} alt="" fill placeholder="blur" sizes="(min-width: 768px) 600px, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col gap-10 px-6 pt-10 pb-8 sm:px-8">
                  <div>
                    <p className="text-[1.125rem] font-medium text-obsidian">{s.eyebrow}</p>
                    <h3 className="mt-2 text-[2rem] leading-[1.15] tracking-[-0.04em] text-obsidian sm:text-[2.25rem] xl:text-[2.5rem]">{s.title}</h3>
                    <p className="mt-8 text-steel">{s.text}</p>
                  </div>
                  <ButtonLink href={s.href} variant="crimson" className="mt-auto self-start">
                    Explore<span className="sr-only"> {s.title}</span>
                  </ButtonLink>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Rubion Figures (Figma sample numbers: placeholder) --------------------- */}
      {figures ? (
        <section aria-labelledby="figures-title" className="bg-mist py-24 lg:py-[7.5rem]">
          <div className="container-page">
            <HomeHeading
              id="figures-title"
              overline="Success story"
              title={
                <>
                  Rubion{" "}
                  <span className="bg-linear-to-r from-ruby via-rich-crimson to-deep-ruby bg-clip-text text-transparent">Figures</span>
                </>
              }
              intro={figures.text}
            />
            <ul data-stagger className="mx-auto mt-14 grid max-w-[77rem] gap-[1.875rem] sm:grid-cols-2 lg:grid-cols-4">
              {figures.stats.map((stat, i) => (
                <li
                  key={stat.label}
                  style={{ "--d": i } as React.CSSProperties}
                  className="relative isolate overflow-hidden rounded-[var(--radius-button)] border border-champagne bg-rich-crimson p-8 text-white"
                >
                  <Squares className="-top-10 -right-12 -z-10 size-56" />
                  <p className="text-[2.5rem] leading-[3.75rem] font-medium">{stat.value}</p>
                  <p className="text-[0.9375rem]">{stat.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Latest blogs and articles --------------------------------------------- */}
      {figmaServices.length ? (
        <section aria-labelledby="insights-title" className="relative isolate overflow-hidden bg-midnight py-24 surface-dark lg:py-[7.5rem]">
          <Squares className="top-16 -left-56 -z-10 size-[46rem] opacity-30" />
          <Squares className="-right-40 bottom-0 -z-10 size-[34rem] opacity-20" />
          <div className="container-page">
            <HomeHeading id="insights-title" overline="Insights" title="Latest blogs and articles." intro={homeSubtitle} dark />
            <div className="mt-10">
              <HomeCarousel label="Latest blogs and articles" seeMoreHref="/insights">
                {figmaServices.map((s, i) => (
                  <li
                    key={s.title}
                    className={cn(
                      "group relative isolate flex h-[24rem] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[var(--radius-button)] border border-champagne/50 p-8 shadow-[0_4px_16px_rgb(0_0_0/0.05)]",
                      i === 0 ? "w-[85vw] sm:w-[37rem]" : "w-[78vw] sm:w-[18rem]",
                    )}
                  >
                    <div className="img-zoom absolute inset-0 -z-10">
                      <Image
                        src={s.photo.src}
                        alt=""
                        fill
                        sizes={i === 0 ? "600px" : "300px"}
                        className="object-cover"
                        style={{ objectPosition: s.photo.position }}
                      />
                    </div>
                    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-obsidian/70 via-obsidian/45 to-obsidian/75" />
                    {i === 0 ? (
                      <div>
                        <p className="text-[1.125rem] font-medium text-white">{s.eyebrow}</p>
                        <h3 className="mt-2 text-[2rem] leading-[1.15] tracking-[-0.04em] text-white sm:text-[2.5rem]">{s.title}</h3>
                        <p className="mt-8 text-white">{s.text}</p>
                      </div>
                    ) : (
                      <div>
                        <Image src="/brand/rubion-gem.svg" alt="" width={44} height={47} className="h-[47px] w-11" />
                        <h3 className="mt-4 text-[1.75rem] leading-[1.15] font-medium text-white sm:text-[2rem]">{s.title}</h3>
                        <p className="mt-4 text-white">{s.text}</p>
                      </div>
                    )}
                    <ButtonLink href={s.href} variant="onDark" className="self-start">
                      Explore<span className="sr-only"> {s.title}</span>
                    </ButtonLink>
                  </li>
                ))}
              </HomeCarousel>
            </div>
          </div>
        </section>
      ) : null}

      {/* What we've built (Figma template cards: placeholder) ------------------ */}
      {featured ? (
        <section aria-labelledby="work-title" className="relative isolate overflow-hidden bg-pearl pt-24 lg:pt-[7.5rem]">
          <div aria-hidden="true" className="bg-topo absolute inset-0 -z-10" />
          <div className="container-page">
            <div className="mx-auto max-w-[66rem]">
              <div data-reveal className="grid items-end gap-6 lg:grid-cols-2">
                <div>
                  <p className="text-[1.125rem] font-medium tracking-[0.04em] text-obsidian uppercase">Case study</p>
                  <h2 id="work-title" className="mt-6 font-display text-[2.5rem] leading-[1.1] text-obsidian sm:text-[3.5rem] sm:leading-[4rem]">
                    What <Em>we&rsquo;ve built</Em>
                  </h2>
                </div>
                <p className="max-w-[29rem] text-steel lg:justify-self-end lg:text-right">{homeCaseStudies.intro}</p>
              </div>

              <article
                data-reveal
                className="group mt-12 flex flex-col gap-5 rounded-[var(--radius-button)] border border-charcoal/10 bg-white p-2.5 md:flex-row"
              >
                <div className="img-zoom relative aspect-[449/288] shrink-0 overflow-hidden rounded-[14px] md:w-[28rem]">
                  <Image src={featured.photo.src} alt="" fill sizes="(min-width: 768px) 450px, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-6 px-3.5 pt-2 pb-3.5 md:py-3.5 md:pr-7">
                  <div>
                    <h3 className="max-w-[26rem] text-[1.75rem] leading-[1.2] tracking-[-0.02em] text-charcoal sm:text-[2.1rem]">{featured.title}</h3>
                    <p className="mt-2.5 max-w-[26rem] text-[1.05rem] leading-[1.5] text-steel">{featured.text}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <ButtonLink href="/case-studies" variant="neutral" size="sm" className="min-w-[13.6rem]">
                      View case study<span className="sr-only">: {featured.title}</span>
                    </ButtonLink>
                    {featured.tags ? (
                      <p className="flex items-center gap-3 text-caption text-steel">
                        {featured.tags.map((t, i) => (
                          <span key={t} className="flex items-center gap-3">
                            {i > 0 ? <span aria-hidden="true" className="size-1 rounded-full bg-steel" /> : null}
                            {t}
                          </span>
                        ))}
                      </p>
                    ) : null}
                  </div>
                </div>
              </article>

              {moreWork.length ? (
                <ul data-stagger className="mt-5 grid gap-5 md:grid-cols-3">
                  {moreWork.map((c, i) => (
                    <li
                      key={c.title}
                      style={{ "--d": i } as React.CSSProperties}
                      className="group flex flex-col rounded-[var(--radius-button)] border border-charcoal/10 bg-white p-2.5"
                    >
                      <div className="img-zoom relative h-48 overflow-hidden rounded-[14px]">
                        <Image
                          src={c.photo.src}
                          alt=""
                          fill
                          sizes="(min-width: 768px) 340px, 100vw"
                          className="object-cover"
                          style={{ objectPosition: c.photo.position }}
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between gap-6 px-4 pt-5 pb-1.5">
                        <div>
                          <h3 className="text-[1.65rem] leading-[1.2] font-medium tracking-[-0.02em] text-charcoal">{c.title}</h3>
                          <p className="mt-1.5 text-[1.05rem] leading-[1.5] text-steel">{c.text}</p>
                        </div>
                        <ButtonLink href="/case-studies" variant="neutral" size="sm" className="w-full">
                          View case study<span className="sr-only">: {c.title}</span>
                        </ButtonLink>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* Final call to action ------------------------------------------------ */}
      <section aria-labelledby="cta-title" className="bg-pearl pt-14 pb-20 lg:pt-12 lg:pb-24">
        <div className="container-page">
          <div
            data-reveal="scale"
            className="relative isolate mx-auto max-w-[77rem] overflow-hidden rounded-xl border border-rose-gold px-6 py-14 text-center surface-dark sm:px-8 sm:py-16"
          >
            <Image
              src={photos.hill.src}
              alt=""
              fill
              placeholder="blur"
              sizes="(min-width: 1280px) 1232px, 100vw"
              className="-z-20 object-cover"
              style={{ objectPosition: photos.hill.position }}
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-obsidian/50" />
            <h2 id="cta-title" className="mx-auto max-w-[40rem] font-display text-[2.25rem] leading-[1.15] text-white sm:text-[3rem] sm:leading-[3.6rem]">
              {homeCta.title}
            </h2>
            <p className="mx-auto mt-6 max-w-[48rem] text-[1.125rem] leading-[1.6] text-white sm:text-[1.25rem] sm:leading-8">{homeCta.text}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-5">
              <ButtonLink href={ENGAGEMENT_HREF} variant="crimson" data-magnetic="0.2">
                Start a Project
              </ButtonLink>
              <ButtonLink href="/contact" variant="onDark" className="text-rich-crimson" data-magnetic="0.2">
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter -------------------------------------------------------------- */}
      <section aria-labelledby="newsletter-title" className="bg-pearl pb-20 lg:pb-24">
        <div className="container-page">
          <div className="mx-auto flex max-w-[77rem] flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h2 id="newsletter-title" className="font-display text-[1.75rem] leading-tight text-obsidian">
                Subscribe to Rubion&rsquo;s newsletter
              </h2>
              <p className="mt-2 text-obsidian">Get insights delivered to your inbox</p>
            </div>
            <div className="w-full lg:max-w-[28rem]">
              <LeadForm formId="newsletter" inline hidden={["firstName"]} />
              <p className="mt-3 text-caption text-obsidian">We respect your privacy and will never share your data</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/** Overline, heading and subtitle, centred (Figma section headers). */
function HomeHeading({
  id,
  overline,
  title,
  intro,
  dark = false,
}: {
  id: string;
  overline: string;
  title: React.ReactNode;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div data-reveal className="mx-auto max-w-[50rem] text-center">
      <p className={cn("text-[1.125rem] font-medium tracking-[0.04em] uppercase", dark ? "text-white" : "text-obsidian")}>{overline}</p>
      <h2
        id={id}
        className={cn(
          "mt-6 font-display text-[2.5rem] leading-[1.1] sm:text-[3.5rem] sm:leading-[4rem]",
          dark ? "text-white" : "text-obsidian",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p className={cn("mx-auto mt-3 max-w-[44rem] text-[1.125rem] leading-7 sm:text-[1.25rem]", dark ? "text-white" : "text-steel")}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}

/** Rich Crimson accent words in section headings (Figma). */
function Em({ children }: { children: React.ReactNode }) {
  return <span className="text-rich-crimson">{children}</span>;
}

/** Nested, tilted outline squares (Figma decoration on the figures cards and the insights band). */
function Squares({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute", className)}>
      {[100, 78, 56, 34].map((size) => (
        <span
          key={size}
          className="absolute top-1/2 left-1/2 rounded-[18%] border border-white/25"
          style={{ width: `${size}%`, height: `${size}%`, transform: "translate(-50%, -50%) rotate(-12.5deg)" }}
        />
      ))}
    </div>
  );
}
