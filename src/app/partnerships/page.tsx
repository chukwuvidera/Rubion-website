import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { FeatureIcon } from "@/components/ui/icon";
import { PlaceholderBlock } from "@/components/ui/placeholder";
import { FormSection } from "@/components/sections/form-section";
import { partners } from "@/content/collections";
import { showPlaceholders, visible } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";
import { photos } from "@/content/images";

export const metadata: Metadata = pageMetadata({
  title: "Partnerships & Distribution",
  description:
    "Partner with Rubion Technologies: technology partnerships, distribution and channel programmes, and government and institutional collaboration.",
  path: "/partnerships",
});

/** Partnership types from the PRD (§2.1, §4.1 form options). Descriptions are draft copy. */
const models = [
  {
    icon: "globe",
    title: "Technology partners",
    text: "Vendors and manufacturers looking for a capable local partner to bring their solutions to Nigerian enterprises and institutions.",
  },
  {
    icon: "truck",
    title: "Distribution programme",
    text: "Resellers and channel partners who want reliable access to enterprise technology, supported by Rubion’s distribution arm.",
  },
  {
    icon: "buildings",
    title: "Government & institutional collaboration",
    text: "Public bodies and institutions seeking a partner for technology programmes, capacity building and modernisation.",
  },
  {
    icon: "handshake",
    title: "Integration partners",
    text: "Systems integrators and specialists who want to combine capabilities with Rubion on larger engagements.",
  },
] as const;

const steps = [
  { title: "Send an inquiry", text: "Tell us about your organisation and the partnership you have in mind." },
  { title: "Introductory conversation", text: "Our business development team will contact you to explore fit and objectives." },
  { title: "Agree the model", text: "Together we agree scope, responsibilities and next steps." },
];

export default function PartnershipsPage() {
  const list = visible(partners);
  return (
    <>
      <PageHero
        crumbs={[{ name: "Partnerships", path: "/partnerships" }]}
        image={photos.bridge}
        overline="Partnerships"
        title="Grow with a partner who knows the market"
        intro="Rubion works with technology vendors, distributors, integrators and institutions to deliver dependable solutions to the organisations we serve."
        actions={<ButtonLink href="#inquiry" variant="onDark" arrow>Become a Channel Partner</ButtonLink>}
      />

      <Section aria-labelledby="models-title">
        <SectionHeading id="models-title" overline="Partnership models" title="Ways to partner with Rubion" />
        <ul data-stagger className="mt-10 grid gap-6 sm:grid-cols-2">
          {models.map((m) => (
            <li key={m.title} className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
              <FeatureIcon name={m.icon} size={36} className="text-ruby" />
              <h3 className="mt-4 text-h3 font-semibold text-obsidian">{m.title}</h3>
              <p className="mt-2 text-steel">{m.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" aria-labelledby="process-title">
        <SectionHeading id="process-title" overline="Process" title="How it works" />
        <ol data-stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} data-spotlight="" className="relative rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <span className="font-display text-[2.75rem] leading-none text-rich-crimson">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-h3 font-semibold text-obsidian">{s.title}</h3>
              <p className="mt-2 text-steel">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {list.length ? (
        <Section aria-labelledby="partners-title">
          <SectionHeading id="partners-title" overline="Our partners" title="Technology partners" />
          <ul data-stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((p) => (
              <li key={p.name} className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
                {p.logo ? <Image src={p.logo} alt={p.name} width={160} height={64} /> : <p className="font-semibold">{p.name}</p>}
                <p className="mt-3 text-caption text-steel">{p.description}</p>
              </li>
            ))}
          </ul>
        </Section>
      ) : showPlaceholders ? (
        <Section aria-labelledby="partners-title">
          <h2 id="partners-title" className="sr-only">
            Technology partners
          </h2>
          <PlaceholderBlock title="Partner logos">
            Partner logos and descriptions appear here once Rubion has written permission from each partner (PRD C5).
          </PlaceholderBlock>
        </Section>
      ) : null}

      <FormSection
        id="inquiry"
        title="Partnership inquiry"
        intro={<p>Tell us about your organisation and what you would like to explore. Our business development team will respond.</p>}
        formId="partnership"
      />
    </>
  );
}
