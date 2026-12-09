# Rubion Technologies — Website Source of Truth

**Status:** v0.2: Phase 1 site built on placeholders and awaiting Rubion content
**Last updated:** 2026-12-09
**Decision owner:** the Rubion project owner. Claude records decisions but does not decide company facts.

This file brings requirements, brand rules, decisions and open questions together in one place. If a source disagrees with this file, apply the precedence rules in §0, update this file and add an entry to the Change log (§12).

> **Confidentiality.** The PRD is marked *Confidential — for design & development team use only*. Do not commit it, the Brand Identity System, the Brand Guideline or the build brief to this repository while the repository is public. This file therefore cites PRD sections by number rather than reproducing them.

---

## 0. Precedence (which source wins)

1. Explicit, dated owner decisions (§10 Decision log).
2. **Rubion 01 Website PRD** v1.0 (March 2026, 21 pp). Covers scope, IA, page requirements, forms, CMS, SEO, security and phases.
3. **Brand Guideline** (16 pp, May 2026). Covers the logo, the five-swatch palette and the colour application rules.
4. **Brand Identity System** v1.0.0 (April 2026). Covers the extended palette, CSS token names and component guidance.
5. **Website Build Prompt** v1.0. A consolidated brief. **The owner chose it for typography.**
6. Claude recommendations, always labelled as such.

Designer mockups in Drive are **not** used. Owner decision, 2026-12-09.

Status labels: `CONFIRMED` (in a Rubion source) · `DECIDED` (owner) · `DRAFT` (copy written for review, no factual claims) · `PLACEHOLDER` (stands in for missing business facts) · `OPEN`.

---

## 1. Company facts in use

| Fact | Value | Status / source |
|---|---|---|
| Legal name | Rubion Technologies Ltd | CONFIRMED — Brand Guideline p2 |
| Description, vision, name origin, five core values | see `src/content/site.ts` | CONFIRMED — Brand Guideline p2 |
| Founder | **Praise Kelechi O.**, Founder | DECIDED 2026-12-09 (email-signature name) |
| Phone | +234 708 3990 844 | DECIDED 2026-12-09 (stationery) |
| Email | info@rubion.ng | DECIDED 2026-12-09 (stationery) |
| Website | rubion.ng | DECIDED 2026-12-09 (stationery) |
| Office address, hours, map | — | PLACEHOLDER |
| Social profile URLs (LinkedIn, X, Facebook, YouTube) | — | PLACEHOLDER |
| Mission statement, founding year, history | — | OPEN — never invent |

---

## 2. Colour tokens (`src/app/globals.css`)

The owner decided on 2026-12-09 to **follow the brand guide for colours**. The five Brand Guideline swatches therefore win wherever they differ from the Brand Identity System. The Brand Identity System supplies the remaining tokens.

| Token | Hex | Source | Use |
|---|---|---|---|
| `obsidian` | `#1A0A0C` | Guideline | Full-bleed dark sections, footer. Never a card background. |
| `deep-ruby` | `#6C0D19` | Guideline (BIS `#6B0F1A`) | Header, button hover, dark bands |
| `ruby` (Polished Ruby) | `#C41E3A` | Guideline | Primary CTA, links, icons — **only on white or Pearl** |
| `rose-facet` | `#EA3E57` | Guideline (BIS `#E8425A`) | Accent icons on dark surfaces. Never behind small white text. |
| `pearl` | `#FFF9F7` | Guideline (BIS `#FDF8F7`) | Page background (pure white is for cards and modals) |
| `rich-crimson` | `#9B1B28` | BIS | Decorative accent rule only |
| `rose-gold` | `#C9847A` | BIS | Decorative only (2.85:1 on Pearl) |
| `champagne` | `#F2D4C8` | BIS | Overlines on dark, hover tint on `onDark` buttons |
| `charcoal` | `#1C1C1E` | BIS | Body text |
| `steel` | `#4A4A4A` | BIS | Secondary text (8.5:1 on Pearl) |
| `mist` | `#F0EEEE` | BIS | Alternate section background |
| `midnight` | `#1A1A2E` | Build Prompt (user) | Used once, for the products teaser band |
| `success` / `error` | `#1E6B3A` / `#B3261E` | Claude | Form states (AA on white) |

### Accessibility adjustments (owner said "fix the accessibility adjustments", 2026-12-09)

| Issue | Ratio | Fix applied |
|---|---|---|
| White on Rose Facet (proposed hover) | 3.94 ✗ | Primary hover uses **Deep Ruby** (12.29:1) |
| Polished Ruby on Obsidian/Deep Ruby | 3.29 ✗ | Dark surfaces use the `onDark` button (Pearl fill, Deep Ruby text) and a **Pearl focus ring** (`.surface-dark`) |
| Rose Gold text on Pearl | 2.85 ✗ | Rose Gold is not used for text |
| Focus visibility | — | 2px outline, 3px offset, on every interactive element |
| Motion | — | No JS animation. CSS transitions are switched off under `prefers-reduced-motion`. |

