"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Wires up scroll and pointer micro-interactions after each navigation:
 * reveal-on-scroll, cursor spotlight, magnetic buttons, card tilt, parallax,
 * scroll-scrubbed text and the hide-on-scroll header.
 *
 * Progressive enhancement: content is fully visible without JavaScript.
 * Elements already in view when the page loads are marked revealed before
 * the `motion-ready` class is added, so nothing flickers.
 * Pointer effects run only on devices with a fine pointer, and nothing
 * moves when the visitor prefers reduced motion.
 */
export function MotionController() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const ac = new AbortController();
    const { signal } = ac;
    const observers: IntersectionObserver[] = [];
    const onScroll: (() => void)[] = [];

    // 1. Reveal on scroll ---------------------------------------------------
    const targets = [...document.querySelectorAll<HTMLElement>("[data-reveal], [data-stagger], .split-reveal")].filter(
      (el) => !el.hasAttribute("data-in"),
    );
    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.setAttribute("data-in", ""));
    } else {
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top < innerHeight * 0.92) el.setAttribute("data-in", "");
      });
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-in", "");
              io.unobserve(entry.target);
            }
          }),
        { rootMargin: "0px 0px -8% 0px" },
      );
      targets.filter((el) => !el.hasAttribute("data-in")).forEach((el) => io.observe(el));
      observers.push(io);
    }
    root.classList.add("motion-ready");

    // 2. Header: shadow once scrolled, hide on scroll down, show on scroll up --
    const header = document.querySelector<HTMLElement>("[data-header]");
    let lastY = scrollY;
    if (header) {
      onScroll.push(() => {
        const y = scrollY;
        header.toggleAttribute("data-scrolled", y > 24);
        const menuOpen = header.querySelector('[aria-expanded="true"]');
        header.toggleAttribute("data-hidden", !reduce && !menuOpen && y > 480 && y > lastY + 2);
        if (y < lastY - 2 || y < 480) header.removeAttribute("data-hidden");
        lastY = y;
      });
    }

    // 3. Cursor spotlight ----------------------------------------------------
    document.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((el) => {
      el.addEventListener(
        "pointermove",
        (e) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${e.clientX - r.left}px`);
          el.style.setProperty("--my", `${e.clientY - r.top}px`);
        },
        { passive: true, signal },
      );
    });

    if (!reduce && finePointer) {
      // 4. Magnetic buttons ----------------------------------------------------
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const strength = Number(el.dataset.magnetic) || 0.25;
        el.addEventListener(
          "pointermove",
          (e) => {
            const r = el.getBoundingClientRect();
            const x = (e.clientX - r.left - r.width / 2) * strength;
            const y = (e.clientY - r.top - r.height / 2) * strength;
            el.style.transform = `translate(${x}px, ${y}px)`;
          },
          { signal },
        );
        el.addEventListener("pointerleave", () => (el.style.transform = ""), { signal });
      });

      // 5. Tilt ------------------------------------------------------------------
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const max = Number(el.dataset.tilt) || 5;
        el.addEventListener(
          "pointermove",
          (e) => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            el.style.setProperty("--rx", `${(-py * max).toFixed(2)}deg`);
            el.style.setProperty("--ry", `${(px * max).toFixed(2)}deg`);
          },
          { signal },
        );
        el.addEventListener(
          "pointerleave",
          () => {
            el.style.setProperty("--rx", "0deg");
            el.style.setProperty("--ry", "0deg");
          },
          { signal },
        );
      });

      // 6. Pointer parallax -------------------------------------------------------
      const layers = [...document.querySelectorAll<HTMLElement>("[data-mouse-parallax]")];
      if (layers.length) {
        addEventListener(
          "pointermove",
          (e) => {
            const x = e.clientX / innerWidth - 0.5;
            const y = e.clientY / innerHeight - 0.5;
            layers.forEach((el) => {
              const depth = Number(el.dataset.mouseParallax);
              el.style.setProperty("--mx-shift", `${(x * depth).toFixed(1)}px`);
              el.style.setProperty("--my-shift", `${(y * depth).toFixed(1)}px`);
            });
          },
          { passive: true, signal },
        );
      }
    }

    if (!reduce) {
      // 7. Scroll parallax ---------------------------------------------------------
      const parallax = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
      if (parallax.length) {
        onScroll.push(() =>
          parallax.forEach((el) => {
            const r = el.getBoundingClientRect();
            const offset = r.top + r.height / 2 - innerHeight / 2;
            const y = Math.max(-120, Math.min(120, -offset * Number(el.dataset.parallax)));
            el.style.setProperty("--py", `${y.toFixed(1)}px`);
          }),
        );
      }

      // 8. Scroll-scrubbed text: words brighten as the statement scrolls past ------
      const scrubs = [...document.querySelectorAll<HTMLElement>("[data-scrub]")].map((el) => ({
        el,
        words: [...el.querySelectorAll<HTMLElement>(".scrub-w")],
      }));
      if (scrubs.length) {
        root.classList.add("scrub-ready");
        onScroll.push(() =>
          scrubs.forEach(({ el, words }) => {
            const r = el.getBoundingClientRect();
            const start = innerHeight * 0.85;
            const end = innerHeight * 0.4;
            const progress = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height))) * words.length;
            words.forEach((w, i) => w.style.setProperty("--o", String(Math.min(1, Math.max(0.25, progress - i + 0.25)))));
          }),
        );
      }
    }

    // One rAF-throttled scroll listener drives every scroll effect.
    let ticking = false;
    const run = () => {
      onScroll.forEach((fn) => fn());
      ticking = false;
    };
    run();
    addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(run);
        }
      },
      { passive: true, signal },
    );

    // Exclusive accordions: opening a <details name="…"> closes the others with that name.
    // Modern browsers do this natively; this covers older ones.
    document.addEventListener(
      "toggle",
      (e) => {
        const el = e.target;
        if (!(el instanceof HTMLDetailsElement) || !el.open || !el.name) return;
        document.querySelectorAll<HTMLDetailsElement>("details[name]").forEach((other) => {
          if (other !== el && other.name === el.name && other.open) other.open = false;
        });
      },
      { capture: true, signal },
    );

    return () => {
      ac.abort();
      observers.forEach((o) => o.disconnect());
      header?.removeAttribute("data-hidden");
    };
  }, [pathname]);

  return null;
}
