/**
 * Content model. Mirrors the CMS content types in the PRD §7.1 so the local
 * content in src/content can be swapped for a headless CMS without UI changes.
 *
 * status:
 *  - "approved"    — confirmed in a Rubion source document or by the owner
 *  - "draft"       — descriptive copy written for review; contains no factual claims
 *  - "placeholder" — stands in for business facts Rubion has not supplied yet
 */
export type ContentStatus = "approved" | "draft" | "placeholder";

export type IconName =
  | "briefcase"
  | "bank"
  | "shield"
  | "truck"
  | "graduation"
  | "cube"
  | "buildings"
  | "book"
  | "handshake"
  | "target"
  | "lightbulb"
  | "check"
  | "users"
  | "globe"
  | "lock"
  | "chart"
  | "clock"
  | "map"
  | "phone"
  | "envelope"
  | "heartbeat"
  | "lightning"
  | "shopping"
  | "broadcast";

export type EngagementModel = "retainer" | "project" | "staff-augmentation";

export type ServiceArmSlug =
  | "enterprise-it-consulting"
  | "government-technology"
  | "cybersecurity-cloud"
  | "technology-distribution"
  | "training-capacity-building"
  | "products-platforms";

export interface ServiceArm {
  slug: ServiceArmSlug;
  name: string;
  shortName: string;
  href: string;
  icon: IconName;
  /** Decorative accent used for card rules only (never text). */
  accent: string;
  summary: string;
  hero: { headline: string; intro: string };
  overview: { paragraphs: string[]; status: ContentStatus };
  subServices: { items: string[]; status: ContentStatus };
  methodology: { steps: { title: string; text: string }[]; status: ContentStatus };
  engagementModels: EngagementModel[];
  relatedIndustries: string[];
  inquiryCta: string;
  seo: { title: string; description: string };
}

export interface Industry {
  slug: string;
  name: string;
  phase: 1 | 2;
  icon: IconName;
  summary: string;
  challenges: string[];
  relevantArms: ServiceArmSlug[];
  status: ContentStatus;
}

export interface CaseStudy {
  slug: string;
  title: string;
  clientLabel: string;
  industry: string;
  serviceArm: ServiceArmSlug;
  summary: string;
  challenge: string;
  solution: string;
  scope?: string;
  technology?: string[];
  outcomes: { value: string; label: string }[];
  testimonial?: { quote: string; attribution: string };
  featured?: boolean;
  status: ContentStatus;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  author: { name: string; role: string };
  publishedAt: string;
  updatedAt?: string;
  body: { type: "p" | "h2" | "h3"; text: string }[];
  status: ContentStatus;
}

export type CourseCategory =
  | "Professional ICT"
  | "Corporate"
  | "Government"
  | "Certification Prep";

export interface Course {
  slug: string;
  title: string;
  category: CourseCategory;
  summary: string;
  audience: string;
  prerequisites: string;
  duration: string;
  deliveryMode: string;
  schedule: string;
  price: string;
  curriculum: string[];
  status: ContentStatus;
}

export interface Workshop {
  title: string;
  date: string;
  location: string;
  courseSlug?: string;
  status: ContentStatus;
}

export interface Job {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  description: string[];
  requirements: string[];
  postedAt: string;
  closingDate?: string;
  status: ContentStatus;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  /** Key in src/content/images.ts */
  photo?: import("@/content/images").PhotoName;
  linkedin?: string;
  status: ContentStatus;
}

export interface Partner {
  name: string;
  logo?: string;
  description: string;
  type: "Technology" | "Distribution" | "Integration" | "Channel";
  url?: string;
  status: ContentStatus;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  audience: string;
  overview: string[];
  features: { title: string; text: string }[];
  useCases: { title: string; text: string }[];
  pricing: string;
  externalUrl?: string;
  lifecycle: "coming-soon" | "pilot" | "live";
  status: ContentStatus;
}
