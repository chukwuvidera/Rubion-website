import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";

/**
 * Full-bleed closing call to action on Obsidian (Build Prompt §4.1 item 11).
 * Uses the brand background artwork; buttons use the on-dark variants because
 * Polished Ruby may only sit on white or Pearl (Brand Guideline p3).
 */
export function CtaBand({
  title,
  text,
  primary,
  secondary,
}: {
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative isolate overflow-hidden bg-obsidian surface-dark">
      <Image
        src="/brand/bg-glow.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-bottom opacity-90"
      />
      <div className="container-page py-20 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-h2 text-pearl sm:text-[2.25rem] sm:leading-tight">{title}</h2>
          <p className="mt-4 text-lead text-pearl/85">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={primary.href} variant="onDark">
              {primary.label}
            </ButtonLink>
            {secondary ? (
              <ButtonLink href={secondary.href} variant="onDarkOutline">
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
