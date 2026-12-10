import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { GemMark } from "@/components/brand/gem-mark";
import { SplitWords } from "@/components/motion/text";
import type { Photo } from "@/content/images";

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
  image,
}: {
  title: React.ReactNode;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Optional photograph behind the band (Figma closing CTA), under an Obsidian wash. */
  image?: Photo;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-obsidian surface-dark">
      {image ? (
        <>
          <div aria-hidden="true" className="absolute inset-x-0 -top-[12%] -bottom-[12%] -z-20" data-parallax="-0.12">
            <Image
              src={image.src}
              alt=""
              fill
              placeholder="blur"
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: image.position ?? "50% 50%" }}
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(26_10_12/0.92)_0%,rgb(26_10_12/0.78)_50%,rgb(26_10_12/0.5)_100%)]"
          />
        </>
      ) : (
        <Image src="/brand/bg-glow.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-bottom opacity-90" />
      )}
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
