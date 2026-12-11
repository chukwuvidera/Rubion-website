import type { ContentStatus, EngagementModel, ServiceArm, ServiceArmSlug } from "@/types/content";
import type { PhotoName } from "./images";
import { solutionPages } from "./solutions";
import { servicePages, type ServicePage } from "./service-pages";

/**
 * One service page as the template renders it (`src/app/solutions/[slug]/page.tsx`).
 * The layout follows the Services frames in the owner's Figma file (December 2026):
 * photo banner, two statements, overview, audience, approach, what's included,
 * how we engage, case study and a closing call to action.
 */
export interface ServiceDetail {
  slug: string;
  href: string;
  /** Full name: H1 and the engagement form's "Service of interest". */
  name: string;
  shortName: string;
  summary: string;
  status: ContentStatus;
  seo: { title: string; description: string };
  hero: { overline: string; subtitle: string; photo: PhotoName };
  statements: {
    first: string;
    second: string;
    /** Which side the first statement sits on; the second takes the other side. */
    firstAlign: "left" | "right";
    /** Short line under the second statement (Managed IT). */
    tagline?: string;
  };
  overview: {
    subtitle?: string;
    paragraphs: string[];
    /** Photo beside the overview, or a "technologies" panel in its place (Technology Partnerships). */
    photo?: PhotoName;
    technologies?: { title: string; items: string[]; status: ContentStatus };
  };
  audience: { subtitle?: string; items: string[]; photo: PhotoName; photoSide: "left" | "right" };
  approach?: {
    intro: string;
    text: string;
    tone: "ruby" | "midnight";
    /** stacked: heading above a full-width card; side: heading beside the card; center: centred heading above the card. */
    layout: "stacked" | "side" | "center";
  };
  included: {
    status: ContentStatus;
    intro?: string;
    /** center: centred heading above the accordion; side: heading on the left, accordion on the right. */
    layout: "center" | "side";
    groups: { title: string; description?: string; items: string[] }[];
  };
  engagement: { overline: string; text: string; processTitle?: string; steps: { title: string; text: string }[] };
  /** Case study shown on the page. Without one, the template uses the case-study collection. */
  caseStudy?: {
    status: ContentStatus;
    title: string;
    summary: string;
    outcomes: { value: string; label: string }[];
    photo: PhotoName;
  };
  closing: { title: string; text: string[] };
  /** Label of the main call to action. */
  inquiryCta: string;
  /** Service arms only (PRD §5.2): engagement models, related industries and case studies by arm. */
  arm?: { slug: ServiceArmSlug; engagementModels: EngagementModel[]; relatedIndustries: string[] };
}

/** Figma sample case study, repeated on every Services frame. Not a Rubion project: placeholder. */
const figmaCaseStudy: ServiceDetail["caseStudy"] = {
  status: "placeholder",
  title: "End-to-End IT Support for a Multi-Location Business",
  summary: "Comprehensive IT infrastructure, cloud migration, and digital transformation services tailored for large organizations.",
  outcomes: [
    { value: "72%", label: "Reduction in month-end reconciliation time" },
    { value: "3x", label: "Increase in load processing capacity" },
    { value: "Zero", label: "Regulatory reporting errors post-launch" },
  ],
  photo: "poleCamera",
};

const figmaApproachIntro =
  "Choose the engagement model that fits your team's capacity, timeline, and how much you want us involved";

/**
 * The four services designed in the owner's Figma file (Services frames, December 2026),
 * with the Figma text word for word (owner, 2026-12-11). The copy is DRAFT for Rubion to
 * approve. Some Figma text is repeated from another frame (for example the process step
 * descriptions on Managed IT and Security Advisory, and the closing text on Technology
 * Partnerships); it is kept as designed. Scope items Figma leaves empty are placeholders.
 */
