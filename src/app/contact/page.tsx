import type { Metadata } from "next";
import Link from "next/link";
import { Envelope, Globe, MapPin, Phone, Clock } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { PlaceholderTag } from "@/components/ui/placeholder";
import { LeadForm } from "@/components/forms/lead-form";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";
import { showPlaceholders } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Rubion Technologies",
  description:
    "Contact Rubion Technologies about consulting, government technology, cybersecurity, distribution, training, products or partnerships.",
  path: "/contact",
});

const routes = [
  { label: "Enterprise or government project", href: "#consulting" },
  { label: "Product demo", href: "/products#interest" },
  { label: "Training", href: "/training#register" },
  { label: "Partnership", href: "/partnerships#inquiry" },
  { label: "Careers", href: "/careers#listings" },
  { label: "Anything else", href: "#general" },
];

export default function ContactPage() {
  const sameAs = site.social.map((s) => s.url).filter(Boolean);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: site.legalName,
          url: site.url,
          email: site.contact.email,
          telephone: site.contact.phone,
          image: `${site.url}/opengraph-image.png`,
          ...(site.contact.address ? { address: site.contact.address } : { address: { "@type": "PostalAddress", addressCountry: "NG" } }),
          ...(sameAs.length ? { sameAs } : {}),
        }}
      />
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        overline="Contact"
        title="Talk to Rubion"
        intro="Choose the route that fits your inquiry, or use the forms below. We will direct your message to the right team."
      />

      <Section className="pt-12 sm:pt-12 lg:pt-12" aria-labelledby="routes-title">
        <h2 id="routes-title" className="text-h3 font-semibold text-obsidian">
          What would you like to discuss?
        </h2>
        <ul data-stagger className="mt-5 flex flex-wrap gap-3">
          {routes.map((r) => (
            <li key={r.label}>
              <Link
                href={r.href}
                className="inline-flex min-h-11 items-center rounded-full border border-steel/40 bg-white px-4 text-caption font-medium text-charcoal hover:border-ruby hover:text-ruby"
              >
                {r.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <section id="consulting" aria-labelledby="consulting-title" className="scroll-mt-28 rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 id="consulting-title" className="font-display text-h2 text-obsidian">
                Request a Consulting Engagement
              </h2>
              <p className="mt-2 mb-6 text-steel">For enterprise and government projects across any of our service arms.</p>
              <LeadForm formId="consulting" />
            </section>
            <section id="general" aria-labelledby="general-title" className="scroll-mt-28 rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 id="general-title" className="font-display text-h2 text-obsidian">
                General inquiry
              </h2>
              <p className="mt-2 mb-6 text-steel">Media, supplier and other questions.</p>
              <LeadForm formId="general" />
            </section>
          </div>

          <aside className="lg:col-span-4" aria-labelledby="details-title">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
                <SectionHeading id="details-title" title="Contact details" className="[&_h2]:text-h3 [&_h2]:font-sans [&_h2]:font-semibold" />
                <ul data-stagger className="mt-5 space-y-4 text-charcoal">
                  <li className="flex gap-3">
                    <Phone size={22} aria-hidden="true" className="shrink-0 text-ruby" />
                    <a href={site.contact.phoneHref} className="hover:text-ruby">
                      {site.contact.phone}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Envelope size={22} aria-hidden="true" className="shrink-0 text-ruby" />
                    <a href={`mailto:${site.contact.email}`} className="hover:text-ruby">
                      {site.contact.email}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Globe size={22} aria-hidden="true" className="shrink-0 text-ruby" />
                    {site.contact.website}
                  </li>
                  <li className="flex gap-3">
                    <MapPin size={22} aria-hidden="true" className="shrink-0 text-ruby" />
                    {site.contact.address ?? (showPlaceholders ? <span>Office address <PlaceholderTag className="ml-1">To confirm</PlaceholderTag></span> : "Nigeria")}
                  </li>
                  {site.contact.hours || showPlaceholders ? (
                    <li className="flex gap-3">
                      <Clock size={22} aria-hidden="true" className="shrink-0 text-ruby" />
                      {site.contact.hours ?? <span>Office hours <PlaceholderTag className="ml-1">To confirm</PlaceholderTag></span>}
                    </li>
                  ) : null}
                </ul>
              </div>

              {site.contact.mapEmbedUrl ? (
                <iframe
                  title="Map showing the Rubion Technologies office"
                  src={site.contact.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-square w-full rounded-[var(--radius-card)] border-0"
                />
              ) : showPlaceholders ? (
                <div className="rounded-[var(--radius-card)] border-2 border-dashed border-steel/40 bg-mist p-6 text-caption text-steel">
                  <PlaceholderTag />
                  <p className="mt-2">A Google Maps embed appears here once the office address is confirmed.</p>
                </div>
              ) : null}

              {site.social.some((s) => s.url) || showPlaceholders ? (
              <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
                <h2 className="font-semibold text-charcoal">Follow Rubion</h2>
                {site.social.some((s) => s.url) ? (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {site.social
                      .filter((s) => s.url)
                      .map((s) => (
                        <li key={s.name}>
                          <a href={s.url!} className="inline-flex min-h-11 items-center rounded-full border border-steel/40 px-4 text-caption hover:text-ruby">
                            {s.name}
                          </a>
                        </li>
                      ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-caption text-steel">
                    {site.social.map((s) => s.name).join(", ")}{" "}
                    <PlaceholderTag className="ml-1">Links to confirm</PlaceholderTag>
                  </p>
                )}
              </div>
              ) : null}
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
