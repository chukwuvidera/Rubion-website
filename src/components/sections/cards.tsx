import { Card, CardLink, CardMore } from "@/components/ui/card";
import { FeatureIcon } from "@/components/ui/icon";
import { PlaceholderTag } from "@/components/ui/placeholder";
import { getArmName } from "@/content/solutions";
import { getIndustryName } from "@/content/industries";
import type { Article, CaseStudy, Course, Industry, Job, ServiceArm } from "@/types/content";
import { formatDate } from "@/lib/utils";

type HeadingLevel = "h2" | "h3";

export function SolutionCard({ arm, as: H = "h3" }: { arm: ServiceArm; as?: HeadingLevel }) {
  return (
    <Card accent={arm.accent} className="h-full transition-shadow hover:shadow-[var(--shadow-card-hover)]">
      <FeatureIcon name={arm.icon} size={44} className="text-ruby" />
      <H className="mt-5 text-h3 leading-snug font-semibold text-obsidian">
        <CardLink href={arm.href}>{arm.shortName}</CardLink>
      </H>
      <p className="mt-2 text-steel">{arm.summary}</p>
      <CardMore>{arm.href === "/products" ? "View products" : "Explore service"}</CardMore>
    </Card>
  );
}

export function CaseStudyCard({ study, as: H = "h3" }: { study: CaseStudy; as?: HeadingLevel }) {
  const outcome = study.outcomes[0];
  return (
    <Card className="h-full transition-shadow hover:shadow-[var(--shadow-card-hover)]">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-mist px-3 py-1 text-caption font-medium text-charcoal">
          {getIndustryName(study.industry)}
        </span>
        {study.status === "placeholder" ? <PlaceholderTag /> : null}
      </div>
      <H className="mt-4 text-h3 leading-snug font-semibold text-obsidian">
        <CardLink href={`/case-studies/${study.slug}`}>{study.title}</CardLink>
      </H>
      <p className="mt-2 text-caption text-steel">{getArmName(study.serviceArm)}</p>
      {outcome ? (
        <p className="mt-4 border-l-[3px] border-ruby pl-3 text-charcoal">
          <span className="font-semibold">{outcome.value}</span> {outcome.label}
        </p>
      ) : null}
      <CardMore />
    </Card>
  );
}

export function ArticleCard({ article, as: H = "h3" }: { article: Article; as?: HeadingLevel }) {
  return (
    <Card className="h-full transition-shadow hover:shadow-[var(--shadow-card-hover)]">
      <div className="flex flex-wrap items-center gap-2 text-caption text-steel">
        <span className="font-semibold text-ruby">{article.category}</span>
        <span aria-hidden="true">·</span>
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        {article.status === "placeholder" ? <PlaceholderTag className="ml-auto" /> : null}
      </div>
      <H className="mt-3 text-h3 leading-snug font-semibold text-obsidian">
        <CardLink href={`/insights/${article.slug}`}>{article.title}</CardLink>
      </H>
      <p className="mt-2 text-steel">{article.excerpt}</p>
      <CardMore />
    </Card>
  );
}

export function IndustryCard({ industry, as: H = "h3" }: { industry: Industry; as?: HeadingLevel }) {
  return (
    <Card className="h-full transition-shadow hover:shadow-[var(--shadow-card-hover)]">
      <FeatureIcon name={industry.icon} size={40} className="text-ruby" />
      <H className="mt-4 text-h3 font-semibold text-obsidian">
        <CardLink href={`/industries/${industry.slug}`}>{industry.name}</CardLink>
      </H>
      <p className="mt-2 text-steel">{industry.summary}</p>
      <CardMore>View industry</CardMore>
    </Card>
  );
}

export function CourseCard({ course, as: H = "h3" }: { course: Course; as?: HeadingLevel }) {
  return (
    <Card className="h-full transition-shadow hover:shadow-[var(--shadow-card-hover)]">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-mist px-3 py-1 text-caption font-medium text-charcoal">{course.category}</span>
        {course.status === "placeholder" ? <PlaceholderTag /> : null}
      </div>
      <H className="mt-4 text-h3 leading-snug font-semibold text-obsidian">
        <CardLink href={`/training/${course.slug}`}>{course.title}</CardLink>
      </H>
      <p className="mt-2 text-steel">{course.summary}</p>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-caption">
        <div>
          <dt className="text-steel">Duration</dt>
          <dd className="font-medium text-charcoal">{course.duration}</dd>
        </div>
        <div>
          <dt className="text-steel">Delivery</dt>
          <dd className="font-medium text-charcoal">{course.deliveryMode}</dd>
        </div>
      </dl>
      <CardMore>View course</CardMore>
    </Card>
  );
}

export function JobCard({ job, as: H = "h3" }: { job: Job; as?: HeadingLevel }) {
  return (
    <Card className="h-full transition-shadow hover:shadow-[var(--shadow-card-hover)]">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-mist px-3 py-1 text-caption font-medium text-charcoal">{job.department}</span>
        {job.status === "placeholder" ? <PlaceholderTag /> : null}
      </div>
      <H className="mt-4 text-h3 leading-snug font-semibold text-obsidian">
        <CardLink href={`/careers/${job.slug}`}>{job.title}</CardLink>
      </H>
      <p className="mt-2 text-steel">{job.summary}</p>
      <p className="mt-4 text-caption text-charcoal">
        {job.location} · {job.type}
      </p>
      <CardMore>View role</CardMore>
    </Card>
  );
}
