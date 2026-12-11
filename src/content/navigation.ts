import { solutions } from "./solutions";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

/**
 * Primary navigation (PRD §2.1), condensed for clarity (Build Prompt §3):
 * Solutions opens a mega-menu with the six service arms and the four Figma services; About, Partnerships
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

/**
 * The four services designed in the owner's Figma file (2026-12-11), listed under "Services".
 * Written out here rather than derived from services.ts, which would put every service page's
 * copy into the client bundle (the menu is a client component). Keep in step with services.ts.
 */
export const servicesMenu: NavLink[] = [
  {
    label: "Custom Software Development",
    href: "/solutions/custom-software-development",
    description: "Software built around your business, not the other way around.",
  },
  { label: "Managed IT", href: "/solutions/managed-it", description: "Reliable technology support that keeps your business running." },
  {
    label: "Technology Partnerships",
    href: "/solutions/technology-partnerships",
    description: "The right technology is only powerful when it's implemented correctly.",
  },
  {
    label: "Security Advisory",
    href: "/solutions/security-advisory",
    description: "Understand your security risks before they become business risks.",
  },
];

export const companyMenu: NavLink[] = [
  { label: "About Rubion", href: "/about", description: "Our story, vision, values and leadership." },
  { label: "Partnerships", href: "/partnerships", description: "Technology, distribution and channel partnerships." },
  { label: "Careers", href: "/careers", description: "Culture, open roles and how to apply." },
];

/**
 * Footer columns, labelled as in the owner's Figma homepage (2026-12-11). Figma lists four
 * links per column; the remaining sections of the site are kept so nothing becomes unreachable.
 */
export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "News & Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Enterprise IT", href: "/solutions/enterprise-it-consulting" },
      { label: "Government Services", href: "/solutions/government-technology" },
      { label: "Cybersecurity", href: "/solutions/cybersecurity-cloud" },
      { label: "Tech Distribution", href: "/solutions/technology-distribution" },
      { label: "ICT Training", href: "/solutions/training-capacity-building" },
      { label: "Products", href: "/products" },
    ],
  },
];

/**
 * Office address shown in the footer's "Get in Touch" column. The Figma file's sample
 * address is used until Rubion confirms its own (then set site.contact.address).
 */
export const footerContact = {
  address: { text: "14 Enterprise Way, Victoria Island, Lagos", status: "placeholder" as const },
};

/** Footer legal navigation (PRD §2.3). */
export const legalNav: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Sitemap", href: "/sitemap" },
];
