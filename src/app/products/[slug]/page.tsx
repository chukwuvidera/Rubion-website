import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { ImagePlaceholder, PlaceholderTag } from "@/components/ui/placeholder";
import { FormSection } from "@/components/sections/form-section";
import { products } from "@/content/collections";
import { isPlaceholder, staticSlugs, visible } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";

function getProduct(slug: string) {
  return visible(products).find((p) => p.slug === slug);
}

export function generateStaticParams() {
  return staticSlugs(visible(products));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return pageMetadata({
    title: product.name.replace("[Placeholder] ", ""),
    description: product.tagline,
    path: `/products/${product.slug}`,
    noindex: isPlaceholder(product),
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const placeholder = isPlaceholder(product);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${product.slug}` },
        ]}
        overline="Products & Platforms"
        title={product.name}
        intro={
          <>
            <p>{product.tagline}</p>
            {placeholder ? <PlaceholderTag className="mt-4" /> : null}
          </>
        }
        actions={
          <>
            <ButtonLink href="#demo">Request a Demo</ButtonLink>
            {product.externalUrl ? (
              <ButtonLink href={product.externalUrl} variant="secondary">
                Visit product site
              </ButtonLink>
            ) : null}
          </>
        }
        aside={<ImagePlaceholder label="Product screenshot in a browser frame (real UI only)" ratio="4/3" />}
      />

      <Section aria-labelledby="overview-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading id="overview-title" overline="Overview" title="What it does and who it is for" />
            <div className="prose-rubion mt-6">
              {product.overview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p>
                <strong>Audience:</strong> {product.audience}
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
              <h2 className="text-h3 font-semibold text-obsidian">Pricing and engagement</h2>
              <p className="mt-3 text-steel">{product.pricing}</p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="mist" aria-labelledby="features-title">
        <SectionHeading id="features-title" overline="Features" title="Key capabilities" />
        <ul data-stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {product.features.map((f, i) => (
            <li key={i} className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
              <h3 className="text-h3 font-semibold text-obsidian">{f.title}</h3>
              <p className="mt-2 text-steel">{f.text}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-14 text-h3 font-semibold text-obsidian">Use cases</h3>
        <ul data-stagger className="mt-5 grid gap-4 md:grid-cols-3">
          {product.useCases.map((u, i) => (
            <li key={i} className="border-l-[3px] border-ruby pl-4">
              <p className="font-semibold text-charcoal">{u.title}</p>
              <p className="mt-1 text-caption text-steel">{u.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <FormSection
        id="demo"
        tone="pearl"
        title="Request a Demo"
        intro={<p>Tell us what you would like to see and the Rubion team will arrange a walkthrough.</p>}
        formId="demo"
        formProps={{ defaultValues: { product: product.name } }}
      />
    </>
  );
}
