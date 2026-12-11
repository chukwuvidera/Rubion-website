import { serviceDetails } from "@/content/services";
import { launchIndustries } from "@/content/industries";
import { articles, caseStudies, courses, jobs, products } from "@/content/collections";
import { isPlaceholder, visible } from "@/lib/placeholders";
import { legalNav } from "@/content/navigation";

interface RouteLink {
  name: string;
  path: string;
  /** Placeholder pages are excluded from the XML sitemap. */
  indexable: boolean;
}

const link = (name: string, path: string, indexable = true): RouteLink => ({ name, path, indexable });

/** Single list of routes, used by the HTML sitemap and sitemap.xml. */
export function siteRoutes(): { heading: string; links: RouteLink[] }[] {
  return [
    {
      heading: "Main",
      links: [
        link("Home", "/"),
        link("About", "/about"),
        link("Partnerships", "/partnerships"),
        link("Careers", "/careers"),
        link("Contact", "/contact"),
      ],
    },
    {
      heading: "Solutions",
      links: [link("All solutions", "/solutions"), ...serviceDetails.map((s) => link(s.shortName, s.href))],
    },
    {
      heading: "Products",
      links: [link("Products & Platforms", "/products"), ...visible(products).map((p) => link(p.name, `/products/${p.slug}`, !isPlaceholder(p)))],
    },
    {
      heading: "Industries",
      links: [link("All industries", "/industries"), ...launchIndustries.map((i) => link(i.name, `/industries/${i.slug}`))],
    },
    {
      heading: "Case studies",
      links: [link("All case studies", "/case-studies"), ...visible(caseStudies).map((c) => link(c.title, `/case-studies/${c.slug}`, !isPlaceholder(c)))],
    },
    {
      heading: "Insights",
      links: [link("All insights", "/insights"), ...visible(articles).map((a) => link(a.title, `/insights/${a.slug}`, !isPlaceholder(a)))],
    },
    {
      heading: "Training",
      links: [link("Training", "/training"), ...visible(courses).map((c) => link(c.title, `/training/${c.slug}`, !isPlaceholder(c)))],
    },
    {
      heading: "Open roles",
      links: visible(jobs).map((j) => link(j.title, `/careers/${j.slug}`, !isPlaceholder(j))),
    },
    { heading: "Legal", links: legalNav.map((l) => link(l.label, l.href)) },
  ].filter((g) => g.links.length);
}