export const figmaServices: ServiceDetail[] = [
  {
    slug: "custom-software-development",
    href: "/solutions/custom-software-development",
    name: "Custom Software Development",
    shortName: "Custom Software Development",
    summary: "Software built around your business, not the other way around.",
    status: "draft",
    seo: {
      title: "Custom Software Development",
      description:
        "Rubion designs and develops custom software tailored to your operations, workflows and business objectives: discovery, design, development, integration and launch.",
    },
    hero: {
      overline: "Building for businesses",
      subtitle: "Software Built Around Your Business. Not the Other Way Around",
      photo: "smoke",
    },
    statements: {
      first:
        "Most businesses end up adapting their processes to fit generic software. The result is inefficiency, workarounds, disconnected systems, and limitations that slow growth.",
      second:
        "Rubion designs and develops custom software tailored to your unique operations, workflows, and business objectives, helping you automate processes, improve efficiency, and create digital products that deliver measurable value.",
      firstAlign: "left",
    },
    overview: {
      subtitle: "Software Designed for the Way You Work",
      paragraphs: [
        "Every business operates differently. Off-the-shelf solutions may solve common problems, but they rarely address the complexities that make your organization unique.",
        "Our Custom Software Development service helps businesses create purpose-built digital solutions that align with their goals, processes, users, and growth plans. Whether you're digitizing internal operations, launching a customer-facing platform, or replacing legacy systems, we build software that fits your business.",
      ],
      photo: "conservatory",
    },
    audience: {
      subtitle: "Built for massive throughput and high availability.",
      items: [
        "Growing businesses with unique operational workflows",
        "Startups building digital products and platforms",
        "Organizations replacing manual or fragmented processes",
        "Enterprises requiring system integrations and automation",
        "Businesses looking to gain a competitive advantage through technology",
      ],
      photo: "tree",
      photoSide: "left",
    },
    included: {
      status: "placeholder",
      intro: "Software Designed for the Way You Work",
      layout: "center",
      groups: [
        {
          title: "Discovery & Solution Architecture",
          items: [
            "Business requirements gathering",
            "Process and workflow mapping",
            "Technical solution planning",
            "System architecture design",
            "Product strategy workshops",
          ],
        },
        { title: "Custom Application Development", items: [] },
        { title: "Mobile & Cross-Platform Solutions", items: [] },
        { title: "Systems Integration", items: [] },
        { title: "Automation & Optimization", items: [] },
        { title: "Quality Assurance & Deployment", items: [] },
      ],
    },
    engagement: {
      overline: "Structured Project Delivery",
      text: "Custom software projects require clarity, accountability, and structured delivery. That's why we operate using a project-based engagement model with clearly defined milestones.",
      steps: [
        { title: "Phase 1: Discovery & Planning", text: "We assess requirements, define scope, identify risks, and create a delivery roadmap." },
        {
          title: "Phase 2: Design & Validation",
          text: "User flows, wireframes, prototypes, and solution validation are completed before development begins.",
        },
        {
          title: "Phase 3: Development",
          text: "Software is developed in structured milestones with regular demonstrations and stakeholder reviews.",
        },
        { title: "Phase 4: Launch & Handover", text: "Final testing, deployment, documentation, and knowledge transfer." },
      ],
    },
    caseStudy: figmaCaseStudy,
    inquiryCta: "Start a Project",
    closing: {
      title: "Ready to Build Software That Fits Your Business?",
      text: [
        "Whether you're launching a new digital product, modernizing operations, or solving a complex business challenge, Rubion can help you build the right solution.",
      ],
    },
  },
  {
    slug: "managed-it",
    href: "/solutions/managed-it",
    name: "Managed IT",
    shortName: "Managed IT",
    summary: "Reliable technology support that keeps your business running.",
    status: "draft",
    seo: {
      title: "Managed IT Services",
      description:
        "Rubion's Managed IT service proactively manages, supports and improves your IT environment through a monthly retainer: helpdesk, monitoring, security and reporting.",
    },
    hero: {
      overline: "Building for businesses",
      subtitle: "Reliable Technology Support That Keeps Your Business Running",
      photo: "cityCranes",
    },
    statements: {
      first: "Technology issues shouldn't slow down your team, disrupt operations, or create unnecessary risk.",
      second:
        "With Rubion's Managed IT Services, you gain a dedicated technology partner that proactively manages, supports, and improves your IT environment, so your team can focus on running the business.",
      firstAlign: "right",
      tagline: "We don't just set up your systems. We stay with you.",
    },
    overview: {
      subtitle: "Ongoing IT Support for Growing Businesses",
      paragraphs: [
        "Managed IT is a continuous support service designed to keep your technology infrastructure secure, efficient, and dependable.",
        "Rather than waiting for problems to occur, we take a proactive approach, monitoring systems, resolving issues, maintaining security, and providing expert guidance as your business evolves.",
      ],
      photo: "conservatory",
    },
    audience: {
      subtitle: "Built for massive throughput and high availability.",
      items: [
        "Small and medium-sized businesses",
        "Growing organizations without an in-house IT team",
        "Businesses seeking dependable technology support",
        "Companies looking to improve security and uptime",
        "Organizations scaling their operations and infrastructure",
      ],
      photo: "tree",
      photoSide: "left",
    },
    approach: {
      intro: figmaApproachIntro,
      text: "We work as an extension of your team, providing ongoing technical support, system maintenance, and strategic guidance through a recurring service model that adapts to your business needs.",
      tone: "ruby",
      layout: "stacked",
    },
    included: {
      status: "placeholder",
      intro: "Software Designed for the Way You Work",
      layout: "center",
      groups: [
        {
          title: "Month-to-Month IT Management",
          items: [
            "Helpdesk and user support",
            "Remote troubleshooting and issue resolution",
            "Device and workstation management",
            "User account administration",
            "Software installation and updates",
          ],
        },
        { title: "Infrastructure Monitoring", items: [] },
        { title: "Security & Protection", items: [] },
        { title: "IT Advisory", items: [] },
        { title: "Reporting", items: [] },
      ],
    },
    engagement: {
      overline: "Retainer-Based Partnership",
      text: "Managed IT is delivered through a recurring monthly retainer that provides ongoing access to our team, tools, and expertise. Every engagement begins with an assessment of your current environment, followed by the implementation of a tailored support plan.",
      processTitle: "What happens each month",
      steps: [
        { title: "Proactive monitoring and maintenance", text: "We assess requirements, define scope, identify risks, and create a delivery roadmap." },
        {
          title: "Technical support and issue resolution",
          text: "User flows, wireframes, prototypes, and solution validation are completed before development begins.",
        },
        {
          title: "Security reviews and updates",
          text: "Software is developed in structured milestones with regular demonstrations and stakeholder reviews.",
        },
        { title: "System performance checks", text: "Final testing, deployment, documentation, and knowledge transfer." },
        { title: "Monthly reporting and recommendations", text: "Final testing, deployment, documentation, and knowledge transfer." },
      ],
    },
    caseStudy: figmaCaseStudy,
    inquiryCta: "Start a Project",
    closing: {
      title: "Your Technology Partner, Every Month",
      text: [
        "Technology works best when it's consistently maintained, monitored, and supported.",
        "With Rubion's Managed IT Services, you gain a team that stays involved long after implementation, helping your systems remain secure, reliable, and ready for growth.",
      ],
    },
  },
  {
    slug: "technology-partnerships",
    href: "/solutions/technology-partnerships",
    name: "Technology Partnerships",
    shortName: "Technology Partnerships",
    summary: "The right technology is only powerful when it's implemented correctly.",
    status: "draft",
    seo: {
      title: "Technology Partnerships",
      description:
        "Rubion helps organisations select, implement, customise and optimise established platforms, from e-commerce to business operations and integrations.",
    },
    hero: {
      overline: "Building for businesses",
      subtitle: "The Right Technology Is Only Powerful When It's Implemented Correctly",
      photo: "staircase",
    },
    statements: {
      first:
        "Choosing a platform is only the first step. Success comes from knowing how to configure, integrate, customize, and scale it to meet your business goals.",
      second:
        "Rubion partners with leading technology platforms to help organizations launch faster, operate more efficiently, and maximize the value of their technology investments.",
      firstAlign: "right",
    },
    overview: {
      paragraphs: [
        "Our technology partnerships enable us to deliver trusted, scalable solutions using proven platforms while tailoring each implementation to the unique needs of our clients.",
        "From e-commerce and digital experiences to business operations and integrations, we help organizations select, implement, customize, and optimize the technologies that power growth.",
      ],
      // Figma shows brand logos here. Logos need the owners' written permission (PRD §3.1),
      // so the platforms are listed by name until partnerships are confirmed.
      technologies: {
        title: "Technologies We Build With",
        status: "placeholder",
        items: ["Shopify", "Microsoft 365", "Google Workspace", "WordPress", "HubSpot", "Salesforce", "AWS", "Azure"],
      },
    },
    audience: {
      subtitle: "Built for massive throughput and high availability.",
      items: [
        "Businesses launching new digital initiatives",
        "Retail and e-commerce brands",
        "Growing organizations seeking scalable platforms",
        "Companies looking to modernize operations",
        "Businesses requiring platform customization and integrations",
      ],
      photo: "tree",
      photoSide: "right",
    },
    approach: {
      intro: figmaApproachIntro,
      text: "We combine platform expertise with business-focused consulting to ensure technology decisions support long-term growth. Rather than forcing businesses into rigid solutions, we configure and extend platforms to align with operational needs and strategic objectives.",
      tone: "midnight",
      layout: "center",
    },
    included: {
      status: "placeholder",
      layout: "side",
      groups: [
        {
          title: "Shopify Solutions",
          description: "Our primary platform partnership focuses on delivering powerful commerce experiences through Shopify.",
          items: [
            "Shopify store setup and configuration",
            "Shopify website design and development",
            "Shopify theme customization",
            "Ongoing Shopify support and maintenance",
            "Shopify app integrations",
            "Checkout and conversion optimization",
            "Store migrations",
          ],
        },
        {
          title: "Other solutions we provide",
          description: "We also deliver solutions using a range of established platforms and technologies, including:",
          items: [
            "Microsoft 365",
            "Google Workspace",
            "WordPress",
            "HubSpot",
            "CRM and ERP systems",
            "Salesforce",
            "AWS",
            "Azure",
            "Payment and financial technology platforms",
            "Custom API ecosystems",
          ],
        },
        { title: "Integration & Optimization", items: [] },
      ],
    },
    engagement: {
      overline: "Project-Based Delivery",
      text: "Technology partnership engagements are typically delivered through clearly defined projects, from platform implementation and migration to customization and optimization.",
      processTitle: "Typical Engagement Process",
      steps: [
        { title: "Discovery & Planning", text: "We assess requirements, business goals, and platform fit." },
        {
          title: "Configuration & Implementation",
          text: "Platforms are configured, customized, and integrated to support business operations.",
        },
        { title: "Testing & Launch", text: "Solutions are validated, deployed, and prepared for production use." },
        {
          title: "Ongoing Support (Optional)",
          text: "Where required, we provide ongoing support, enhancements, and optimization after launch.",
        },
      ],
    },
    caseStudy: figmaCaseStudy,
    inquiryCta: "Start a Project",
    closing: {
      title: "Your Technology Partner, Every Month",
      text: [
        "Technology works best when it's consistently maintained, monitored, and supported.",
        "With Rubion's Managed IT Services, you gain a team that stays involved long after implementation, helping your systems remain secure, reliable, and ready for growth.",
      ],
    },
  },
  {
    slug: "security-advisory",
    href: "/solutions/security-advisory",
    name: "Security Advisory",
    shortName: "Security Advisory",
    summary: "Understand your security risks before they become business risks.",
    status: "draft",
    seo: {
      title: "Security Advisory",
      description:
        "Rubion's Security Advisory service assesses your security posture, identifies risk and builds practical strategies to strengthen resilience, governance and compliance.",
    },
    hero: {
      overline: "Building for businesses",
      subtitle: "Understand Your Security Risks Before They Become Business Risks",
      photo: "bridge",
    },
    statements: {
      first:
        "Many organizations know security matters but lack visibility into where vulnerabilities, gaps, and operational risks exist within their technology environment.",
      second:
        "Rubion helps businesses assess their security posture, identify areas of risk, and develop practical strategies to strengthen resilience, improve governance, and support compliance objectives.",
      firstAlign: "left",
    },
    overview: {
      subtitle: "Security Guidance for Growing Organizations",
      paragraphs: [
        "Our Security Advisory service helps organizations understand, evaluate, and improve their cybersecurity readiness through assessments, reviews, and strategic recommendations.",
        "Rather than focusing on security tools alone, we help businesses align technology, processes, and governance practices to reduce risk and support long-term operational resilience.",
      ],
      photo: "conservatory",
    },
    audience: {
      items: [
        "Small and medium-sized businesses",
        "Organizations with growing technology footprints",
        "Businesses preparing for audits or compliance initiatives",
        "Leadership teams seeking security visibility",
        "Organizations looking to strengthen security governance",
      ],
      photo: "tree",
      photoSide: "left",
    },
    approach: {
      intro: figmaApproachIntro,
      text: "We begin by assessing your current environment, identifying risks and gaps, and providing prioritized recommendations that are practical, achievable, and aligned with your business objectives.",
      tone: "midnight",
      layout: "side",
    },
    included: {
      status: "placeholder",
      intro: "Software Designed for the Way You Work",
      layout: "center",
      groups: [
        {
          title: "Security Assessments",
          items: [
            "Security posture reviews",
            "Infrastructure security assessments",
            "Cloud security reviews",
            "Access and identity management assessments",
            "Security maturity evaluations",
          ],
        },
        { title: "Risk & Governance Advisory", items: [] },
        { title: "Compliance Readiness Support", items: [] },
        { title: "Security Strategy", items: [] },
        { title: "Reporting & Recommendations", items: [] },
      ],
    },
    engagement: {
      overline: "Project-Based Assessments",
      text: "Security Advisory engagements are typically delivered as structured assessment and consulting projects.",
      processTitle: "Our Process",
      steps: [
        { title: "Discovery", text: "We assess requirements, define scope, identify risks, and create a delivery roadmap." },
        {
          title: "Assessment",
          text: "User flows, wireframes, prototypes, and solution validation are completed before development begins.",
        },
        {
          title: "Findings & Recommendations",
          text: "Software is developed in structured milestones with regular demonstrations and stakeholder reviews.",
        },
        { title: "Roadmap Planning", text: "Final testing, deployment, documentation, and knowledge transfer." },
      ],
    },
    caseStudy: figmaCaseStudy,
    inquiryCta: "Start a Project",
    closing: {
      title: "Build Security on a Strong Foundation",
      text: [
        "Effective cybersecurity starts with understanding where risks exist and what actions will create the greatest impact. Rubion's Security Advisory service provides the clarity, guidance, and strategic direction organizations need to strengthen security with confidence.",
      ],
    },
  },
];

