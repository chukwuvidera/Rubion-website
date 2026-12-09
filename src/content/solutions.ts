import type { ServiceArm, EngagementModel } from "@/types/content";

/**
 * The six service arms (PRD §2.1–2.2, §3.1 "equal visual weight for all 6 arms").
 * Five have sub-pages under /solutions; Products & Platforms links to /products (PRD §2.1).
 *
 * Copy status: names and routes are confirmed by the PRD. Descriptions are DRAFT copy
 * for Rubion to review (PRD A7: Rubion supplies final copy). Sub-service lists are
 * PLACEHOLDERS — proposed items to confirm, not confirmed offerings.
 */

const defaultMethodology = {
  status: "draft" as const,
  steps: [
    {
      title: "Discover",
      text: "Understand the organisation’s objectives, constraints, current systems and the people who will use the solution.",
    },
    {
      title: "Design",
      text: "Agree the scope, architecture, delivery plan, risks and the measures that will show whether the work has succeeded.",
    },
    {
      title: "Deliver",
      text: "Implement in controlled stages with clear reporting, testing and sign-off at each milestone.",
    },
    {
      title: "Support",
      text: "Hand over with documentation and training, then provide the ongoing support the engagement calls for.",
    },
  ],
};

export const engagementModelInfo: Record<EngagementModel, { name: string; text: string }> = {
  retainer: {
    name: "Retainer",
    text: "Ongoing access to Rubion specialists for advice, oversight and continuous improvement.",
  },
  project: {
    name: "Project-based",
    text: "A defined scope, timeline and set of deliverables, agreed before work begins.",
  },
  "staff-augmentation": {
    name: "Staff augmentation",
    text: "Rubion professionals working alongside your team to add capacity or specialist skills.",
  },
};

