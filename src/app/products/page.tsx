import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { Card, CardLink, CardMore } from "@/components/ui/card";
import { PlaceholderTag } from "@/components/ui/placeholder";
import { FormSection } from "@/components/sections/form-section";
import { products } from "@/content/collections";
import { visible } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";
import { photos } from "@/content/images";

export const metadata: Metadata = pageMetadata({
  title: "Products & Platforms",
  description:
    "Rubion Technologies is developing proprietary software platforms for enterprises and institutions. Register your interest to hear when they launch.",
  path: "/products",
});

const lifecycleLabel = { "coming-soon": "Coming soon", pilot: "Pilot", live: "Available" } as const;

export default function ProductsPage() {
  const list = visible(products);
  return (
    <>
      <PageHero
        crumbs={[{ name: "Products", path: "/products" }]}
        image={photos.staircase}
        overline="Products & Platforms"
        title="Rubion platforms — more information coming soon"
        intro="Alongside our services, Rubion is building proprietary software platforms. Details of each platform will be published here as it becomes available."
      />

      {list.length ? (
        <Section aria-labelledby="products-list-title">
          <SectionHeading id="products-list-title" title="Platforms in development" />
          <ul data-stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <li key={p.slug}>
                <Card className="h-full">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-mist px-3 py-1 text-caption font-medium text-charcoal">
                      {lifecycleLabel[p.lifecycle]}
                    </span>
                    {p.status === "placeholder" ? <PlaceholderTag /> : null}
                  </div>
                  <h3 className="mt-4 text-h3 font-semibold text-obsidian">
                    <CardLink href={`/products/${p.slug}`}>{p.name}</CardLink>
                  </h3>
                  <p className="mt-2 text-steel">{p.tagline}</p>
                  <p className="mt-3 text-caption text-charcoal">For: {p.audience}</p>
                  <CardMore>View product</CardMore>
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <FormSection
        id="interest"
        title="Register your interest"
        intro={<p>Leave your details and we will let you know when Rubion platforms are ready for demonstration.</p>}
        formId="productInterest"
      />
    </>
  );
}
