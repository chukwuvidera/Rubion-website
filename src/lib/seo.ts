import type { Metadata } from "next";
import { site } from "@/content/site";

interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Placeholder pages are kept out of search indexes. */
  noindex?: boolean;
  type?: "website" | "article";
}

/**
 * Per-page metadata (PRD §8.1): unique title and description, self-referencing
 * canonical, Open Graph and Twitter card tags. The title template in the root
 * layout appends "| Rubion Technologies".
 */
export function pageMetadata({ title, description, path, noindex, type = "website" }: PageMeta): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      locale: "en_NG",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function absoluteUrl(path: string) {
  return `${site.url}${path}`;
}
