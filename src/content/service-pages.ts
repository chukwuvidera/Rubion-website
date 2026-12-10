import type { ContentStatus, ServiceArmSlug } from "@/types/content";
import type { PhotoName } from "@/content/images";

/**
 * Long-form content for the /solutions/[slug] pages, laid out after the
 * Services frames in the owner's Rubion Figma file (Dec 2026): photo banner,
 * two statements, overview, audience, approach, what's included, engagement,
 * case study and closing call to action.
 *
 * Copy status: DRAFT for Rubion to review. Where a Figma service matches a PRD
 * service, its wording is reused (Security Advisory → Cybersecurity & Cloud,
 * Technology Partnerships → Technology Distribution). The "What's included"
 * groups are PLACEHOLDERS: proposed scope to confirm, not confirmed offerings.
 */
export interface ServicePage {
  status: ContentStatus;
  problem: string;
  promise: string;
  overviewSubtitle: string;
  audience: { subtitle: string; items: string[] };
  approach: string;
  included: { status: ContentStatus; intro: string; groups: { title: string; items: string[] }[] };
  engagement: { overline: string; text: string };
  closing: { title: string; text: string };
  images: { hero: PhotoName; overview: PhotoName; audience: PhotoName };
}

export const servicePages: Partial<Record<ServiceArmSlug, ServicePage>> = {
  "enterprise-it-consulting": {
    status: "draft",
    problem:
      "Most organisations do not lack technology. They lack systems that connect, programmes that stay on course and investments they can measure.",
    promise:
      "Rubion gives leadership teams an independent, technically grounded partner to plan change, choose the right technology and keep delivery tied to business outcomes.",
    overviewSubtitle: "Strategy, architecture and delivery oversight",
    audience: {
      subtitle: "Built for organisations planning significant technology change.",
      items: [
        "Executive teams setting technology direction",
        "IT leaders modernising legacy systems",
        "Transformation offices running multi-year programmes",
        "Organisations selecting or replacing major platforms",
        "Boards that need independent assurance on IT investment",
      ],
    },
    approach:
      "We start with how your organisation works today, agree what success looks like in business terms, then shape a roadmap your teams can deliver — and stay involved through implementation so the plan holds up in practice.",
    included: {
      status: "placeholder",
      intro: "Advisory and delivery support across the life of a programme.",
      groups: [
        {
          title: "Strategy & Roadmapping",
          items: ["IT strategy and roadmap development", "Current-state assessment", "Investment prioritisation"],
        },
        {
          title: "Enterprise Architecture",
          items: ["Architecture review", "Target-state design", "Systems integration planning"],
        },
        {
          title: "Transformation Delivery",
          items: ["Programme mobilisation", "Delivery assurance and reporting", "Change and adoption support"],
        },
        {
          title: "Vendor & Procurement Advisory",
          items: ["Requirements definition", "Vendor evaluation and selection", "Contract and service-level review"],
        },
        {
          title: "IT Governance",
          items: ["Operating model design", "Policies and decision rights", "Performance measures"],
        },
      ],
    },
    engagement: {
      overline: "Structured project delivery",
      text: "Consulting engagements run as defined projects or as an ongoing retainer, with clear milestones, named contacts and reporting you can share with your board.",
    },
    closing: {
      title: "Ready to plan your next technology move?",
      text: "Whether you are modernising core systems or preparing a transformation programme, Rubion can help you decide what to do next — and see it through.",
    },
    images: { hero: "cityCranes", overview: "conservatory", audience: "tree" },
  },
  "government-technology": {
    status: "draft",
    problem:
      "Public institutions carry responsibilities private organisations do not: transparent procurement, long system lifespans and services citizens depend on every day.",
    promise:
      "Rubion helps ministries, agencies and public bodies plan, procure and deliver ICT that is secure, accountable and maintainable long after go-live.",
    overviewSubtitle: "ICT modernisation for public service delivery",
    audience: {
      subtitle: "Built for institutions that serve the public.",
      items: [
        "Ministries, departments and agencies",
        "State and local government bodies",
        "Public institutions digitising records and services",
        "Programme offices managing funded ICT projects",
        "Public-sector ICT teams building internal capacity",
      ],
    },
    approach:
      "We work within institutional processes, not around them — documenting requirements, aligning with procurement rules and transferring knowledge to your team so every system stays accountable after delivery.",
    included: {
      status: "placeholder",
      intro: "Support from planning and procurement through to handover.",
      groups: [
        {
          title: "E-Government & Digital Services",
          items: ["Digital service design", "Citizen-facing portals", "Workflow digitisation"],
        },
        {
          title: "Data & Records Management",
          items: ["Records digitisation", "Data management frameworks", "Data protection alignment"],
        },
        {
          title: "Secure Government Networks",
          items: ["Network design", "Connectivity across sites", "Security controls"],
        },
        {
          title: "Procurement & Requirements Support",
          items: ["Requirements specification", "Technical evaluation support", "Implementation oversight"],
        },
        {
          title: "Capacity Building",
          items: ["ICT team training", "Handover documentation", "Support model design"],
        },
      ],
    },
    engagement: {
      overline: "Project-based delivery",
      text: "Government engagements are delivered as defined projects with documented milestones, approval at each stage and a full handover, with optional retained support.",
    },
    closing: {
      title: "Modernise public services with confidence",
      text: "Tell us about your institution’s programme and Rubion will propose a delivery approach that fits your governance and procurement requirements.",
    },
    images: { hero: "heritageBuilding", overview: "bigBen", audience: "townAerial" },
  },
  "cybersecurity-cloud": {
    status: "draft",
    problem:
      "Many organisations know security matters but lack visibility into where vulnerabilities, gaps and operational risks exist within their technology environment.",
    promise:
      "Rubion helps organisations assess their security posture, identify areas of risk and build resilient infrastructure that strengthens governance and supports compliance objectives.",
    overviewSubtitle: "Security guidance and resilient infrastructure",
    audience: {
      subtitle: "Built for organisations that cannot afford downtime.",
      items: [
        "Small and medium-sized businesses",
        "Organisations with growing technology footprints",
        "Businesses preparing for audits or compliance initiatives",
        "Leadership teams seeking security visibility",
        "Organisations planning a move to the cloud",
      ],
    },
    approach:
      "We begin by assessing your current environment, identifying risks and gaps, and providing prioritised recommendations that are practical, achievable and aligned with your business objectives.",
    included: {
      status: "placeholder",
      intro: "Assessment, advice and infrastructure that keeps critical systems available.",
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
        {
          title: "Risk & Governance Advisory",
          items: ["Risk registers and treatment plans", "Security policies and standards", "Governance reporting"],
        },
        {
          title: "Compliance Readiness Support",
          items: ["Data protection alignment", "Audit preparation", "Control evidence"],
        },
        {
          title: "Cloud & Infrastructure Resilience",
          items: ["Cloud migration and architecture", "Backup and disaster recovery", "Business continuity planning"],
        },
        {
          title: "Reporting & Recommendations",
          items: ["Executive summaries", "Prioritised remediation roadmaps", "Follow-up reviews"],
        },
      ],
    },
    engagement: {
      overline: "Project-based assessments",
      text: "Security engagements are typically delivered as structured assessment and consulting projects, with optional ongoing support to implement and review recommendations.",
    },
    closing: {
      title: "Know your risks before they become incidents",
      text: "Start with an assessment of your current environment and leave with a clear, prioritised plan to strengthen it.",
    },
    images: { hero: "servers", overview: "poleCamera", audience: "tree" },
  },
  "technology-distribution": {
    status: "draft",
    problem:
      "Choosing a platform is only the first step. Success comes from knowing how to configure, integrate, customise and scale it to meet your business goals.",
    promise:
      "Rubion works with technology manufacturers and channel partners to supply enterprise hardware, software and solutions — with the advice, deployment and support that should come with them.",
    overviewSubtitle: "The right technology, sourced and supported properly",
    audience: {
      subtitle: "Built for teams buying and deploying enterprise technology.",
      items: [
        "Procurement teams sourcing enterprise technology",
        "IT departments specifying hardware and software",
        "Organisations rolling out technology across several sites",
        "Resellers and integrators seeking a dependable supply partner",
        "Technology vendors looking for a route to market",
      ],
    },
    approach:
      "We combine product knowledge with business-focused advice so purchasing decisions support long-term operations. Rather than selling from a price list, we help you specify, source, deploy and support the right solution.",
    included: {
      status: "placeholder",
      intro: "From specification to after-sales support, with one accountable partner.",
      groups: [
        {
          title: "Solution Specification",
          items: ["Requirements and sizing", "Pre-sales advice", "Solution design"],
        },
        {
          title: "Hardware & Software Supply",
          items: ["Enterprise hardware", "Software licensing", "Genuine, warranted products"],
        },
        {
          title: "Deployment & Installation",
          items: ["Delivery coordination", "Installation and configuration", "Integration with existing systems"],
        },
        {
          title: "After-Sales Support",
          items: ["Warranty management", "Support escalation", "Lifecycle and refresh planning"],
        },
        {
          title: "Channel Partnerships",
          items: ["Reseller partnerships", "Vendor distribution", "Joint go-to-market"],
        },
      ],
    },
    engagement: {
      overline: "Project-based supply",
      text: "Supply engagements run as defined projects — from specification through delivery and installation — with after-sales support agreed up front.",
    },
    closing: {
      title: "Source technology you can rely on",
      text: "Tell us what you need to deploy and Rubion will advise on the right specification, sourcing and support.",
    },
    images: { hero: "road", overview: "bridge", audience: "staircase" },
  },
  "training-capacity-building": {
    status: "draft",
    problem:
      "Technology only pays off when people can use, maintain and improve it. For many organisations, skills — not systems — are what hold them back.",
    promise:
      "Rubion designs and delivers practical ICT training for professionals, corporate teams and public institutions, from foundational skills to certification preparation.",
    overviewSubtitle: "Practical learning, built around real systems",
    audience: {
      subtitle: "Built for the people and teams who run technology.",
      items: [
        "Professionals building ICT careers",
        "Corporate teams adopting new systems",
        "Government and public-sector ICT units",
        "Candidates preparing for certification",
        "Organisations planning skills transfer after a project",
      ],
    },
    approach:
      "We assess the skills your team needs, design programmes around your systems and objectives, and combine instruction with hands-on exercises so learning carries straight into day-to-day work.",
    included: {
      status: "placeholder",
      intro: "Courses and programmes for individuals, teams and institutions.",
      groups: [
        {
          title: "Professional ICT Courses",
          items: ["Public courses", "Foundation and advanced tracks", "Practical labs"],
        },
        {
          title: "Corporate Training Programmes",
          items: ["Custom curricula", "On-site or virtual delivery", "Progress reporting"],
        },
        {
          title: "Public-Sector Capacity Building",
          items: ["Institutional skills programmes", "Train-the-trainer", "Knowledge transfer"],
        },
        {
          title: "Certification Preparation",
          items: ["Exam-focused study plans", "Practice assessments", "Mentoring"],
        },
        {
          title: "Workshops & Bootcamps",
          items: ["Short intensive workshops", "Leadership briefings", "Training needs assessment"],
        },
      ],
    },
    engagement: {
      overline: "Programme-based delivery",
      text: "Training runs as scheduled public courses or as custom programmes for your organisation, planned around your calendar and learning objectives.",
    },
    closing: {
      title: "Build the skills to run your technology",
      text: "Browse upcoming courses or ask Rubion to design a programme around your team’s systems and goals.",
    },
    images: { hero: "mountains", overview: "parkPath", audience: "hill" },
  },
};
