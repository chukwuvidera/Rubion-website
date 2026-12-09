import { solutions } from "./solutions";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

/**
 * Primary navigation (PRD §2.1), condensed for clarity (Build Prompt §3):
 * Solutions opens a mega-menu with all six service arms; About, Partnerships
 * and Careers are grouped under "Company".
 */
export const primaryNav: (NavLink | { label: string; menu: "solutions" | "company" })[] = [
  { label: "Solutions", menu: "solutions" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Training", href: "/training" },
  { label: "Insights", href: "/insights" },
  { label: "Company", menu: "company" },
];

export const solutionsMenu: NavLink[] = solutions.map((s) => ({
  label: s.shortName,
  href: s.href,
  description: s.summary,
}));

export const companyMenu: NavLink[] = [
  { label: "About Rubion", href: "/about", description: "Our story, vision, values and leadership." },
  { label: "Partnerships", href: "/partnerships", description: "Technology, distribution and channel partnerships." },
  { label: "Careers", href: "/careers", description: "Culture, open roles and how to apply." },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Solutions",
    links: [{ label: "All solutions", href: "/solutions" }, ...solutions.map((s) => ({ label: s.shortName, href: s.href }))],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Industries", href: "/industries" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Insights", href: "/insights" },
      { label: "Training", href: "/training" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

/** Footer legal navigation (PRD §2.3). */
export const legalNav: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Sitemap", href: "/sitemap" },
];