export const solutions: ServiceArm[] = [
  {
    slug: "enterprise-it-consulting",
    name: "Enterprise IT Consulting & Digital Transformation",
    shortName: "Enterprise IT Consulting",
    href: "/solutions/enterprise-it-consulting",
    icon: "briefcase",
    accent: "var(--color-ruby)",
    summary:
      "Technology strategy, architecture and transformation support for organisations modernising how they operate.",
    hero: {
      headline: "Technology decisions that hold up as your organisation grows",
      intro:
        "Rubion helps leadership teams plan, prioritise and deliver technology change — from strategy and architecture to implementation oversight.",
    },
    overview: {
      status: "draft",
      paragraphs: [
        "Large organisations rarely struggle for lack of technology. They struggle with systems that do not connect, projects that drift from their purpose, and investments that are hard to measure. Enterprise IT consulting brings structure to those decisions.",
        "This service is for executive teams, IT leaders and transformation offices in enterprises that need an independent, technically grounded partner. Rubion works with your stakeholders to understand where you are today, define where you need to be, and plan a realistic route between the two.",
        "Our approach is practical: clear assessments, recommendations tied to business outcomes, and delivery support that keeps programmes on scope. Every engagement is shaped around your organisation’s priorities, risk appetite and existing investments.",
      ],
    },
    subServices: {
      status: "placeholder",
      items: [
        "IT strategy and roadmap development",
        "Enterprise architecture review",
        "Digital transformation programme support",
        "Systems integration planning",
        "Technology vendor selection and procurement support",
        "IT governance and operating model design",
      ],
    },
    methodology: defaultMethodology,
    engagementModels: ["retainer", "project", "staff-augmentation"],
    relatedIndustries: ["finance-banking", "public-sector", "education"],
    inquiryCta: "Request a Consulting Engagement",
    seo: {
      title: "Enterprise IT Consulting & Digital Transformation",
      description:
        "Technology strategy, enterprise architecture and transformation support from Rubion Technologies for organisations modernising their systems and operations.",
    },
  },
  {
    slug: "government-technology",
    name: "Government Technology Solutions",
    shortName: "Government Technology",
    href: "/solutions/government-technology",
    icon: "bank",
    accent: "var(--color-deep-ruby)",
    summary:
      "ICT modernisation for ministries, agencies and public institutions, planned around accountability and public service delivery.",
    hero: {
      headline: "Technology that serves institutions and the citizens who rely on them",
      intro:
        "Rubion supports government bodies and public institutions to plan, procure and deliver ICT systems that are secure, accountable and built to last.",
    },
    overview: {
      status: "draft",
      paragraphs: [
        "Public institutions carry responsibilities that private organisations do not: transparent procurement, long system lifespans, strict data obligations and services that citizens depend on every day. Technology programmes in this environment need a partner who understands those constraints.",
        "This service is for ministries, departments and agencies, state and local government bodies, and public institutions planning ICT modernisation. Rubion works with programme owners and technical teams to define requirements, plan delivery and implement solutions that fit institutional processes.",
        "We emphasise documentation, governance and knowledge transfer, so that systems remain maintainable and accountable after delivery.",
      ],
    },
    subServices: {
      status: "placeholder",
      items: [
        "ICT modernisation planning",
        "E-government and digital service delivery",
        "Data management and records digitisation",
        "Secure government network infrastructure",
        "Technical procurement and requirements support",
        "Capacity building for public-sector ICT teams",
      ],
    },
    methodology: defaultMethodology,
    engagementModels: ["project", "retainer"],
    relatedIndustries: ["public-sector", "education"],
    inquiryCta: "Request a Consulting Engagement",
    seo: {
      title: "Government Technology Solutions",
      description:
        "ICT modernisation, digital public services and secure infrastructure for ministries, agencies and public institutions, delivered by Rubion Technologies.",
    },
  },
  {
    slug: "cybersecurity-cloud",
    name: "Cybersecurity & Cloud Infrastructure",
    shortName: "Cybersecurity & Cloud",
    href: "/solutions/cybersecurity-cloud",
    icon: "shield",
    accent: "var(--color-rich-crimson)",
    summary:
      "Security, resilience and cloud infrastructure that protect critical systems and support reliable operations.",
    hero: {
      headline: "Secure, resilient infrastructure for systems that cannot fail",
      intro:
        "Rubion helps organisations assess risk, strengthen security and plan cloud infrastructure that is reliable, compliant and cost-aware.",
    },
    overview: {
      status: "draft",
      paragraphs: [
        "As more operations move online, the cost of an outage or a breach grows. Organisations need infrastructure that stays available, data that stays protected, and clear visibility of the risks they carry.",
        "This service is for IT and security leaders in enterprises and institutions who need to strengthen their security posture, move workloads to the cloud, or make existing infrastructure more resilient. Rubion assesses your current environment, recommends proportionate controls and helps implement them.",
        "Our approach balances protection with practicality: security measures that people can work with, cloud architectures sized to real needs, and documentation that supports audits and regulatory obligations.",
      ],
    },
    subServices: {
      status: "placeholder",
      items: [
        "Security assessment and risk review",
        "Network and endpoint security",
        "Cloud migration and architecture",
        "Backup, disaster recovery and business continuity",
        "Identity and access management",
        "Data protection and compliance support",
      ],
    },
    methodology: defaultMethodology,
    engagementModels: ["project", "retainer", "staff-augmentation"],
    relatedIndustries: ["finance-banking", "public-sector"],
    inquiryCta: "Request a Consulting Engagement",
    seo: {
      title: "Cybersecurity & Cloud Infrastructure",
      description:
        "Security assessments, cloud architecture, disaster recovery and data protection from Rubion Technologies for organisations that depend on resilient systems.",
    },
  },
  {
    slug: "technology-distribution",
    name: "Technology Distribution & Partnerships",
    shortName: "Technology Distribution",
    href: "/solutions/technology-distribution",
    icon: "truck",
    accent: "var(--color-rose-facet)",
    summary:
      "Sourcing and supply of enterprise technology, backed by partnerships with technology vendors and channel partners.",
    hero: {
      headline: "The right technology, sourced and supported properly",
      intro:
        "Rubion works with technology manufacturers and channel partners to supply enterprise hardware, software and solutions — with the advice and support that should come with them.",
    },
    overview: {
      status: "draft",
      paragraphs: [
        "Buying enterprise technology involves more than a price list. Organisations need the right specification, genuine products, dependable delivery and someone accountable for support after the sale.",
        "This service is for procurement teams, IT departments and resellers who need a reliable source of enterprise technology. Rubion advises on specification, supplies products through its partner relationships and coordinates delivery, deployment and after-sales support.",
        "For technology vendors, Rubion offers a route to market through distribution, integration and channel partnerships. See the Partnerships page for the distribution programme.",
      ],
    },
    subServices: {
      status: "placeholder",
      items: [
        "Enterprise hardware supply",
        "Software licensing",
        "Solution specification and pre-sales advice",
        "Deployment and installation coordination",
        "After-sales support and warranty management",
        "Channel and reseller partnerships",
      ],
    },
    methodology: defaultMethodology,
    engagementModels: ["project"],
    relatedIndustries: ["finance-banking", "public-sector", "education"],
    inquiryCta: "Request a Consulting Engagement",
    seo: {
      title: "Technology Distribution & Partnerships",
      description:
        "Enterprise hardware, software licensing and solution supply from Rubion Technologies, with pre-sales advice, deployment and after-sales support.",
    },
  },
  {
    slug: "training-capacity-building",
    name: "Training, Workshops & Capacity Building",
    shortName: "Training & Capacity Building",
    href: "/solutions/training-capacity-building",
    icon: "graduation",
    accent: "var(--color-rose-gold)",
    summary:
      "Practical ICT training and capacity building for professionals, corporate teams and public institutions.",
    hero: {
      headline: "Building the skills to run and improve your technology",
      intro:
        "Rubion designs and delivers ICT training for individuals, corporate teams and government institutions — from foundational skills to certification preparation.",
    },
    overview: {
      status: "draft",
      paragraphs: [
        "Technology investments only pay off when people can use, maintain and improve them. Many organisations find that skills gaps, not systems, limit what they can achieve.",
        "This service is for professionals building ICT careers, organisations developing their teams, and public institutions strengthening internal capacity. Rubion offers public courses, workshops and custom programmes designed around your systems and objectives.",
        "Programmes are practical and outcome-focused, combining instruction with hands-on exercises. Browse current courses on the Training page or ask about a programme for your organisation.",
      ],
    },
    subServices: {
      status: "placeholder",
      items: [
        "Professional ICT courses",
        "Corporate training programmes",
        "Government and public-sector capacity building",
        "Certification preparation",
        "Workshops and bootcamps",
        "Training needs assessment",
      ],
    },
    methodology: defaultMethodology,
    engagementModels: ["project", "retainer"],
    relatedIndustries: ["education", "public-sector", "finance-banking"],
    inquiryCta: "Request a Consulting Engagement",
    seo: {
      title: "Training, Workshops & Capacity Building",
      description:
        "ICT training, corporate programmes, government capacity building and certification preparation from Rubion Technologies.",
    },
  },
  {
    slug: "products-platforms",
    name: "Products & Platforms",
    shortName: "Products & Platforms",
    href: "/products",
    icon: "cube",
    accent: "var(--color-obsidian)",
    summary:
      "Rubion’s proprietary software platforms. Product details will be published here as each platform launches.",
    hero: { headline: "", intro: "" },
    overview: { status: "draft", paragraphs: [] },
    subServices: { status: "draft", items: [] },
    methodology: { status: "draft", steps: [] },
    engagementModels: [],
    relatedIndustries: [],
    inquiryCta: "Request a Demo",
    seo: { title: "Products & Platforms", description: "" },
  },
];

/** Service arms that have their own /solutions/[slug] page. */
export const solutionPages = solutions.filter((s) => s.href.startsWith("/solutions/"));

export function getSolution(slug: string) {
  return solutionPages.find((s) => s.slug === slug);
}

export function getArmName(slug: string) {
  return solutions.find((s) => s.slug === slug)?.shortName ?? slug;
}
