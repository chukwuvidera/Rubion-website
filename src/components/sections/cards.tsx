import Image from "next/image";
import { Card, CardLink, CardMore } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import type { Photo } from "@/content/images";
import { FeatureIcon } from "@/components/ui/icon";
import { getArmName } from "@/content/solutions";
import { getIndustryName } from "@/content/industries";
import type { Article, CaseStudy, Course, Industry, Job, ServiceArm } from "@/types/content";
import { formatDate } from "@/lib/utils";

type HeadingLevel = "h2" | "h3";

/**
 * Service card from the Figma homepage ("What we are good at"): photograph, overline,
 * large title, short text and a Rich Crimson "Explore" button. Render inside an <li>.
 */
export function ServicePhotoCard({
  eyebrow,
  title,
  text,
  href,
  photo,
  as: H = "h3",
}: {
  eyebrow?: string;
  title: string;
  text: string;
  href: string;
  photo: Photo;
  as?: HeadingLevel;
}) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-rose-gold bg-pearl shadow-[0_4px_16px_rgb(0_0_0/0.05)] transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
      <div className="img-zoom relative h-40 overflow-hidden sm:h-[13.3rem]">
        <Image
          src={photo.src}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 768px) 600px, 100vw"
          className="object-cover"
          style={{ objectPosition: photo.position ?? "50% 50%" }}
        />
      </div>
      <div className="flex flex-1 flex-col gap-10 px-6 pt-10 pb-8 sm:px-8">
        <div>
          {eyebrow ? <p className="text-[1.125rem] font-medium text-obsidian">{eyebrow}</p> : null}
          <H className="mt-2 text-[2rem] leading-[1.15] tracking-[-0.04em] text-obsidian sm:text-[2.25rem] xl:text-[2.5rem]">{title}</H>
          <p className="mt-8 text-steel">{text}</p>
        </div>
        <ButtonLink href={href} variant="crimson" className="mt-auto self-start">
          Explore<span className="sr-only"> {title}</span>
        </ButtonLink>
      </div>
    </div>
  );
}

export function SolutionCard({ arm, as: H = "h3" }: { arm: ServiceArm; as?: HeadingLevel }) {
  return (
    <Card accent={arm.accent} tilt className="h-full">
      <FeatureIcon name={arm.icon} size={44} className="text-ruby transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-110" />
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
    <Card className="h-full">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-mist px-3 py-1 text-caption font-medium text-charcoal">
          {getIndustryName(study.industry)}
        </span>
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
    <Card className="h-full">
      <div className="flex flex-wrap items-center gap-2 text-caption text-steel">
        <span className="font-semibold text-ruby">{article.category}</span>
        <span aria-hidden="true">·</span>
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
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
    <Card tilt className="h-full">
      <FeatureIcon name={industry.icon} size={40} className="text-ruby transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-110" />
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
    <Card className="h-full">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-mist px-3 py-1 text-caption font-medium text-charcoal">{course.category}</span>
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
    <Card className="h-full">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-mist px-3 py-1 text-caption font-medium text-charcoal">{job.department}</span>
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
