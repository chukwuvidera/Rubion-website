"use client";

import { useId, useRef } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { ButtonLink } from "@/components/ui/button";

/**
 * Horizontal card rail for the home "Latest blogs and articles" section (Figma homepage).
 * The track scrolls natively (touch, trackpad, keyboard via the links inside it);
 * the arrow buttons move it by one card. Without JS every card is still reachable by scrolling.
 */
export function HomeCarousel({
  label,
  seeMoreHref,
  children,
}: {
  label: string;
  seeMoreHref: string;
  children: React.ReactNode;
}) {
  const trackId = useId();
  const track = useRef<HTMLUListElement>(null);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(":scope > li:nth-child(2)") ?? el.querySelector<HTMLElement>(":scope > li");
    const step = card ? card.offsetWidth + 32 : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "inline-flex size-12 items-center justify-center rounded-[var(--radius-button)] border border-pearl/80 text-pearl transition-colors hover:bg-pearl hover:text-midnight";

  return (
    <div>
      <ul
        ref={track}
        id={trackId}
        aria-label={label}
        className="-mx-[var(--page-margin)] flex snap-x snap-mandatory scroll-px-[var(--page-margin)] gap-8 overflow-x-auto px-[var(--page-margin)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
      <div className="mt-10 flex items-center justify-between gap-4">
        <ButtonLink href={seeMoreHref} variant="onDarkOutline" size="sm">
          See More
        </ButtonLink>
        <div className="flex gap-4">
          <button type="button" className={arrow} onClick={() => move(-1)} aria-controls={trackId}>
            <CaretLeft size={22} weight="bold" aria-hidden="true" />
            <span className="sr-only">Previous</span>
          </button>
          <button type="button" className={arrow} onClick={() => move(1)} aria-controls={trackId}>
            <CaretRight size={22} weight="bold" aria-hidden="true" />
            <span className="sr-only">Next</span>
          </button>
        </div>
      </div>
    </div>
  );
}
