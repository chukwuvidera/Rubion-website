import type { Metadata } from "next";
import Image from "next/image";
import { DownloadSimple, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { FeatureIcon } from "@/components/ui/icon";
import { ImagePlaceholder, PlaceholderBlock, PlaceholderTag } from "@/components/ui/placeholder";
import { CtaBand } from "@/components/sections/cta-band";
import { GemMark } from "@/components/brand/gem-mark";
import { Accent, AccentDark, SplitWords } from "@/components/motion/text";
import { JsonLd, organizationJsonLd } from "@/components/seo/json-ld";
import { awards, certifications, team } from "@/content/collections";
import { about } from "@/content/about";
import { photos } from "@/content/images";
import { site } from "@/content/site";
import { showPlaceholders } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "About Rubion Technologies",
  description:
    "Rubion Technologies Ltd is a full-spectrum ICT solutions company. Learn about our story, mission, vision, beliefs and leadership.",
  path: "/about",
});

/** Belief cards, in the order of the Figma file. White text only on colours that pass AA. */
const beliefTones = [
  "bg-champagne text-obsidian [--muted:var(--color-steel)]",
  "bg-ruby text-white [--muted:rgb(255_255_255/0.94)]",
  "bg-rich-crimson text-white [--muted:rgb(255_255_255/0.85)]",
  "bg-deep-ruby text-white [--muted:rgb(255_255_255/0.82)]",
];

/**
 * About page, laid out after the "About us" frame in the owner's Rubion Figma
 * file: story banner, figures, mission and vision with photography, founder,
 * beliefs, process and a photographic closing call to action.
 */
