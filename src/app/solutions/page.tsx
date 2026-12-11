import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { ServicePhotoCard, SolutionCard } from "@/components/sections/cards";
import { Accent } from "@/components/motion/text";
import { figmaServices } from "@/content/services";
import { CtaBand } from "@/components/sections/cta-band";
import { solutions, engagementModelInfo } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";
import { photos } from "@/content/images";

export const metadata: Metadata = pageMetadata({
  title: "ICT Solutions & Services",
  description:
    "Explore Rubion’s services and service arms: custom software, managed IT, technology partnerships, security advisory, enterprise IT consulting, government technology, cybersecurity and cloud, distribution and training.",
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
        intro="Rubion’s services and six service arms cover planning, building, securing, equipping, skilling and running the technology your organisation depends on. Use them individually or together."
        actions={<ButtonLink href="/contact#consulting" variant="onDark" arrow>Request engagement</ButtonLink>}
      />

      <Section aria-labelledby="services-title">
        <SectionHeading
          size="lg"
          id="services-title"
          overline="What we do"
          title={<>Our <Accent>services</Accent></>}
          intro="Focused engagements for specific technology needs, from custom software to ongoing IT support."
        />
        <ul data-stagger className="mt-12 grid gap-8 md:grid-cols-2">
          {figmaServices.map((s, i) => (
            <li key={s.slug} style={{ "--d": i } as React.CSSProperties}>
              <ServicePhotoCard title={s.name} text={s.summary} href={s.href} photo={photos[s.hero.photo]} />
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="arms-title" className="pt-0 sm:pt-0 lg:pt-0">
        <SectionHeading size="lg" id="arms-title" overline="Solutions" title={<>Our service <Accent>arms</Accent></>} />
        <ul data-stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
        primary={{ label: "Request engagement", href: "/contact#consulting" }}
        secondary={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </>
  );
}
