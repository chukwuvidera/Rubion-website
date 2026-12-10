import type {
  Article,
  CaseStudy,
  Course,
  Job,
  Partner,
  Product,
  TeamMember,
  Workshop,
} from "@/types/content";
import { site } from "./site";

/**
 * Collections that will come from the CMS (PRD §7.1).
 *
 * Every entry below is a PLACEHOLDER that shows the page templates working.
 * None of it is real Rubion business content. Placeholder entries are listed
 * only while NEXT_PUBLIC_SHOW_PLACEHOLDERS is not "false" (see src/lib/placeholders.ts),
 * so production can be built with them hidden. Replace them with approved content.
 */

export const caseStudies: CaseStudy[] = [
  {
    slug: "placeholder-financial-services-security",
    title: "[Placeholder] Strengthening security for a financial services organisation",
    clientLabel: "[Anonymised client — financial services]",
    industry: "finance-banking",
    serviceArm: "cybersecurity-cloud",
    summary: "[One-sentence summary of the engagement, to be supplied by Rubion.]",
    challenge: "[What problem did the client face? To be supplied from an approved Rubion project.]",
    solution: "[What did Rubion design and deliver? To be supplied from an approved Rubion project.]",
    scope: "[Scope of work and Rubion’s role.]",
    technology: ["[Technology used, if approved for publication]"],
    outcomes: [
      { value: "[Metric]", label: "[Verified outcome]" },
      { value: "[Metric]", label: "[Verified outcome]" },
    ],
    featured: true,
    status: "placeholder",
  },
  {
    slug: "placeholder-public-sector-modernisation",
    title: "[Placeholder] ICT modernisation for a public institution",
    clientLabel: "[Anonymised client — public sector]",
    industry: "public-sector",
    serviceArm: "government-technology",
    summary: "[One-sentence summary of the engagement, to be supplied by Rubion.]",
    challenge: "[What problem did the client face? To be supplied from an approved Rubion project.]",
    solution: "[What did Rubion design and deliver? To be supplied from an approved Rubion project.]",
    outcomes: [{ value: "[Metric]", label: "[Verified outcome]" }],
    status: "placeholder",
  },
  {
    slug: "placeholder-education-capacity-building",
    title: "[Placeholder] Capacity building for an education institution",
    clientLabel: "[Anonymised client — education]",
    industry: "education",
    serviceArm: "training-capacity-building",
    summary: "[One-sentence summary of the engagement, to be supplied by Rubion.]",
    challenge: "[What problem did the client face? To be supplied from an approved Rubion project.]",
    solution: "[What did Rubion design and deliver? To be supplied from an approved Rubion project.]",
    outcomes: [{ value: "[Metric]", label: "[Verified outcome]" }],
    status: "placeholder",
  },
];

const placeholderBody: Article["body"] = [
  {
    type: "p",
    text: "[Placeholder article. This page shows the Insights article template. The published article — written or approved by Rubion — will replace this text.]",
  },
  { type: "h2", text: "[Section heading]" },
  {
    type: "p",
    text: "[Article body. Insights should be useful to Rubion’s audiences: enterprise IT leaders, public institutions, partners and training prospects.]",
  },
  { type: "h2", text: "[Section heading]" },
  { type: "p", text: "[Article body.]" },
];

export const articles: Article[] = [
  {
    slug: "placeholder-insight-one",
    title: "[Placeholder] First Insights article",
    excerpt: "[A one- or two-sentence summary of the article, shown on cards and in search results.]",
    category: "ICT Commentary",
    tags: ["[Tag]"],
    author: { name: "[Author name]", role: "[Author role]" },
    publishedAt: "2026-12-01",
    body: placeholderBody,
    status: "placeholder",
  },
  {
    slug: "placeholder-insight-two",
    title: "[Placeholder] Second Insights article",
    excerpt: "[A one- or two-sentence summary of the article, shown on cards and in search results.]",
    category: "Articles",
    tags: ["[Tag]"],
    author: { name: "[Author name]", role: "[Author role]" },
    publishedAt: "2026-11-15",
    body: placeholderBody,
    status: "placeholder",
  },
  {
    slug: "placeholder-insight-three",
    title: "[Placeholder] Third Insights article",
    excerpt: "[A one- or two-sentence summary of the article, shown on cards and in search results.]",
    category: "Whitepapers",
    tags: ["[Tag]"],
    author: { name: "[Author name]", role: "[Author role]" },
    publishedAt: "2026-11-01",
    body: placeholderBody,
    status: "placeholder",
  },
];