export default function AboutPage() {
  const showStats = about.stats.status !== "placeholder" || showPlaceholders;

  return (
    <>
      <JsonLd data={organizationJsonLd()} />

      {/* Header + story banner */}
      <section className="relative isolate overflow-hidden bg-pearl pt-10 pb-16 sm:pb-20">
        <div aria-hidden="true" className="bg-grid absolute inset-x-0 top-0 -z-10 h-96" />
        <div className="container-page">
          <div className="load-in">
            <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
          </div>
          <div className="mx-auto max-w-2xl text-center">
            <p className="load-in font-mono text-overline font-medium tracking-[0.14em] text-charcoal uppercase">About us</p>
            <h1 className="mt-3 font-display text-[3rem] leading-[1.05] text-obsidian sm:text-[4.25rem]">
              <SplitWords mode="load" baseDelay={120}>
                Our <Accent>story</Accent>
              </SplitWords>
            </h1>
            <p className="load-in mt-5 text-lead text-steel" style={{ "--delay": "400ms" } as React.CSSProperties}>
              {site.description}
            </p>
            {site.companyProfileUrl ? (
              <div className="load-in mt-8" style={{ "--delay": "550ms" } as React.CSSProperties}>
                <ButtonLink href={site.companyProfileUrl} variant="secondary">
                  <DownloadSimple size={18} aria-hidden="true" /> Download Company Profile
                </ButtonLink>
              </div>
            ) : null}
          </div>

          <div
            className="load-in surface-dark relative isolate mt-14 grid overflow-hidden rounded-[16px] bg-obsidian px-7 py-12 sm:px-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:px-16"
            style={{ "--delay": "500ms" } as React.CSSProperties}
          >
            <Image src="/brand/bg-glow.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-bottom" />
            <div aria-hidden="true" className="absolute top-6 left-24 -z-10 size-72 rounded-[40px] border border-pearl/10" />
            <div aria-hidden="true" className="absolute top-20 left-40 -z-10 size-72 rounded-[40px] border border-pearl/10" />
            <div className="lg:col-span-8">
              <h2 className="font-display text-[2.25rem] leading-[1.08] text-pearl sm:text-[3.25rem]">
                <SplitWords mode="load" baseDelay={650}>
                  Built to make technology work for <AccentDark>African ambition.</AccentDark>
                </SplitWords>
              </h2>
              <p className="load-in mt-6 max-w-xl text-lead text-pearl/85" style={{ "--delay": "1000ms" } as React.CSSProperties}>
                {about.story.text}
              </p>
            </div>
            <div className="mt-10 flex justify-center lg:col-span-4 lg:mt-0" data-mouse-parallax="-16">
              <div className="w-40 sm:w-52 lg:w-60">
                <GemMark assemble shine />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Figures (owner's Figma; to confirm) */}
      {showStats ? (
        <section aria-labelledby="figures-title" className="border-y border-mist bg-white">
          <h2 id="figures-title" className="sr-only">
            Rubion in figures
          </h2>
          <div className="container-page py-10">
            <dl data-stagger className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-mist">
              {about.stats.items.map((s, i) => (
                <div key={s.label} className="flex flex-col-reverse items-center text-center" style={{ "--d": i } as React.CSSProperties}>
                  <dt className="mt-2 text-caption text-steel">{s.label}</dt>
                  <dd className="font-display text-[2.75rem] leading-none text-ruby">{s.value}</dd>
                </div>
              ))}
            </dl>
            {about.stats.status === "placeholder" ? (
              <p className="mt-6 text-center">
                <PlaceholderTag>Figures to confirm</PlaceholderTag>
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* Mission and vision */}
      <Section aria-labelledby="mission-title" className="overflow-hidden">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 lg:text-right">
            <h2 id="mission-title" data-reveal="fade" className="text-h3 font-semibold text-ruby">
              Mission
            </h2>
            <p data-reveal className="mt-4 font-display text-[1.875rem] leading-[1.2] text-obsidian sm:text-[2.5rem]">
              {about.mission.text}
            </p>
          </div>
          <figure data-reveal="clip" className="img-zoom relative aspect-[4/3] overflow-hidden rounded-[12px] ring-1 ring-ruby/40 lg:col-span-5 lg:col-start-8">
            <Image src={photos.telescope.src} alt={photos.telescope.alt} fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" style={{ objectPosition: photos.telescope.position }} />
          </figure>
        </div>
        <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-12 lg:items-center">
          <figure data-reveal="clip" className="img-zoom relative order-2 aspect-[4/3] overflow-hidden rounded-[12px] ring-1 ring-ruby/40 lg:order-1 lg:col-span-5">
            <Image src={photos.dartboard.src} alt={photos.dartboard.alt} fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" style={{ objectPosition: "50% 60%" }} />
          </figure>
          <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
            <h2 data-reveal="fade" className="text-h3 font-semibold text-ruby">
              Vision
            </h2>
            <p data-reveal className="mt-4 font-display text-[1.875rem] leading-[1.2] text-obsidian sm:text-[2.5rem]">
              {site.vision}
            </p>
          </div>
        </div>
      </Section>

      {/* Leadership */}
      <Section aria-labelledby="leadership-title" className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="absolute top-24 -left-48 -z-10 size-[30rem] rotate-12 rounded-[64px] border border-ruby/15" />
        <SectionHeading
          size="lg"
          id="leadership-title"
          align="center"
          title={<><Accent>People</Accent> behind the work.</>}
          intro="The leadership responsible for how Rubion plans, delivers and supports every engagement."
        />
        <ul className="mt-14 space-y-12">
          {team.map((m) => {
            const photo = m.photo ? photos[m.photo] : undefined;
            return (
              <li key={m.name} className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div data-reveal="clip" className="lg:col-span-6">
                  {photo ? (
                    <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-[12px] ring-1 ring-steel/20">
                      <Image src={photo.src} alt={`Portrait of ${m.name}`} fill placeholder="blur" sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" style={{ objectPosition: photo.position }} />
                    </div>
                  ) : (
                    <ImagePlaceholder label={`Portrait of ${m.name}`} ratio="4/3" />
                  )}
                </div>
                <div data-reveal className="lg:col-span-5 lg:col-start-8">
                  <h3 className="font-display text-[1.875rem] leading-tight text-obsidian">{m.name}</h3>
                  <p className="mt-1 text-caption font-semibold text-ruby">{m.role}</p>
                  <p className="mt-5 text-lead text-charcoal">{m.bio}</p>
                  {m.status === "placeholder" ? <PlaceholderTag className="mt-4">Photo and bio to confirm</PlaceholderTag> : null}
                  {m.linkedin ? (
                    <a href={m.linkedin} className="mt-5 inline-flex min-h-11 items-center gap-2 text-caption font-semibold text-ruby hover:underline">
                      <LinkedinLogo size={22} aria-hidden="true" /> LinkedIn profile<span className="sr-only"> for {m.name}</span>
                    </a>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* What we believe */}
      <Section aria-labelledby="beliefs-title">
        <SectionHeading
          size="lg"
          id="beliefs-title"
          align="center"
          overline="Who we are"
          title={<>What we <Accent>believe</Accent></>}
          intro="The principles behind every engagement, whatever its size."
        />
        <ul data-stagger className="mt-14 grid overflow-hidden rounded-[16px] md:grid-cols-2">
          {about.beliefs.items.map((b, i) => (
            <li key={b.title} className={cn("group relative p-8 transition-[filter] duration-500 hover:brightness-[1.04] sm:p-10", beliefTones[i])} style={{ "--d": i } as React.CSSProperties}>
              <span aria-hidden="true" className="absolute top-0 left-8 h-1 w-12 bg-current opacity-60 transition-[width] duration-700 group-hover:w-24 sm:left-10" />
              <p className="font-mono text-overline tracking-[0.14em] text-[color:var(--muted)]">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-h3 font-semibold">{b.title}</h3>
              <p className="mt-3 text-[color:var(--muted)]">{b.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Name origin + values (Brand Guideline) */}
      <Section tone="obsidian" aria-labelledby="name-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading id="name-title" dark overline="Our name" title="Why we are called Rubion" />
            <p data-reveal className="mt-6 text-lead text-pearl/85">
              {site.nameOrigin}
            </p>
          </div>
          <div className="hidden justify-center lg:col-span-5 lg:flex" data-parallax="0.1">
            <div className="w-56 opacity-90">
              <GemMark />
            </div>
          </div>
        </div>
        <h3 className="mt-16 text-overline font-semibold tracking-[0.12em] text-champagne uppercase">Our values</h3>
        <ul data-stagger className="mt-6 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {site.values.map((v) => (
            <li key={v.name}>
              <FeatureIcon name={v.icon} size={36} className="text-rose-facet" />
              <p className="mt-4 text-h3 font-semibold text-pearl">{v.name}</p>
              <p className="mt-2 text-pearl/80">{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* The Rubion process */}
      <Section aria-labelledby="process-title">
        <div className="surface-dark relative isolate overflow-hidden rounded-[16px] bg-obsidian px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <Image src="/brand/bg-glow.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-top opacity-70" />
          <p data-reveal="fade" className="font-mono text-overline font-medium tracking-[0.14em] text-champagne uppercase">How we work</p>
          <h2 id="process-title" className="mt-4 font-display text-[2.25rem] leading-[1.1] text-pearl sm:text-[3rem]">
            <SplitWords>
              The Rubion <AccentDark>process.</AccentDark>
            </SplitWords>
          </h2>
          <p data-reveal className="mt-3 text-pearl/80">
            {about.process.intro}
          </p>
          <ol data-stagger className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {about.process.stages.map((s, i) => (
              <li key={s.title} style={{ "--d": i } as React.CSSProperties}>
                <div className="flex items-center gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-rich-crimson text-caption font-semibold text-white ring-4 ring-rich-crimson/30">
                    {i + 1}
                  </span>
                  <span aria-hidden="true" className="draw-line h-px flex-1 bg-pearl/25" style={{ "--d": i } as React.CSSProperties} />
                </div>
                <p className="mt-5 font-mono text-[0.75rem] tracking-[0.16em] text-champagne uppercase">Stage {["one", "two", "three", "four"][i]}</p>
                <h3 className="mt-1 text-h3 font-semibold text-pearl">{s.title}</h3>
                <p className="mt-2 text-caption text-pearl/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Certifications and awards */}
      {certifications.length || awards.length ? (
        <Section tone="mist" aria-labelledby="certs-title">
          <SectionHeading id="certs-title" overline="Credentials" title="Certifications and recognition" />
          <ul data-stagger className="mt-10 grid gap-4 md:grid-cols-3">
            {[...certifications, ...awards].map((c) => (
              <li key={c.name} className="rounded-[var(--radius-card)] bg-white p-5 shadow-[var(--shadow-card)]">
                <p className="font-semibold text-charcoal">{c.name}</p>
                <p className="mt-1 text-caption text-steel">
                  {c.issuer}
                  {c.year ? ` · ${c.year}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </Section>
      ) : showPlaceholders ? (
        <Section tone="mist" aria-labelledby="certs-title" className="py-12 sm:py-14 lg:py-16">
          <h2 id="certs-title" className="sr-only">
            Certifications and recognition
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <PlaceholderBlock title="Certifications and accreditations">
              Listed with issuer and date once Rubion supplies evidence. Hidden in production until then.
            </PlaceholderBlock>
            <PlaceholderBlock title="Company profile download">
              A download button appears in the page header once a current, approved company profile PDF is supplied.
            </PlaceholderBlock>
          </div>
        </Section>
      ) : null}

      <CtaBand
        image={photos.hill}
        title={<>Ready to restructure your <AccentDark>technological foundation?</AccentDark></>}
        text="Speak with our consultants to understand how Rubion can strengthen the systems your organisation depends on."
        primary={{ label: "Start a Project", href: "/contact#consulting" }}
        secondary={{ label: "View Open Roles", href: "/careers#listings" }}
      />
    </>
  );
}
