import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** PRD §8.3: disallow admin, studio and API paths. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/studio", "/api"] },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