/** A PRD service arm in the same page shape (copy from solutions.ts and service-pages.ts). */
function armDetail(arm: ServiceArm, page: ServicePage): ServiceDetail {
  return {
    slug: arm.slug,
    href: arm.href,
    name: arm.name,
    shortName: arm.shortName,
    summary: arm.summary,
    status: page.status,
    seo: arm.seo,
    hero: { overline: "Solutions for organisations", subtitle: arm.hero.headline, photo: page.images.hero },
    statements: { first: page.problem, second: page.promise, firstAlign: "left" },
    overview: { subtitle: page.overviewSubtitle, paragraphs: arm.overview.paragraphs, photo: page.images.overview },
    audience: { ...page.audience, photo: page.images.audience, photoSide: "left" },
    approach: {
      intro: "Every engagement is shaped around your organisation’s capacity, timeline and objectives.",
      text: page.approach,
      tone: "ruby",
      layout: "side",
    },
    included: { ...page.included, layout: "center" },
    engagement: {
      ...page.engagement,
      steps: arm.methodology.steps.map((step, i) => ({ title: `Phase ${i + 1}: ${step.title}`, text: step.text })),
    },
    inquiryCta: arm.inquiryCta,
    closing: { title: page.closing.title, text: [page.closing.text] },
    arm: { slug: arm.slug, engagementModels: arm.engagementModels, relatedIndustries: arm.relatedIndustries },
  };
}

/** Every page served by /solutions/[slug]: the PRD service arms, then the Figma services. */
export const serviceDetails: ServiceDetail[] = [
  ...solutionPages.flatMap((arm) => {
    const page = servicePages[arm.slug];
    return page ? [armDetail(arm, page)] : [];
  }),
  ...figmaServices,
];

export function getServiceDetail(slug: string) {
  return serviceDetails.find((s) => s.slug === slug);
}
