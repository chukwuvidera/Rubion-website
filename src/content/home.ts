import type { ContentStatus } from "@/types/content";
import { photos, type Photo } from "./images";

/**
 * Home page copy, taken word for word from the owner's Figma file (Homepage frame,
 * node 267:15635, December 2026). The owner asked for the Figma text as it is
 * (2026-12-11). Much of it is design filler: the figures, the case studies and the
 * service descriptions are not confirmed facts, so those entries are placeholders
 * and are hidden when NEXT_PUBLIC_SHOW_PLACEHOLDERS=false.
 */

export const homeHero = {
  title: "Building structured digital solutions for enterprises",
  intro:
    "Transforming African businesses through high-performance ICT solutions, strategic consulting, and robust operational frameworks.",
  strip: "Architectures designed for massive throughput, ensuring your infrastructure grows seamlessly with your operations.",
};

/** The Figma file repeats this subtitle under most section headings. */
export const homeSubtitle = homeHero.intro;

/** "Meet your enterprise expert" cards. They describe how Rubion works and make no measurable claims. */
export const precisionCards = [
  {
    title: "Structured Delivery",
    text: "Rigorous, methodology-driven execution ensuring complex transformations are delivered on time and within scope.",
    tone: "ruby",
  },
  {
    title: "Enterprise Scale",
    text: "Architectures designed for massive throughput, ensuring your infrastructure grows seamlessly with your operations.",
    tone: "champagne",
  },
  {
    title: "Local Expertise",
    text: "Deep understanding of the Pan-African regulatory landscape, compliance requirements, and market dynamics.",
    tone: "rose-gold",
  },
] as const;

export interface HomeService {
  eyebrow: string;
  title: string;
  text: string;
  /** Closest existing service page (owner chose the four Figma services, 2026-12-11). */
  href: string;
  photo: Photo;
  status: ContentStatus;
}

/**
 * The four services named in the Figma file. The descriptions are the Figma text,
 * which does not always match the title (for example "Technology Partnerships"),
 * so they stay placeholders until Rubion supplies its own wording.
 */
export const homeServices: HomeService[] = [
  {
    eyebrow: "Building",
    title: "Custom Software Development",
    text: "Rigorous, methodology-driven execution ensuring complex transformations are delivered on time and within scope.",
    href: "/solutions/enterprise-it-consulting",
    photo: photos.townAerial,
    status: "placeholder",
  },
  {
    eyebrow: "Performance",
    title: "Managed IT",
    text: "Enterprise-grade security solutions protecting critical infrastructure from evolving cyber threats.",
    href: "/solutions/cybersecurity-cloud",
    photo: photos.road,
    status: "placeholder",
  },
  {
    eyebrow: "Performance",
    title: "Technology Partnerships",
    text: "Professional development programs in emerging technologies and industry certifications.",
    href: "/solutions/technology-distribution",
    photo: photos.cottage,
    status: "placeholder",
  },
  {
    eyebrow: "Performance",
    title: "Security Advisory",
    text: "Innovative software solutions designed specifically for the African enterprise market.",
    href: "/solutions/cybersecurity-cloud",
    photo: photos.parkPath,
    status: "placeholder",
  },
];

/** "Rubion Figures". Figma sample numbers, not Rubion data. */
export const homeFigures = {
  status: "placeholder" as ContentStatus,
  text: "We partnered with one of the continent's leading financial institutions to migrate their monolithic legacy systems to a modern, resilient microservices architecture without a single second of operational downtime.",
  stats: [
    { value: "99.9%", label: "Client Satisfaction" },
    { value: "5+", label: "Organizations served" },
    { value: "85%", label: "Growth in business revenue" },
    { value: "Zero", label: "Compliance breaches" },
  ],
};

export interface HomeCaseStudy {
  title: string;
  text: string;
  tags?: string[];
  photo: Photo;
  status: ContentStatus;
}

/**
 * "What we've built". The Figma file uses template sample cards here. The text is
 * kept as the owner asked; the template's video and tutorial thumbnails are
 * replaced with Rubion's own photography.
 */
export const homeCaseStudies = {
  intro: "A structured, methodology-driven process ensuring complex IT transformations are delivered on time and within scope.",
  featured: {
    title: "Software AI solution for product designers",
    text: "A short and snappy video series giving you all the tips and tricks to get up and running with Relume in the shortest amount of time possible.",
    tags: ["AI development", "Vibe coding"],
    photo: photos.servers,
    status: "placeholder",
  } satisfies HomeCaseStudy,
  more: [
    {
      title: "New to Figma?",
      text: "Get started with “Figma for beginners” tutorials.",
      photo: photos.poleCamera,
      status: "placeholder",
    },
    {
      title: "Customize Figma Kit",
      text: "Learn how to customize the Figma Kit and speed up your Figma workflow.",
      photo: photos.telescope,
      status: "placeholder",
    },
    {
      title: "Best Practice Guides",
      text: "A collection of deep-dive guides to help you make the most of Figma.",
      photo: photos.bridge,
      status: "placeholder",
    },
  ] satisfies HomeCaseStudy[],
};

export const homeCta = {
  title: "Ready to restructure your technological foundation?",
  text: "Speak with our senior consultants to understand how Rubion can drive operational excellence within your organization.",
};
