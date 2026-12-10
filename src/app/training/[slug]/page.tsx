import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { PlaceholderTag } from "@/components/ui/placeholder";
import { FormSection } from "@/components/sections/form-section";
import { JsonLd } from "@/components/seo/json-ld";
import { courses } from "@/content/collections";
import { site } from "@/content/site";
import { isPlaceholder, staticSlugs, visible } from "@/lib/placeholders";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

function getCourse(slug: string) {
  return visible(courses).find((c) => c.slug === slug);
}

export function generateStaticParams() {
  return staticSlugs(visible(courses));
}

export async function generateMetadata({ params }: PageProps<"/training/[slug]">): Promise<Metadata> {
  const course = getCourse((await params).slug);
  if (!course) return {};
  return pageMetadata({
    title: course.title.replace("[Placeholder] ", ""),
    description: course.summary,
    path: `/training/${course.slug}`,
    noindex: isPlaceholder(course),
  });
}

export default async function CoursePage({ params }: PageProps<"/training/[slug]">) {
  const course = getCourse((await params).slug);
  if (!course) notFound();
  const path = `/training/${course.slug}`;
  const details = [
    { label: "Category", value: course.category },
    { label: "Duration", value: course.duration },
    { label: "Delivery", value: course.deliveryMode },
    { label: "Schedule", value: course.schedule },
    { label: "Fee", value: course.price },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: course.title,
          description: course.summary,
          url: absoluteUrl(path),
          provider: { "@type": "Organization", name: site.legalName, sameAs: site.url },
        }}
      />
      <PageHero
        crumbs={[
          { name: "Training", path: "/training" },
          { name: course.title, path },
        ]}
        overline={course.category}
        title={course.title}
        intro={
          <>
            <p>{course.summary}</p>
            {isPlaceholder(course) ? <PlaceholderTag className="mt-4" /> : null}
          </>
        }
        actions={<ButtonLink href="#register">Register for this programme</ButtonLink>}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <h2 className="font-display text-h2 text-obsidian">Who it’s for</h2>
              <p className="mt-3 text-charcoal">{course.audience}</p>
            </div>
            <div>
              <h2 className="font-display text-h2 text-obsidian">Prerequisites</h2>
              <p className="mt-3 text-charcoal">{course.prerequisites}</p>
            </div>
            <div>
              <h2 className="font-display text-h2 text-obsidian">Curriculum</h2>
              <ol data-stagger className="mt-4 space-y-3">
                {course.curriculum.map((m, i) => (
                  <li key={i} className="flex gap-4 rounded-[var(--radius-card)] bg-white p-4 shadow-[var(--shadow-card)]">
                    <span className="font-mono text-caption font-medium text-ruby">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-charcoal">{m}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <dl className="divide-y divide-mist rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-card)]">
              {details.map((d) => (
                <div key={d.label} className="grid grid-cols-3 gap-4 p-5">
                  <dt className="text-caption text-steel">{d.label}</dt>
                  <dd className="col-span-2 font-medium text-charcoal">{d.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Section>
      <FormSection
        id="register"
        title="Register for this programme"
        intro={<p>Register your interest and the Rubion training team will confirm dates, fees and joining instructions.</p>}
        formId="training"
        formProps={{ options: { course: [course.title] }, defaultValues: { course: course.title } }}
      />
    </>
  );
}
