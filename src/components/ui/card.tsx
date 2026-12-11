import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";

/** Card: 6px radius, white surface, Champagne hairline and soft shadow (Figma), 24px padding. */
export function Card({
  className,
  accent,
  tilt = false,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { accent?: string; tilt?: boolean }) {
  return (
    <div
      data-spotlight=""
      data-tilt={tilt ? "5" : undefined}
      className={cn(
        "group relative flex flex-col rounded-[var(--radius-card)] border border-champagne bg-white p-6 shadow-[var(--shadow-card)] transition-shadow duration-500 hover:shadow-[var(--shadow-card-hover)]",
        accent && "border-t-[3px]",
        className,
      )}
      style={accent ? { borderTopColor: accent } : undefined}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Whole-card link: the heading carries the link and a pseudo-element stretches
 * it over the card, so screen readers hear one link with a meaningful name.
 */
export function CardLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "after:absolute after:inset-0 after:rounded-[var(--radius-card)] after:content-[''] hover:text-ruby focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ruby",
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function CardMore({ children = "Read more" }: { children?: React.ReactNode }) {
  return (
    <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 pt-5 text-caption font-semibold text-ruby">
      {children}{" "}
      <ArrowRight
        size={16}
        weight="bold"
        className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
      />
    </span>
  );
}
