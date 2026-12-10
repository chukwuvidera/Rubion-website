import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { siteRoutes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Sitemap",
  description: "Every page on the Rubion Technologies website, grouped by section.",
  path: "/sitemap",
});

export default function SitemapPage() {
  const groups = siteRoutes();
  return (
    <>
      <PageHero crumbs={[{ name: "Sitemap", path: "/sitemap" }]} title="Sitemap" intro="Every page on this website, grouped by section." />
      <Section>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <nav key={g.heading} aria-labelledby={`sm-${g.heading}`}>
              <h2 id={`sm-${g.heading}`} className="text-h3 font-semibold text-obsidian">
                {g.heading}
              </h2>
              <ul data-stagger className="mt-4 space-y-2">
                {g.links.map((l) => (
                  <li key={l.path}>
                    <Link href={l.path} className="text-charcoal underline-offset-4 hover:text-ruby hover:underline">
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Section>
    </>
  );
}
