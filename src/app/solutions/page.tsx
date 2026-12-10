import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { SolutionCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { solutions, engagementModelInfo } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";
import { photos } from "@/content/images";

export const metadata: Metadata = pageMetadata({
  title: "ICT Solutions & Services",
  description:
    "Explore Rubion’s six service arms: enterprise IT consulting, government technology, cybersecurity and cloud, technology distribution, training and products.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Solutions", path: "/solutions" }]}
        image={photos.smoke}
        overline="Solutions & services"
        title="One partner across the technology lifecycle"
        intro="Rubion’s six service arms cover planning, securing, equipping, skilling and running the technology your organisation depends on. Use them individually or together."
        actions={<ButtonLink href="/contact#consulting" variant="onDark" arrow>Request a Consulting Engagement</ButtonLink>}
      />

      <Section aria-labelledby="arms-title">
        <h2 id="arms-title" className="sr-only">
          Service arms
        </h2>
        <ul data-stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((arm) => (
            <li key={arm.slug}>
              <SolutionCard arm={arm} />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" aria-labelledby="fit-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="fit-title"
              overline="How it fits together"
              title="From strategy to skills, in one conversation"
              intro="Most technology programmes touch several disciplines at once. Rubion can advise on the plan, secure the infrastructure, source the equipment and train the people who will run it — so nothing falls between suppliers."
            />
          </div>
          <div className="lg:col-span-7">
            <h3 className="text-h3 font-semibold text-obsidian">Ways to work with us</h3>
            <ul data-stagger className="mt-6 grid gap-4 sm:grid-cols-3">
              {Object.values(engagementModelInfo).map((m) => (
                <li key={m.name} className="rounded-[var(--radius-card)] bg-white p-5 shadow-[var(--shadow-card)]">
                  <p className="font-semibold text-obsidian">{m.name}</p>
                  <p className="mt-2 text-caption text-steel">{m.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Not sure which service fits?"
        text="Describe the challenge you are facing and we will recommend the right combination of services."
        primary={{ label: "Request a Consulting Engagement", href: "/contact#consulting" }}
        secondary={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </>
  );
}
