import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { cn } from "@/lib/utils";

/**
 * Interior page hero: breadcrumbs, optional overline, one H1, short intro and
 * up to two actions. Kept deliberately plain (Trukkas-style simplicity).
 */
export function PageHero({
  crumbs,
  overline,
  title,
  intro,
  actions,
  aside,
  className,
}: {
  crumbs: Crumb[];
  overline?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("border-b border-mist bg-pearl pt-10 pb-14 sm:pt-12 sm:pb-16", className)}>
      <div className="container-page">
        <Breadcrumbs items={crumbs} />
        <div className={cn("grid gap-10", aside && "lg:grid-cols-12 lg:items-center")}>
          <div className={cn(aside ? "lg:col-span-7" : "max-w-3xl")}>
            {overline ? (
              <p className="mb-3 text-overline font-semibold tracking-[0.12em] text-ruby uppercase">{overline}</p>
            ) : null}
            <h1 className="font-display text-h1 text-obsidian">{title}</h1>
            {intro ? <div className="mt-5 max-w-2xl text-lead text-steel">{intro}</div> : null}
            {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
          </div>
          {aside ? <div className="lg:col-span-5">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}
