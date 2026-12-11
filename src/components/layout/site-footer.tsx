import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { footerContact, footerNav, legalNav } from "@/content/navigation";
import { CookieSettingsButton } from "@/components/analytics/consent-and-analytics";
import { showPlaceholders } from "@/lib/placeholders";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

const footerLink = "link-fx text-body text-pearl transition-colors hover:text-white";

/** Midnight footer with a large "Rubion" watermark (owner's Figma homepage, 2026-12-11). */
export function SiteFooter() {
  const socials = site.social.filter((s) => s.url);
  return (
    <footer className="relative isolate overflow-hidden bg-midnight surface-dark" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      {/* Watermark drawn by CSS (::before) so it is decoration, not page text. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 -z-10 -translate-x-1/2 font-sans text-[clamp(6rem,26vw,23.75rem)] leading-none font-semibold whitespace-nowrap text-white opacity-5 select-none before:content-['Rubion'] lg:top-28 lg:bottom-auto"
      />

      <div className="container-page pt-16 pb-12 lg:pt-24">
        <div className="mx-auto grid max-w-[75rem] gap-12 sm:grid-cols-2 lg:grid-cols-[25rem_1fr_1fr_1fr] lg:gap-16">
          <div className="sm:col-span-2 lg:col-span-1">
            <Image src="/brand/rubion-logo-on-dark.svg" alt="Rubion Technologies" width={154} height={54} className="h-12 w-auto" />
            <p className="mt-6 max-w-[22rem] text-body leading-[1.4] text-pearl">
              Enterprise technology and strategic consulting for organizations shaping the future of Africa.
            </p>
            {socials.length ? (
              <ul className="mt-6 flex flex-wrap gap-4">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.url!} className={footerLink} rel="noopener noreferrer" target="_blank">
                      {s.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {footerNav.map((group) => (
            <nav key={group.heading} aria-label={`Footer — ${group.heading}`}>
              <p className="text-body font-bold text-white">{group.heading}</p>
              <ul className="mt-6 space-y-4">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={footerLink}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <p className="text-body font-bold text-white">Get in Touch</p>
            <ul className="mt-6 space-y-4">
              <li>
                <a href={`mailto:${site.contact.email}`} className={footerLink}>
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a href={site.contact.phoneHref} className={footerLink}>
                  {site.contact.phone}
                </a>
              </li>
              {site.contact.address ? (
                <li className="text-body text-pearl">{site.contact.address}</li>
              ) : showPlaceholders ? (
                <li className="max-w-[12rem] text-body text-pearl">{footerContact.address.text}</li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-20 flex max-w-[75rem] flex-col gap-4 border-t border-white/10 pt-6 text-caption text-pearl lg:mt-32 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © <CopyrightYear /> {site.legalName}. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-fx text-caption text-pearl hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton className="link-fx text-caption text-pearl hover:text-white" />
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
