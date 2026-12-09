import type { Industry } from "@/types/content";

/**
 * Industries (PRD §2.1, §3.7). Phase 1 launch: Finance & Banking, Public Sector,
 * Education. The rest are Phase 2 and are listed without detail pages.
 * Challenge copy is DRAFT: general sector context, not claims about Rubion's track record.
 */
export const industries: Industry[] = [
  {
    slug: "finance-banking",
    name: "Finance & Banking",
    phase: 1,
    icon: "chart",
    status: "draft",
    summary:
      "Secure, available and well-governed technology for banks, fintechs and financial institutions operating under close regulatory scrutiny.",
    challenges: [
      "Protecting customer data and transactions against growing cyber threats",
      "Meeting regulatory, audit and data-protection obligations",
      "Keeping core systems available as digital channels grow",
      "Integrating legacy platforms with newer digital services",
    ],
    relevantArms: ["cybersecurity-cloud", "enterprise-it-consulting", "technology-distribution", "training-capacity-building"],
  },
  {
    slug: "public-sector",
    name: "Public Sector",
    phase: 1,
    icon: "bank",
    status: "draft",
    summary:
      "ICT modernisation for ministries, agencies and public institutions that must deliver reliable services with transparency and accountability.",
    challenges: [
      "Modernising ageing systems without disrupting public services",
      "Digitising records and processes securely",
      "Transparent, well-specified technology procurement",
      "Building lasting in-house ICT capacity",
    ],
    relevantArms: ["government-technology", "cybersecurity-cloud", "training-capacity-building", "enterprise-it-consulting"],
  },
  {
    slug: "education",
    name: "Education",
    phase: 1,
    icon: "book",
    status: "draft",
    summary:
      "Technology and skills for schools, universities and training institutions supporting teaching, learning and administration.",
    challenges: [
      "Reliable campus networks and learning infrastructure",
      "Managing student and staff data responsibly",
      "Equipping staff to use digital tools well",
      "Making limited budgets go further through sound technology choices",
    ],
    relevantArms: ["training-capacity-building", "technology-distribution", "enterprise-it-consulting", "cybersecurity-cloud"],
  },
  { slug: "healthcare", name: "Healthcare", phase: 2, icon: "heartbeat", status: "draft", summary: "", challenges: [], relevantArms: [] },
  { slug: "energy", name: "Energy", phase: 2, icon: "lightning", status: "draft", summary: "", challenges: [], relevantArms: [] },
  { slug: "fmcg", name: "FMCG", phase: 2, icon: "shopping", status: "draft", summary: "", challenges: [], relevantArms: [] },
  { slug: "telecoms", name: "Telecoms", phase: 2, icon: "broadcast", status: "draft", summary: "", challenges: [], relevantArms: [] },
];

export const launchIndustries = industries.filter((i) => i.phase === 1);
export const laterIndustries = industries.filter((i) => i.phase === 2);

export function getIndustry(slug: string) {
  return launchIndustries.find((i) => i.slug === slug);
}

export function getIndustryName(slug: string) {
  return industries.find((i) => i.slug === slug)?.name ?? slug;
}
