import type { Metadata } from "next";
import { CalendarBlank } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { FeatureIcon } from "@/components/ui/icon";
import { PlaceholderTag } from "@/components/ui/placeholder";
import { CourseCard } from "@/components/sections/cards";
import { FilterGrid } from "@/components/sections/filter-grid";
import { FormSection } from "@/components/sections/form-section";
import { courseCategories, courses, workshops } from "@/content/collections";
import { visible } from "@/lib/placeholders";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { photos } from "@/content/images";

export const metadata: Metadata = pageMetadata({
  title: "ICT Training & Capacity Building",
  description:
    "Professional ICT courses, corporate training, government capacity building and certification preparation from Rubion Technologies.",
  path: "/training",
});

const audiences = [
  { icon: "users", title: "Professionals", text: "Build practical ICT skills and prepare for recognised certifications." },
  { icon: "buildings", title: "Corporate teams", text: "Programmes shaped around your systems, tools and objectives." },
  { icon: "bank", title: "Public institutions", text: "Capacity building that helps teams run and improve public services." },
] as const;

export default function TrainingPage() {
  const list = visible(courses);
  const upcoming = visible(workshops);
  const courseOptions = [...list.map((c) => c.title), "Corporate / custom programme", "Not sure yet"];

  return (
    <>
      <PageHero
        crumbs={[{ name: "Training", path: "/training" }]}
        image={photos.hill}
        overline="Training & capacity building"
        title="Practical ICT training for people and institutions"
        intro="From individual professionals to whole departments, Rubion helps people build the skills to use, secure and improve the technology they depend on."
        actions={
          <>
            <ButtonLink href="#register" variant="onDark" arrow>Register for a Programme</ButtonLink>
            <ButtonLink href="#corporate" variant="onDarkOutline">
              Corporate training
            </ButtonLink>
          </>
        }
      />

      <Section aria-labelledby="who-title">
        <SectionHeading id="who-title" overline="Who it’s for" title="Training for every stage of capability" />
        <ul data-stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {audiences.map((a) => (
            <li key={a.title} className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
              <FeatureIcon name={a.icon} size={36} className="text-ruby" />
              <h3 className="mt-4 text-h3 font-semibold text-obsidian">{a.title}</h3>
              <p className="mt-2 text-steel">{a.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" aria-labelledby="catalogue-title">
        <SectionHeading id="catalogue-title" overline="Catalogue" title="Courses" className="mb-10" />
        <FilterGrid
          noun={["course", "courses"]}
          filters={[{ name: "category", label: "Category", options: courseCategories.map((c) => ({ value: c, label: c })) }]}
          items={list.map((c) => ({ id: c.slug, facets: { category: c.category }, card: <CourseCard course={c} /> }))}
          emptyMessage="The course catalogue is being finalised. Register your interest below and we will contact you when dates are announced."
        />
      </Section>

      <Section aria-labelledby="calendar-title">
        <SectionHeading id="calendar-title" overline="Calendar" title="Upcoming workshops" />
        {upcoming.length ? (
          <ul data-stagger className="mt-10 divide-y divide-mist rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-card)]">
            {upcoming.map((w) => (
              <li key={`${w.title}-${w.date}`} className="flex flex-wrap items-center gap-4 p-5">
                <CalendarBlank size={24} aria-hidden="true" className="text-ruby" />
                <time dateTime={w.date} className="font-semibold text-charcoal">
                  {formatDate(w.date)}
                </time>
                <span className="text-charcoal">{w.title}</span>
                <span className="text-steel">{w.location}</span>
                {w.status === "placeholder" ? <PlaceholderTag /> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 flex items-center gap-3 rounded-[var(--radius-card)] bg-white p-6 text-steel shadow-[var(--shadow-card)]">
            <CalendarBlank size={24} aria-hidden="true" className="shrink-0 text-ruby" />
            No public workshops are scheduled yet. Register your interest below to hear about new dates.
          </p>
        )}
      </Section>

      <Section tone="deep-ruby" id="corporate" aria-labelledby="corporate-title">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <SectionHeading
              id="corporate-title"
              dark
              overline="Corporate & institutional"
              title="Training designed around your organisation"
              intro="Rubion can assess your team’s training needs and design a programme around your systems, schedule and objectives — delivered on site, virtually or both."
            />
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <ButtonLink href="/contact#consulting" variant="onDark">
              Discuss a corporate programme
            </ButtonLink>
          </div>
        </div>
      </Section>

      <FormSection
        id="register"
        title="Register for a Programme"
        intro={<p>Tell us which course or programme interests you. The training team will contact you with dates and joining instructions.</p>}
        formId="training"
        formProps={{ options: { course: courseOptions } }}
      />
    </>
  );
}
