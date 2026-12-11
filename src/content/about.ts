import type { ContentStatus } from "@/types/content";

/**
 * About page copy taken from the owner's Rubion Figma file (About us frame,
 * Dec 2026), word for word (owner, 2026-12-11). The wording is the owner's; the facts
 * in `stats` have not been confirmed yet, so they keep the placeholder status (hidden
 * in production until approved). The Figma vision is shorter than the Brand Guideline's
 * (site.vision); the About page uses the Figma wording.
 */
export const about = {
  intro: {
    status: "draft" as ContentStatus,
    text: "Tell us about your project or operational challenges, and our strategic team will reach out with a tailored engagement plan.",
  },
  story: {
    status: "draft" as ContentStatus,
    title: "Built to make technology work for African ambition.",
    text: "We are not just a technology company. We are a conviction: that the right infrastructure, delivered with intention, changes what is possible.",
  },
  mission: {
    status: "draft" as ContentStatus,
    text: "To deliver technology that works, reliably, responsibly, and in full context of the environments we serve.",
  },
  vision: {
    status: "draft" as ContentStatus,
    text: "To become Africa’s most trusted technology partner for organisations that cannot afford to get it wrong.",
  },
  /** Figma uses the same line under "People behind the work." and "What we believe". */
  sectionIntro:
    "Transforming African businesses through high-performance ICT solutions, strategic consulting, and robust operational frameworks.",
  cta: {
    status: "draft" as ContentStatus,
    title: "Ready to restructure your technological foundation?",
    text: "Speak with our senior consultants to understand how Rubion can drive operational excellence within your organization.",
  },
  stats: {
    status: "placeholder" as ContentStatus,
    items: [
      { value: "10+", label: "Years of experience" },
      { value: "80+", label: "Projects delivered" },
      { value: "15+", label: "Enterprise clients" },
      { value: "6", label: "Countries served" },
    ],
  },
  beliefs: {
    status: "draft" as ContentStatus,
    items: [
      {
        title: "Context is not optional — it is the work.",
        text: "A solution that works in London or Singapore will not automatically work in Lagos. We study the regulatory environment, the infrastructure constraints and the operational realities before we design anything. Skipping this step is how projects fail.",
      },
      {
        title: "Simplicity is harder to build than complexity.",
        text: "We resist the urge to over-engineer. The best solutions are the ones that do exactly what is needed, no more. Our job is to absorb the complexity so the people using our systems do not have to.",
      },
      {
        title: "Accountability does not end at go-live.",
        text: "We are not satisfied with a working demo. We measure success by whether a system is still performing a year after deployment, and whether the team using it has grown more capable because of it. Delivery is the beginning, not the finish line.",
      },
      {
        title: "Trust is built in increments, not agreements.",
        text: "We earn the right to take on bigger problems by doing the smaller ones exceptionally well. Every engagement, regardless of size, gets our best thinking and our complete attention. Reputation is the only thing we cannot buy back.",
      },
    ],
  },
  process: {
    status: "draft" as ContentStatus,
    intro: "Four stages. One consistent standard. No shortcuts.",
    stages: [
      {
        title: "Consult",
        text: "We spend time understanding your environment before proposing anything. Stakeholder interviews, system audits and a clear problem definition come first.",
      },
      {
        title: "Design",
        text: "We architect solutions that fit the actual constraints — budget, team capacity, regulatory obligations and long-term scalability — not just theoretical best practice.",
      },
      {
        title: "Build",
        text: "Rigorous delivery with clear milestones, transparent communication and zero tolerance for scope ambiguity. You always know where the project stands.",
      },
      {
        title: "Support",
        text: "We stay engaged after launch: monitoring, optimisation, training and an account team that picks up the phone when something needs attention.",
      },
    ],
  },
} as const;
