import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { cn } from "@/lib/utils";
import { SplitWords } from "@/components/motion/text";
import type { Photo } from "@/content/images";
import Image from "next/image";

/**
 * Interior page hero: breadcrumbs, optional overline, one H1, short intro and
 * up to two actions. Pass `image` for the photo banner variant from the owner's
 * Figma file: the photograph fills a rounded banner and the copy sits on an
 * Obsidian gradient (pass on-dark button variants in `actions` there).
 */
export function PageHero({
  crumbs,
  overline,
  title,
  intro,
  actions,
  aside,
  image,
  className,
}: {
  crumbs: Crumb[];
  overline?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  image?: Photo;
  className?: string;
}) {
  if (image) {
    return (
      <section className={cn("relative isolate overflow-hidden bg-pearl pt-8 pb-12 sm:pb-16", className)}>
        <div aria-hidden="true" className="bg-grid absolute inset-x-0 top-0 -z-10 h-72" />
        <div className="container-page">
          <div className="load-in">
            <Breadcrumbs items={crumbs} />
          </div>
          <div className="load-in relative isolate flex min-h-[24rem] items-end overflow-hidden rounded-[12px] bg-obsidian surface-dark sm:min-h-[28rem] lg:min-h-[30rem]">
            <div aria-hidden="true" className="absolute inset-x-0 -top-[8%] -bottom-[8%] -z-20" data-parallax="-0.1">
              <Image
                src={image.src}
                alt=""
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1400px) 1312px, 100vw"
                className="hero-zoom object-cover"
                style={{ objectPosition: image.position ?? "50% 50%" }}
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(26_10_12/0.9)_0%,rgb(26_10_12/0.72)_42%,rgb(26_10_12/0.2)_100%),linear-gradient(0deg,rgb(26_10_12/0.55),transparent_55%)]"
            />
            <div className="w-full max-w-3xl p-7 sm:p-12 lg:p-16">
              {overline ? (
                <p className="load-in mb-4 font-mono text-overline font-medium tracking-[0.14em] text-champagne uppercase" style={{ "--delay": "150ms" } as React.CSSProperties}>
                  {overline}
                </p>
              ) : null}
              <h1 className="font-display text-[2.5rem] leading-[1.05] text-pearl sm:text-[3.5rem] lg:text-[4.25rem]">
                <SplitWords mode="load" baseDelay={200}>
                  {title}
                </SplitWords>
              </h1>
              {intro ? (
                <div className="load-in mt-5 max-w-2xl text-lead text-pearl/90" style={{ "--delay": "550ms" } as React.CSSProperties}>
                  {intro}
                </div>
              ) : null}
              {actions ? (
                <div className="load-in mt-8 flex flex-wrap gap-3" style={{ "--delay": "700ms" } as React.CSSProperties}>
                  {actions}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    );
  }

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
