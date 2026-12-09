import Image from "next/image";
import Link from "next/link";
import { Envelope, Phone } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/content/site";
import { footerNav, legalNav } from "@/content/navigation";
import { LeadForm } from "@/components/forms/lead-form";
import { CookieSettingsButton } from "@/components/analytics/consent-and-analytics";
import { PlaceholderTag } from "@/components/ui/placeholder";
import { showPlaceholders } from "@/lib/placeholders";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

const footerLink = "link-fx text-caption text-pearl/80 transition-colors hover:text-white";

/** Obsidian footer (Build Prompt §3 "Footer", PRD §2.3). */
export function SiteFooter() {
  const socials = site.social.filter((s) => s.url);
  return (
    <footer className="bg-obsidian surface-dark" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Image src="/brand/rubion-logo-on-dark.svg" alt="Rubion Technologies" width={170} height={60} className="h-12 w-auto" />
          <p className="mt-5 max-w-sm text-caption text-pearl/80">{site.description}</p>
          <ul className="mt-6 space-y-3 text-caption">
            <li>
              <a href={site.contact.phoneHref} className="inline-flex items-center gap-2 text-pearl hover:underline underline-offset-4">
                <Phone size={18} aria-hidden="true" /> {site.contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2 text-pearl hover:underline underline-offset-4">
                <Envelope size={18} aria-hidden="true" /> {site.contact.email}
              </a>
            </li>
          </ul>
          {socials.length ? (
            <ul className="mt-6 flex flex-wrap gap-4 text-caption">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url!} className={footerLink} rel="noopener noreferrer" target="_blank">
                    {s.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : showPlaceholders ? (
            <p className="mt-6 flex flex-wrap items-center gap-2 text-caption text-pearl/75">
              <PlaceholderTag className="border-pearl/50 bg-transparent text-pearl/80" />
              LinkedIn, X, Facebook and YouTube links — awaiting profile URLs
            </p>
          ) : null}
        </div>

        {footerNav.map((group) => (
          <nav key={group.heading} aria-label={`Footer — ${group.heading}`} className="lg:col-span-2">
            <p className="text-overline font-semibold tracking-[0.12em] text-champagne uppercase">{group.heading}</p>
            <ul className="mt-4 space-y-2.5">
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

        <div className="lg:col-span-4">
          <div className="rounded-[var(--radius-card)] bg-white p-6 text-charcoal [--focus-ring:var(--color-ruby)]">
            <p className="text-h3 font-semibold text-obsidian" id="newsletter-heading">
              Rubion Insights
            </p>
            <p className="mt-1.5 mb-4 text-caption text-steel">
              Occasional updates on ICT, security and digital transformation. No spam; unsubscribe any time.
            </p>
            <LeadForm formId="newsletter" compact />
          </div>
        </div>
      </div>

      {/* Brand line from the Brand Guideline (p2): "built on precision, trust, and long-term impact". */}
      <div aria-hidden="true" className="container-page overflow-hidden pb-6">
        <p
          data-reveal
          className="font-display text-[clamp(2.75rem,7.2vw,6.75rem)] leading-[0.95] tracking-[-0.02em] select-none lg:whitespace-nowrap"
        >
          <span className="text-outline">Precision. Trust. </span>
          <span className="text-rose-facet italic">Impact.</span>
        </p>
      </div>

      <div className="border-t border-pearl/15">
        <div className="container-page flex flex-col gap-4 py-6 text-caption text-pearl/75 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © <CopyrightYear /> {site.legalName}. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={footerLink}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton className={footerLink} />
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
