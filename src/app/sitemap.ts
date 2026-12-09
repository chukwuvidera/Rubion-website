import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { siteRoutes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteRoutes()
    .flatMap((g) => g.links)
    .filter((l) => l.indexable && l.path !== "/sitemap")
    .map((l) => ({
      url: `${site.url}${l.path === "/" ? "" : l.path}`,
      changeFrequency: l.path === "/" || l.path === "/insights" ? "weekly" : "monthly",
      priority: l.path === "/" ? 1 : l.path.split("/").length === 2 ? 0.8 : 0.6,
    }));
}
