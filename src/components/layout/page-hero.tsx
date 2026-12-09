import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { cn } from "@/lib/utils";
import { SplitWords } from "@/components/motion/text";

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
    <section className={cn("relative isolate overflow-hidden border-b border-mist bg-pearl pt-10 pb-16 sm:pt-12 sm:pb-20", className)}>
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="glow-drift absolute -top-40 -right-40 -z-10 size-[36rem] rounded-full bg-[radial-gradient(circle,rgb(234_62_87/0.16),transparent_65%)] blur-2xl"
      />
      <div className="container-page">
        <div className="load-in">
          <Breadcrumbs items={crumbs} />
        </div>
        <div className={cn("grid gap-10", aside && "lg:grid-cols-12 lg:items-center")}>
          <div className={cn(aside ? "lg:col-span-7" : "max-w-3xl")}>
            {overline ? (
              <p className="load-in mb-4 inline-flex items-center gap-3 text-overline font-semibold tracking-[0.12em] text-ruby uppercase">
                <span aria-hidden="true" className="h-px w-8 bg-ruby/70" />
                {overline}
              </p>
            ) : null}
            <h1 className="font-display text-h1 text-obsidian sm:text-[3rem] sm:leading-[1.08]">
              <SplitWords mode="load" baseDelay={120}>
                {title}
              </SplitWords>
            </h1>
            {intro ? (
              <div className="load-in mt-6 max-w-2xl text-lead text-steel" style={{ "--delay": "450ms" } as React.CSSProperties}>
                {intro}
              </div>
            ) : null}
            {actions ? (
              <div className="load-in mt-9 flex flex-wrap gap-3" style={{ "--delay": "600ms" } as React.CSSProperties}>
                {actions}
              </div>
            ) : null}
          </div>
          {aside ? (
            <div className="load-in lg:col-span-5" style={{ "--delay": "300ms" } as React.CSSProperties} data-mouse-parallax="-18">
              {aside}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
