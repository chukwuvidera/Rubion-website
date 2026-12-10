import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { ArticleCard } from "@/components/sections/cards";
import { FilterGrid } from "@/components/sections/filter-grid";
import { articleCategories, articles } from "@/content/collections";
import { visible } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";
import { photos } from "@/content/images";

export const metadata: Metadata = pageMetadata({
  title: "Insights: Articles & ICT Commentary",
  description:
    "Articles, whitepapers and ICT commentary from Rubion Technologies for technology leaders in enterprise, government and education.",
  path: "/insights",
});

export default function InsightsPage() {
  const list = [...visible(articles)].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const tags = [...new Set(list.flatMap((a) => a.tags))].sort();
  return (
    <>
      <PageHero
        crumbs={[{ name: "Insights", path: "/insights" }]}
        image={photos.telescope}
        overline="Insights"
        title="Perspectives on technology, security and capacity"
        intro="Articles, whitepapers and commentary for leaders responsible for technology in enterprises, public institutions and education."
      />
      <Section tone="mist">
        <h2 className="sr-only">All insights</h2>
        <FilterGrid
          search
          noun={["article", "articles"]}
          filters={[
            {
              name: "category",
              label: "Category",
              options: articleCategories.map((c) => ({ value: c, label: c })),
            },
            { name: "tag", label: "Tag", options: tags.map((t) => ({ value: t, label: t })) },
          ]}
          items={list.map((a) => ({
            id: a.slug,
            facets: { category: a.category, tag: a.tags },
            text: `${a.title} ${a.excerpt} ${a.tags.join(" ")}`,
            card: <ArticleCard article={a} />,
          }))}
          emptyMessage={
            <>
              Insights will be published here soon. Subscribe in the footer to hear about new articles, or{" "}
              <Link href="/contact" className="font-semibold text-ruby underline">
                contact us
              </Link>
              .
            </>
          }
        />
      </Section>
    </>
  );
}
