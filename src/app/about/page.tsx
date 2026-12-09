import type { Metadata } from "next";
import Image from "next/image";
import { DownloadSimple, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { FeatureIcon } from "@/components/ui/icon";
import { ImagePlaceholder, PlaceholderBlock, PlaceholderTag } from "@/components/ui/placeholder";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd, organizationJsonLd } from "@/components/seo/json-ld";
import { awards, certifications, team } from "@/content/collections";
import { site } from "@/content/site";
import { showPlaceholders } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Rubion Technologies",
  description:
    "Rubion Technologies Ltd is a full-spectrum ICT solutions company. Learn about our vision, values, name and leadership.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        overline="About Rubion"
        title="A full-spectrum ICT partner, engineered for resilience"
        intro={site.description}
        actions={
          site.companyProfileUrl ? (
            <ButtonLink href={site.companyProfileUrl} variant="secondary">
              <DownloadSimple size={18} aria-hidden="true" /> Download Company Profile
            </ButtonLink>
          ) : null
        }
      />

      {/* Our story */}
      <Section aria-labelledby="story-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading id="story-title" overline="Our story" title="Why we are called Rubion" />
            <div className="prose-rubion mt-6">
              <p>{site.nameOrigin}</p>
            </div>
            {showPlaceholders ? (
              <PlaceholderBlock title="Company story" className="mt-8">
                Founding year, milestones and the story behind Rubion, to be supplied and approved by Rubion. No
                history is published until it is confirmed.
              </PlaceholderBlock>
            ) : null}
          </div>
          <div className="flex justify-center lg:col-span-5">
            <div className="flex aspect-square w-full max-w-sm items-center justify-center rounded-full bg-[radial-gradient(circle_at_center,var(--color-champagne)_0%,transparent_68%)]">
              <Image src="/brand/rubion-gem.svg" alt="" width={260} height={280} className="h-auto w-[55%]" />
            </div>
          </div>
        </div>
      </Section>

      {/* Vision and values */}
      <Section tone="obsidian" aria-labelledby="vision-title">
        <SectionHeading id="vision-title" dark overline="Our vision" title={site.vision} className="max-w-4xl [&_h2]:text-h2" />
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

      {/* Leadership */}
      <Section aria-labelledby="leadership-title">
        <SectionHeading id="leadership-title" overline="Leadership" title="The people behind Rubion" />
        <ul data-stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <li key={m.name} className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
              {m.photo ? (
                <Image src={m.photo} alt={`Portrait of ${m.name}`} width={480} height={480} className="aspect-square w-full rounded-[var(--radius-card)] object-cover" />
              ) : (
                <ImagePlaceholder label={`Portrait of ${m.name}`} ratio="1/1" />
              )}
              <h3 className="mt-5 text-h3 font-semibold text-obsidian">{m.name}</h3>
              <p className="text-caption font-semibold text-ruby">{m.role}</p>
              <p className="mt-3 text-steel">{m.bio}</p>
              {m.status === "placeholder" ? <PlaceholderTag className="mt-3">Bio to confirm</PlaceholderTag> : null}
              {m.linkedin ? (
                <a href={m.linkedin} className="mt-4 inline-flex min-h-11 items-center gap-2 text-caption font-semibold text-ruby hover:underline">
                  <LinkedinLogo size={20} aria-hidden="true" /> LinkedIn profile<span className="sr-only"> for {m.name}</span>
                </a>
              ) : null}
            </li>
          ))}
        </ul>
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
        <Section tone="mist" aria-labelledby="certs-title">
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
        title="Work with Rubion"
        text="Whether you are planning a project, building a partnership or developing your team, we would like to hear from you."
        primary={{ label: "Request a Consulting Engagement", href: "/contact#consulting" }}
        secondary={{ label: "View Open Roles", href: "/careers#listings" }}
      />
    </>
  );
}
