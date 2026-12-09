/**
 * Company facts used across the site.
 * Sources: Rubion Brand Guideline (p2), company stationery (letterhead, email
 * signature) and owner decisions logged in docs/SOURCE_OF_TRUTH.md §11.
 * `null` means "not supplied yet"; the UI renders a placeholder.
 */
export const site = {
  name: "Rubion Technologies",
  legalName: "Rubion Technologies Ltd",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rubion.ng").replace(/\/$/, ""),
  /** Brand Guideline p2 — Brand Overview */
  description:
    "Rubion Technologies Ltd is a full-spectrum ICT solutions company delivering robust, scalable and future-ready technology for enterprises, government and institutions.",
  /** Brand Guideline p2 — Brand Vision */
  vision:
    "To become Africa’s most trusted and respected ICT solutions provider, enabling governments, enterprises, and institutions with resilient, innovative, and future-focused technology systems.",
  /** Brand Guideline p2 — Naming and Etymology */
  nameOrigin:
    "The name Rubion is derived from the ruby gemstone, a symbol of rarity, strength, and enduring value. Just as a ruby is formed under pressure and refined into brilliance, Rubion represents engineered excellence, resilience, and multi-faceted capability.",
  /** Brand Guideline p2 — Core Values */
  values: [
    {
      name: "Excellence",
      text: "Delivering high-quality, enterprise-grade solutions without compromise.",
      icon: "target",
    },
    {
      name: "Integrity",
      text: "Operating with transparency, accountability, and trust.",
      icon: "shield",
    },
    {
      name: "Innovation",
      text: "Continuously evolving to solve complex technological challenges.",
      icon: "lightbulb",
    },
    {
      name: "Reliability",
      text: "Building systems that are stable, secure, and long-lasting.",
      icon: "lock",
    },
    {
      name: "Partnership",
      text: "Collaborating closely with clients to achieve shared success.",
      icon: "handshake",
    },
  ] as const,
  founder: {
    /** Owner decision 2026-12-09: use the name on the email signature. */
    name: "Praise Kelechi O.",
    role: "Founder",
  },
  contact: {
    /** Letterhead, business card and email signature */
    phone: "+234 708 3990 844",
    phoneHref: "tel:+2347083990844",
    email: "info@rubion.ng",
    website: "rubion.ng",
    address: null as string | null,
    hours: null as string | null,
    /** Google Maps embed URL — add once the office address is confirmed. */
    mapEmbedUrl: null as string | null,
  },
  /** Networks shown on the email signature (LinkedIn, Facebook, X) plus YouTube (PRD §2.3). URLs not supplied yet. */
  social: [
    { name: "LinkedIn", url: null as string | null },
    { name: "X (Twitter)", url: null as string | null },
    { name: "Facebook", url: null as string | null },
    { name: "YouTube", url: null as string | null },
  ],
  /** About page: company profile PDF (PRD §3.2). Not supplied yet. */
  companyProfileUrl: null as string | null,
} as const;

export type Site = typeof site;