The automated axe check (WCAG 2.1 A/AA tags) finds no serious or critical violations on 29 pages, including the placeholder detail pages, at desktop and mobile sizes (`tests/e2e/a11y.spec.ts`).

---

## 3. Typography

On 2026-12-09 the owner decided to follow the build prompt for typography. The fonts are self-hosted from `src/app/fonts/` (woff2 from Fontsource, SIL OFL).

| Role | Font | Size |
|---|---|---|
| Display (home H1) | DM Serif Display | clamp 40→72px |
| H1 | DM Serif Display | 40px (32px on small screens) |
| H2 | DM Serif Display | 30px (26px on small screens) |
| H3 | DM Sans, semibold | 22px |
| Lead | DM Sans | 18px |
| Body | DM Sans | **16px minimum** |
| Button | DM Sans, semibold | 15px |
| Caption / overline | DM Sans | 14 / 13px |
| Technical (step numbers, tags) | JetBrains Mono | 13–14px |

The custom size names must stay registered in `src/lib/utils.ts` (tailwind-merge). Otherwise `text-h2` is mistaken for a colour and dropped.

---

## 4. Logo and assets

- `public/brand/rubion-logo-on-dark.svg` is used in the header (Deep Ruby) and the footer (Obsidian). `rubion-logo-on-light.svg` is used for light surfaces and JSON-LD. `rubion-gem.svg` is the gem mark alone. All of them are trimmed from the Drive SVGs.
- `src/app/icon.svg` (gem), `apple-icon.png`, `opengraph-image.png` and `twitter-image.png` were rendered from the brand assets.
- `public/brand/bg-glow.jpg` is the Obsidian ruby-glow background. It is used in the "Why Rubion" band and the closing CTA.
- Still needed: approved photography, product screenshots, partner logos (with permission) and team portraits.

---

## 5. Information architecture (PRD §2)

| Route | Notes |
|---|---|
| `/` | PRD §3.1 + Build Prompt §4.1 section order |
| `/about` | Story placeholder, vision, values, leadership, credentials |
| `/solutions`, `/solutions/[slug]` ×5 | Enterprise IT Consulting, Government Technology, Cybersecurity & Cloud, Technology Distribution, Training & Capacity Building |
| `/products`, `/products/[slug]` | Products & Platforms is the 6th arm (PRD §2.1). Shows coming soon plus an interest form. |
| `/industries`, `/industries/[slug]` ×3 | Phase 1: Finance & Banking, Public Sector, Education. Healthcare, Energy, FMCG and Telecoms are listed only. |
| `/case-studies`, `/case-studies/[slug]` | Filters by industry and service arm |
| `/insights`, `/insights/[slug]` | Search, category and tag filters; Article JSON-LD |
| `/training`, `/training/[slug]` | Catalogue filter, workshop calendar, corporate section, registration |
| `/partnerships` | Partnership models, process, partner logos (permission only), inquiry |
| `/careers`, `/careers/[slug]` | Culture (core values), benefits, filterable listings `#listings`, CV upload |
| `/contact` | Inquiry routing, consulting and general forms, details, map placeholder |
| `/privacy-policy`, `/terms`, `/cookies`, `/accessibility`, `/sitemap` | Legal pages are outlines awaiting legal review |
| `/sitemap.xml`, `/robots.txt` | Placeholder pages are excluded and noindexed. `/admin`, `/studio` and `/api` are disallowed. |

Primary navigation: Solutions (menu of six), Products, Industries, Case Studies, Training, Insights, Company (About, Partnerships, Careers), plus a "Contact us" button.

---

## 6. Forms and integrations (PRD §4)

Eight form types are defined in `src/forms/definitions.ts`: consulting, demo, product interest, partnership, training, newsletter, general and job.
- The client and server share one Zod schema.
- Required fields carry an asterisk with screen-reader text.
- Errors use `aria-describedby`, and focus moves to the first invalid field.
- Every form has an NDPR consent checkbox.
- Spam protection is a honeypot, a 2.5 s minimum fill time and a per-IP rate limit (in-memory, so it applies per server instance).

Delivery (`src/lib/integrations/leads.ts`) is chosen by environment variables (see `.env.example`):
- a generic webhook for CRM/Zapier/Make;
- Resend for the internal notification and the submitter's confirmation email;
- otherwise **log-only**, with a preview notice shown in the success state.

No CRM vendor is hard-coded. Analytics are GTM/GA4, loaded only after cookie consent (`NEXT_PUBLIC_GTM_ID`).

---

## 7. Content governance

- **Never invent** history, dates, clients, partners, logos, certifications, metrics, testimonials, prices, products, case studies, bios or addresses.
- Each content entry has a `status` of `approved`, `draft` or `placeholder`. Placeholder text is in `[square brackets]` and carries a visible **PLACEHOLDER** tag.
- `NEXT_PUBLIC_SHOW_PLACEHOLDERS=false`:
  - hides placeholder collection entries and placeholder blocks;
  - makes placeholder detail pages return 404;
  - leaves empty states in their place.
