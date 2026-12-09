import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { GemMark } from "@/components/brand/gem-mark";
import { SplitWords } from "@/components/motion/text";

/**
 * Full-bleed closing call to action on Obsidian (Build Prompt §4.1 item 11).
 * The headline reveals word by word, the gem drifts with scroll and the buttons
 * are magnetic. Buttons use the on-dark variants because Polished Ruby may only
 * sit on white or Pearl (Brand Guideline p3).
 */
export function CtaBand({
  title,
  text,
  primary,
  secondary,
}: {
  title: React.ReactNode;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative isolate overflow-hidden bg-obsidian surface-dark">
      <Image src="/brand/bg-glow.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-bottom opacity-90" />
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        data-parallax="0.18"
        className="pointer-events-none absolute top-1/2 -right-24 -z-10 hidden w-[26rem] -translate-y-1/2 opacity-25 md:block lg:right-8 lg:opacity-40"
      >
        <GemMark />
      </div>
      <div className="container-page py-24 sm:py-32">
        <div className="max-w-3xl">
          <h2 className="font-display text-[2.25rem] leading-[1.08] text-pearl sm:text-[3.25rem]">
            <SplitWords>{title}</SplitWords>
          </h2>
          <p data-reveal className="mt-6 max-w-2xl text-lead text-pearl/85" style={{ "--d": 3 } as React.CSSProperties}>
            {text}
          </p>
          <div data-reveal className="mt-10 flex flex-wrap gap-3" style={{ "--d": 4 } as React.CSSProperties}>
            <ButtonLink href={primary.href} variant="onDark" arrow data-magnetic="0.3">
              {primary.label}
            </ButtonLink>
            {secondary ? (
              <ButtonLink href={secondary.href} variant="onDarkOutline" data-magnetic="0.3">
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
