import Image from "next/image";
import Link from "next/link";
import { DesktopNav, MobileNav } from "./main-nav";
import { ButtonLink } from "@/components/ui/button";

/** Sticky Deep Ruby top bar with white text (Build Prompt §7). */
export function SiteHeader() {
  return (
    <header data-header className="sticky top-0 z-40 bg-deep-ruby surface-dark">
      <div className="container-page flex h-[var(--header-height)] items-center justify-between gap-6">
        <Link href="/" className="shrink-0 rounded-sm" aria-label="Rubion Technologies — home">
          <Image
            src="/brand/rubion-logo-on-dark.svg"
            alt=""
            width={140}
            height={49}
            priority
            className="h-10 w-auto"
          />
        </Link>
        <DesktopNav />
        <div className="flex items-center gap-2">
          <ButtonLink href="/contact" variant="onDark" size="sm" className="hidden sm:inline-flex" data-magnetic="0.2">
            Contact us
          </ButtonLink>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only z-50 rounded-md bg-pearl px-4 py-3 font-semibold text-deep-ruby focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Skip to main content
    </a>
  );
}
