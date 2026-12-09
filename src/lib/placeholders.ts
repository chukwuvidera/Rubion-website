import type { ContentStatus } from "@/types/content";

/**
 * Placeholder entries (sample case studies, articles, courses, roles, products)
 * are listed while this is true so the templates can be reviewed.
 * Set NEXT_PUBLIC_SHOW_PLACEHOLDERS=false for production: listings then show
 * their empty states and placeholder detail pages return 404.
 */
export const showPlaceholders = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS !== "false";

export function isPlaceholder(item: { status: ContentStatus }) {
  return item.status === "placeholder";
}

/** Filter a collection down to the entries that may be shown. */
export function visible<T extends { status: ContentStatus }>(items: readonly T[]): T[] {
  return items.filter((i) => showPlaceholders || !isPlaceholder(i));
}

/**
 * With Cache Components, generateStaticParams must return at least one entry.
 * When a collection is empty we return a sentinel that the page turns into a 404.
 */
export const EMPTY_SLUG = "__none__";
export function staticSlugs(items: readonly { slug: string }[]) {
  return items.length ? items.map((i) => ({ slug: i.slug })) : [{ slug: EMPTY_SLUG }];
}