/** Insights categories from PRD §2.1. */
export const articleCategories = ["Articles", "Whitepapers", "ICT Commentary"] as const;

/** Training catalogue categories from PRD §3.9. */
export const courseCategories = ["Professional ICT", "Corporate", "Government", "Certification Prep"] as const;

export const courses: Course[] = [
  {
    slug: "placeholder-professional-ict-course",
    title: "[Placeholder] Professional ICT course",
    category: "Professional ICT",
    summary: "[Course description, to be supplied by the Rubion training team.]",
    audience: "[Who the course is for]",
    prerequisites: "[Prerequisites]",
    duration: "[Duration]",
    deliveryMode: "[In-person / Virtual / Hybrid]",
    schedule: "[Dates and times]",
    price: "[Price — publish only once approved]",
    curriculum: ["[Module 1]", "[Module 2]", "[Module 3]"],
    status: "placeholder",
  },
  {
    slug: "placeholder-certification-prep-course",
    title: "[Placeholder] Certification preparation course",
    category: "Certification Prep",
    summary: "[Course description, to be supplied by the Rubion training team.]",
    audience: "[Who the course is for]",
    prerequisites: "[Prerequisites]",
    duration: "[Duration]",
    deliveryMode: "[In-person / Virtual / Hybrid]",
    schedule: "[Dates and times]",
    price: "[Price — publish only once approved]",
    curriculum: ["[Module 1]", "[Module 2]", "[Module 3]"],
    status: "placeholder",
  },
];

/** Upcoming public workshops (PRD §3.9). None supplied yet. */
export const workshops: Workshop[] = [];

export const jobs: Job[] = [
  {
    slug: "placeholder-open-role",
    title: "[Placeholder] Open role",
    department: "[Department]",
    location: "[Location / work mode]",
    type: "[Employment type]",
    summary: "[One-sentence role summary. Roles are published only when HR confirms them.]",
    description: ["[Full role description.]"],
    requirements: ["[Requirement]", "[Requirement]"],
    postedAt: "2026-12-01",
    status: "placeholder",
  },
];

/** Benefits (PRD §3.11). Not supplied yet. */
export const benefits: string[] = [];

export const team: TeamMember[] = [
  {
    name: site.founder.name,
    /** Role, bio and portrait from the owner's Figma file (About page, Dec 2026). Not yet confirmed: keep the placeholder status until approved. */
    role: "Founder & Chief Executive",
    bio: "Praise has spent over a decade at the intersection of enterprise technology and organisational transformation across West Africa. Before founding Rubion, he led infrastructure programmes for multinational corporations and advised public sector bodies on digital strategy.",
    photo: "founder",
    status: "placeholder",
  },
];

/** Technology partners — shown only with written permission (PRD §3.1, C5). */
export const partners: Partner[] = [];

/** Certifications, accreditations and awards (PRD §3.2). None supplied yet. */
export const certifications: { name: string; issuer: string; year?: string }[] = [];
export const awards: { name: string; issuer: string; year: string }[] = [];

export const products: Product[] = [
  {
    slug: "placeholder-platform",
    name: "[Placeholder] Rubion platform",
    tagline: "[Product tagline]",
    audience: "[Who the product is for]",
    overview: [
      "[Problem the product solves.]",
      "[Who it is for and the core value it delivers.]",
    ],
    features: [
      { title: "[Feature]", text: "[What it does]" },
      { title: "[Feature]", text: "[What it does]" },
      { title: "[Feature]", text: "[What it does]" },
    ],
    useCases: [
      { title: "[Use case]", text: "[Industry context]" },
      { title: "[Use case]", text: "[Industry context]" },
      { title: "[Use case]", text: "[Industry context]" },
    ],
    pricing: "Contact for pricing",
    lifecycle: "coming-soon",
    status: "placeholder",
  },
];