- `npm run content:audit` lists every outstanding placeholder before launch.
- Service descriptions, industry challenges, the methodology and partnership-model copy are **DRAFT**: neutral copy for Rubion to approve. Sub-service lists are **PLACEHOLDER** ("To confirm").

---

## 8. Technical baseline

| Area | What is in place |
|---|---|
| Framework and language | Next.js 16 (App Router, Cache Components, static prerender), React 19, TypeScript strict |
| Styling and components | Tailwind CSS v4 tokens. Hand-built components in the shadcn/Radix style; Radix Dialog drives the mobile menu. |
| Forms and icons | React Hook Form + Zod; Phosphor icons |
| Security headers | CSP, HSTS, nosniff, frame DENY, Referrer-Policy and Permissions-Policy (`next.config.ts`) |
| Testing | Playwright smoke, axe, form and navigation suites (desktop and Pixel 7) |
| CI and dependencies | GitHub Actions runs lint, typecheck, build and e2e; Dependabot keeps dependencies current |

### Deviations from the PRD / Build Prompt (Claude, for owner review)

| PRD item | Current state | Reason / next step |
|---|---|---|
| Sanity CMS | **Not connected.** A typed local content layer in `src/content` mirrors the PRD §7 content types. | Connect it once the CMS and account exist; pages read through the same types. |
| Framer Motion | Not used. Restrained CSS transitions only. | Keeps the bundle small, which matters for the 4G target (C4). |
| Site search (Algolia/Meilisearch) | Client-side filter | Swap in a hosted search once the article volume justifies it. |
| i18n routing | English only, with `lang="en-NG"`. Locale-prefixed routing is not scaffolded. | Add it when a second language is planned. |
| Storybook | Not set up | Optional. Components are small and token-driven. |
| CRM (HubSpot/Zoho) and email (SendGrid/Resend) | Webhook and Resend adapters, switched on by env vars | Waiting on the provider decision and credentials |
| Cloudinary | `next/image` with local assets | Add a loader when a Cloudinary account exists |
| Rate limiting | In-memory, per instance | Use Upstash/Redis or the Vercel firewall in production |
| Private repository | **The GitHub repo is public** | PRD §6.1 requires a private repo with branch protection. Make it private. |

---

## 9. Open questions (content needed from Rubion)

1. Office address, opening hours and permission to embed a Google Map.
2. Social profile URLs (LinkedIn, X, Facebook, YouTube).
3. Founder bio, portrait and LinkedIn; any other leadership.
4. Company story, founding year and mission statement.
5. Confirmed sub-services for each of the five service arms, and approval of the draft service copy.
6. At least 3 approved case studies (anonymised unless written permission exists).
7. At least 5 articles with author names.
8. Training courses, schedules, fees and delivery modes; the workshop calendar.
9. Open roles, benefits, and the HR inbox for applications.
10. Products: names, status and real screenshots, or confirmation that none launch in Phase 1.
11. Partner logos with written permission; certifications and awards with evidence.
12. Company profile PDF.
13. Legal copy: privacy policy, terms, cookie policy (NDPA/NDPR).
14. Providers and credentials: CRM, transactional email, newsletter (Mailchimp/Brevo), GTM ID, hosting and DNS.
15. Make the GitHub repository private (PRD §6.1).

---

## 10. Decision log

| Date | Decision | By |
|---|---|---|
| pre-2026-12-09 | Trukkas is the primary design reference, Komyut secondary and CQube supporting | Owner (Build Prompt §6) |
| 2026-12-09 | Typography follows the build prompt: DM Serif Display, DM Sans and JetBrains Mono, with 16px minimum body text | Owner |
| 2026-12-09 | Colours follow the Brand Guideline (five swatches); the BIS supplies the remaining tokens | Owner |
| 2026-12-09 | Apply the accessibility adjustments listed in §2 | Owner |
| 2026-12-09 | Founder is "Praise Kelechi O." (email signature). Use the stationery contact details. | Owner |
| 2026-12-09 | Ignore the Drive design mockup and follow the build prompt | Owner |
| 2026-12-09 | Use placeholders wherever business content is uncertain | Owner |
| 2026-12-09 | Code lives in `github.com/chukwuvidera/Rubion-website` | Owner |
| 2026-12-09 | Header is Deep Ruby with the on-dark logo; heroes are Pearl so the ruby CTA stays on Pearl | Claude (follows the brand rule) |

---

## 11. Change log

| Date | Change |
|---|---|
| 2026-12-09 | v0.1: discovery document created (outside the repo). |
| 2026-12-09 | v0.2: owner decisions applied and PRD/BIS reconciled. Phase 1 site built with all routes, forms, SEO, consent, tests and CI. Document moved into the repo. |
