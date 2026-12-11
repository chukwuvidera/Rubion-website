import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { SplitWords } from "@/components/motion/text";
import { photos, type Photo } from "@/content/images";

/**
 * Closing call to action, after the Figma file (Homepage, About us): a rounded
 * photograph with a Rose Gold border, centred white copy, a Rich Crimson primary
 * button and a Pearl secondary button. Polished Ruby is not used on the photo
 * (Brand Guideline p3); Rich Crimson carries white text at 8.14:1.
 */
export function CtaBand({
  title,
  text,
  primary,
  secondary,
  image = photos.hill,
  id = "cta-title",
}: {
  title: React.ReactNode;
  text: string;
  primary: { label: string; href: string; service?: string };
  secondary?: { label: string; href: string };
  image?: Photo;
  /** Id of the heading; pages with one band can keep the default. */
  id?: string;
}) {
  return (
    <section aria-labelledby={id} className="bg-pearl pt-14 pb-20 lg:pt-12 lg:pb-24">
      <div className="container-page">
        <div
          data-reveal="scale"
          className="relative isolate mx-auto max-w-[77rem] overflow-hidden rounded-xl border border-rose-gold px-6 py-14 text-center surface-dark sm:px-8 sm:py-16"
        >
          <Image
            src={image.src}
            alt=""
            fill
            placeholder="blur"
            sizes="(min-width: 1280px) 1232px, 100vw"
            className="-z-20 object-cover"
            style={{ objectPosition: image.position ?? "50% 50%" }}
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-obsidian/55" />
          <h2 id={id} className="mx-auto max-w-[44rem] font-display text-[2.25rem] leading-[1.15] text-white sm:text-[3rem] sm:leading-[3.6rem]">
            <SplitWords>{title}</SplitWords>
          </h2>
          <p data-reveal className="mx-auto mt-6 max-w-[48rem] text-[1.125rem] leading-[1.6] text-white sm:text-[1.25rem] sm:leading-8" style={{ "--d": 2 } as React.CSSProperties}>
            {text}
          </p>
          <div data-reveal className="mt-8 flex flex-wrap justify-center gap-5" style={{ "--d": 3 } as React.CSSProperties}>
            <ButtonLink href={primary.href} data-service={primary.service} variant="crimson" data-magnetic="0.2">
              {primary.label}
            </ButtonLink>
            {secondary ? (
              <ButtonLink href={secondary.href} variant="onDark" className="text-rich-crimson" data-magnetic="0.2">
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
