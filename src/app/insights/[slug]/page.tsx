import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ImagePlaceholder, PlaceholderTag } from "@/components/ui/placeholder";
import { ArticleCard } from "@/components/sections/cards";
import { LeadForm } from "@/components/forms/lead-form";
import { JsonLd } from "@/components/seo/json-ld";
import { articles } from "@/content/collections";
import { site } from "@/content/site";
import { isPlaceholder, staticSlugs, visible } from "@/lib/placeholders";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { formatDate, readingTime } from "@/lib/utils";

function getArticle(slug: string) {
  return visible(articles).find((a) => a.slug === slug);
}

export function generateStaticParams() {
  return staticSlugs(visible(articles));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title.replace("[Placeholder] ", ""),
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: "article",
    noindex: isPlaceholder(article),
  });
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const path = `/insights/${article.slug}`;
  const url = absoluteUrl(path);
  const minutes = readingTime(article.body.map((b) => b.text).join(" "));
  const all = visible(articles).filter((a) => a.slug !== article.slug);
  const related = [
    ...all.filter((a) => a.category === article.category || a.tags.some((t) => article.tags.includes(t))),
    ...all,
  ]
    .filter((a, i, arr) => arr.findIndex((b) => b.slug === a.slug) === i)
    .slice(0, 3);

  const share = [
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(article.title)}`,
    },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    {
      name: "Email",
      href: `mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(url)}`,
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt ?? article.publishedAt,
          author: { "@type": "Person", name: article.author.name },
          publisher: {
            "@type": "Organization",
            name: site.legalName,
            logo: { "@type": "ImageObject", url: absoluteUrl("/brand/rubion-logo-on-light.svg") },
          },
          mainEntityOfPage: url,
        }}
      />
      <PageHero
        crumbs={[
          { name: "Insights", path: "/insights" },
          { name: article.title, path },
        ]}
        overline={article.category}
        title={article.title}
        intro={
          <>
            <p>{article.excerpt}</p>
            {isPlaceholder(article) ? <PlaceholderTag className="mt-4" /> : null}
          </>
        }
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <ImagePlaceholder label="Article hero image" ratio="16/9" />
            <div className="prose-rubion mt-10">
              {article.body.map((block, i) => {
                if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
                if (block.type === "h3") return <h3 key={i}>{block.text}</h3>;
                return <p key={i}>{block.text}</p>;
              })}
            </div>
            <ul aria-label="Tags" className="mt-10 flex flex-wrap gap-2">
              {article.tags.map((t) => (
                <li key={t} className="rounded-full bg-mist px-3 py-1 text-caption text-charcoal">
                  {t}
                </li>
              ))}
            </ul>
          </article>
          <aside className="space-y-6 lg:col-span-4">
            <dl className="space-y-4 rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
              <div>
                <dt className="text-caption text-steel">Written by</dt>
                <dd className="font-semibold text-charcoal">
                  {article.author.name}
                  <span className="block text-caption font-normal text-steel">{article.author.role}</span>
                </dd>
              </div>
              <div>
                <dt className="text-caption text-steel">Published</dt>
                <dd className="text-charcoal">
                  <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                </dd>
              </div>
              {article.updatedAt ? (
                <div>
                  <dt className="text-caption text-steel">Updated</dt>
                  <dd className="text-charcoal">
                    <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-caption text-steel">Reading time</dt>
                <dd className="text-charcoal">{minutes} min read</dd>
              </div>
            </dl>
            <nav aria-label="Share this article" className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
              <h2 className="font-semibold text-charcoal">Share</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {share.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target={s.name === "Email" ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-full border border-steel/40 px-4 text-caption font-medium text-charcoal hover:border-ruby hover:text-ruby"
                    >
                      {s.name}
                      {s.name === "Email" ? null : <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
              <h2 className="font-semibold text-charcoal">Get new insights by email</h2>
              <LeadForm formId="newsletter" compact className="mt-4" />
            </div>
          </aside>
        </div>
      </Section>

      {related.length ? (
        <Section tone="mist" aria-labelledby="related-title">
          <SectionHeading id="related-title" title="Related insights" />
          <ul data-stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
    </>
  );
}
