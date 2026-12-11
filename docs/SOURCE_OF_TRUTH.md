# Rubion Technologies — Website Source of Truth

**Status:** v0.4: Phase 1 site built (motion layer, Figma-inspired service and About pages) on placeholders, awaiting Rubion content
**Last updated:** 2026-12-10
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

The owner's Figma file *Rubion (Chukwuvidera)* (frames: Homepage, About us, Services) **is** used as visual inspiration and as the photo source. Owner decision, 2026-12-10. Its copy is reused only where it matches a PRD service, and its numbers, logos and founder details are treated as unconfirmed (see §4 and §10).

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
| `obsidian` | `#1A0A0C` | Guideline | Full-bleed dark sections and photo overlays. Never a card background. |
| `deep-ruby` | `#6C0D19` | Guideline (BIS `#6B0F1A`) | Button hover, dark bands |
| `ruby` (Polished Ruby) | `#C41E3A` | Guideline | Primary CTA, links, icons — **only on white or Pearl** |
| `rose-facet` | `#EA3E57` | Guideline (BIS `#E8425A`) | Accent icons on dark surfaces. Never behind small white text. |
| `pearl` | `#FFF9F7` | Guideline (BIS `#FDF8F7`) | Page background (pure white is for cards and modals) |
| `rich-crimson` | `#9B1B28` | BIS | Home accent words, figure cards and the `crimson` button (white text 8.14:1), used on photos where Polished Ruby is not allowed |
| `rose-gold` | `#C9847A` | BIS | Decorative only (2.85:1 on Pearl) |
| `champagne` | `#F2D4C8` | BIS | Overlines on dark, hover tint on `onDark` buttons |
| `charcoal` | `#1C1C1E` | BIS | Body text |
| `steel` | `#4A4A4A` | BIS | Secondary text (8.5:1 on Pearl) |
| `mist` | `#F0EEEE` | BIS | Alternate section background |
| `midnight` | `#1A1A2E` | Build Prompt (user) | Footer and the home insights band (Figma homepage) |
| `success` / `error` | `#1E6B3A` / `#B3261E` | Claude | Form states (AA on white) |

### Accessibility adjustments (owner said "fix the accessibility adjustments", 2026-12-09)

| Issue | Ratio | Fix applied |
|---|---|---|
| White on Rose Facet (proposed hover) | 3.94 ✗ | Primary hover uses **Deep Ruby** (12.29:1) |
| Polished Ruby on Obsidian/Deep Ruby | 3.29 ✗ | Dark surfaces use the `onDark` button (Pearl fill, Deep Ruby text) and a **Pearl focus ring** (`.surface-dark`) |
| Rose Gold text on Pearl | 2.85 ✗ | Rose Gold is not used for text |
| Focus visibility | — | 2px outline, 3px offset, on every interactive element |
| Figma home cards: white on Rose Facet (`#E8425A`) and on Rose Gold | 3.6 / 2.9 ✗ | "Structured Delivery" uses Polished Ruby (5.84:1); "Local Expertise" keeps Rose Gold with Obsidian text (6.47:1) |
| Motion | — | Every animation is switched off under `prefers-reduced-motion`. Content is fully visible without JavaScript (see §3a). |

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

## 3a. Motion and micro-interactions

On 2026-12-09 the owner asked for the site to be as dramatic and interesting as cqubedigital.com, including its subtle micro-interactions. The patterns come from that site; the expression is Rubion's own (gem, ruby palette, serif display). No text, layout or artwork is copied.

| Effect | Where | Implementation |
|---|---|---|
| Gem facets assemble on load, light sweep, gentle bob | Home hero | `components/brand/gem-mark.tsx` (24 facets from the brand SVG) |
| Headline rises word by word | Hero H1s (on load); section H2s (on scroll) | `<SplitWords>`, rendered on the server |
| Accent phrase | Display headings | DM Serif Display, upright, Rich Crimson on light (`<Accent>`) and Rose Facet on dark (`<AccentDark>`), as in Figma (2026-12-11) |
| Reveal on scroll, staggered lists | Every section | `data-reveal`, `data-stagger` |
| Scroll-scrubbed statement | Home "Who we are" | `<ScrubText>` |
| Service-arm marquee (pauses on hover) | Home | `<Marquee>` |
| Cursor spotlight, tilt and lift | Cards | `data-spotlight`, `data-tilt` |
| Magnetic buttons | Hero, CTA and header buttons | `data-magnetic` |
| Fill-slide hover, arrow turn, drawn underlines | Buttons and links | `.btn-fx`, `.link-fx`, `.nav-fx` |
| Mouse and scroll parallax, drifting glow, grid, film grain | Heroes, dark bands | `data-mouse-parallax`, `data-parallax`, `.glow-drift`, `.bg-grid` |
| Header hides on scroll down and returns on scroll up | Site header | `data-header` (transform only, so no layout shift) |
| Page enter, dropdown pop, drawer slide | Navigation | `app/template.tsx`, `.menu-pop`, `.drawer-slide` |

Rules:
- There is no animation library; one client component (`components/motion/motion-controller.tsx`, about 4 KB) drives everything.
- Content is visible without JavaScript. Elements already on screen at load are never hidden.
- Pointer effects run only on fine-pointer devices.
- Under `prefers-reduced-motion`, nothing moves and everything is shown at once.
- Animate `transform`, `translate` and `opacity` only.
- Never put a reveal and a tilt on the same element: use a wrapper.

Type-scale change for impact (owner request): the home display H1 goes up to 84px, interior hero H1s are 48px from 640px wide, and the large section statements are 36–56px. The minimum body size is unchanged at 16px.

---

## 4. Logo and assets

- `public/brand/rubion-logo-on-dark.svg` is used in the header (Deep Ruby) and the footer (Obsidian). `rubion-logo-on-light.svg` is used for light surfaces and JSON-LD. `rubion-gem.svg` is the gem mark alone. All of them are trimmed from the Drive SVGs.
- `src/app/icon.svg` (gem), `apple-icon.png`, `opengraph-image.png` and `twitter-image.png` were rendered from the brand assets.
- `public/brand/bg-glow.jpg` is the Obsidian ruby-glow background. It is used in the "Why Rubion" band and the closing CTA.
- `src/assets/images/*.jpg`: 19 photographs exported from the owner's Figma file (2026-12-10), resized to 1920px wide, JPEG q80. Alt text and focal points live in `src/content/images.ts`; pages refer to them by name (`photos.coast`, etc.).
  - Service heroes / overview / audience images are mapped per service in `src/content/service-pages.ts`.
  - Listing heroes: solutions→smoke, industries→townAerial, training→hill, partnerships→bridge, careers→parkPath, products→staircase, insights→telescope, case-studies→poleCamera.
  - `founder.jpg` is the Figma portrait. It is shown on /about with placeholder status (no visible badge since 2026-12-11).
  - **Not imported from Figma:** third-party brand logos (no written permission), template/stock thumbnails unrelated to Rubion, and the metrics shown in the frames.
- Still needed: confirmation that the Figma photography is licensed for web use, product screenshots, partner logos (with permission) and approved team portraits.

---

## 5. Information architecture (PRD §2)

| Route | Notes |
|---|---|
| `/` | PRD §3.1 + Build Prompt §4.1 section order |
| `/about` | Built from the Figma About us frame (267:16273): story banner, figures, mission and vision, founder, beliefs, process, photo CTA. Copy in `src/content/about.ts`. |
| `/solutions`, `/solutions/[slug]` ×9 | The five PRD arms (Enterprise IT Consulting, Government Technology, Cybersecurity & Cloud, Technology Distribution, Training & Capacity Building) and the four Figma services (Custom Software Development, Managed IT, Technology Partnerships, Security Advisory). All nine use the Figma Services template; data in `src/content/services.ts`. |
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

Primary navigation: Solutions (menu: six service arms and four services), Products, Industries, Case Studies, Training, Insights, Company (About, Partnerships, Careers), plus a "Contact us" button.

---

## 6. Forms and integrations (PRD §4)

Eight form types are defined in `src/forms/definitions.ts`: consulting, demo, product interest, partnership, training, newsletter, general and job. The newsletter signup appears on article pages only; the owner removed it from the footer on 2026-12-11.

**Engagement dialog (owner, 2026-12-11).** Every "Request engagement" button (and any link to `/contact#consulting`, `ENGAGEMENT_HREF` in `src/lib/engagement.ts`) opens the consulting form in a modal `<dialog>` with an overlay (`src/components/forms/engagement-dialog.tsx`, mounted in the root layout). Service pages pass `data-service` to pre-select the service. Service pages no longer have an inline inquiry form. Without JS, and on the contact page itself, the link goes to the inline consulting form on /contact.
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
- Each content entry has a `status` of `approved`, `draft` or `placeholder`. Placeholder text is in `[square brackets]`. The visible PLACEHOLDER / "to confirm" badges were removed at the owner's request on 2026-12-11, so `npm run content:audit` (and the `status` field) is now the only record of what still needs confirming.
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
| Framer Motion | Not used. CSS plus one small vanilla controller (§3a). | Keeps the bundle small, which matters for the 4G target (C4). |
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
3. Founder bio, portrait and LinkedIn; any other leadership. The Figma file names the founder **"Praise Oshilim"**; the confirmed name in use is **"Praise Kelechi O."**. Which is correct? The Figma bio, portrait and stats (10+ years, 80+ projects, 15+ enterprise clients, 6 countries) are shown as placeholders until confirmed.
4. Company story, founding year and mission statement.
5. Confirmed sub-services for each of the five service arms (the "What's included" lists are proposed placeholders), and approval of the draft service copy.
5a. Licence for the photographs in the Figma file.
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
| 2026-12-09 | Make the site as dramatic as cqubedigital.com, with its micro-interactions (§3a). This supersedes the "Trukkas simplicity first" direction for motion and scale. | Owner |
| 2026-12-10 | Use the Figma Homepage, About us and Services frames as inspiration; fill thin sections and use the Figma photography | Owner |
| 2026-12-10 | Keep the five PRD service arms, restyled in the Figma Services layout (photo hero, overview, audience, approach, included accordion, engagement, work, closing). Reuse Figma copy only where a service matches. | Owner |
| 2026-12-10 | Include the Figma founder photo, bio and stats, marked unconfirmed (placeholder) | Owner |
| 2026-12-11 | Remove the "Precision. Trust. Impact." brand line and the "Rubion Insights" newsletter card from the footer | Owner |
| 2026-12-11 | No grid-line backgrounds anywhere; home solution cards keep the spotlight and arrow interactions without photos | Owner |
| 2026-12-11 | "Request a Consulting Engagement" becomes "Request engagement"; its form opens in a modal with an overlay instead of sitting at the bottom of service pages | Owner |
| 2026-12-11 | Remove all visible placeholder badges. Placeholder content itself stays (and still hides when `NEXT_PUBLIC_SHOW_PLACEHOLDERS=false`). | Owner |
| 2026-12-11 | A betterstack.com-inspired dark home hero was tried and withdrawn; keep the Pearl home hero with the gem and the ruby service marquee | Owner |
| 2026-12-11 | Rebuild the home page from the Figma Homepage frame (node 267:15635). This supersedes the Pearl gem hero and marquee. | Owner |
| 2026-12-11 | Header and footer restyled site-wide to match Figma: light Pearl header with a Polished Ruby "Start a Project" button (opens the engagement dialog); Midnight footer with a large "Rubion" watermark and a "Get in Touch" column. The header menu links stay as they were. This replaces the Deep Ruby header. | Owner |
| 2026-12-11 | Headings keep DM Serif Display (Figma uses Archivo); layout and colours follow Figma | Owner |
| 2026-12-11 | Use the Figma home text word for word. Figures, case-study cards, service descriptions and the footer address are Figma filler, stored as placeholders in `src/content/home.ts` and `navigation.ts` | Owner |
| 2026-12-11 | Home shows Figma's four services (Custom Software Development, Managed IT, Technology Partnerships, Security Advisory), linked to the closest service pages | Owner |
| 2026-12-11 | Footer keeps the confirmed email and phone instead of the Figma sample contacts; the newsletter typo "newletter" is corrected; Figma's template thumbnails (Relume, Figma tutorials) are replaced with Rubion photography | Claude |
| 2026-12-11 | Rebuild the other pages from Figma (About us and the Services frames) and carry the new style across the site | Owner |
| 2026-12-11 | The four Figma services get their own pages under `/solutions/` (custom-software-development, managed-it, technology-partnerships, security-advisory) instead of being mapped onto PRD arms whose scope differs. The five PRD arms keep their pages and their copy, restyled with the same Figma template. Home service cards and a new "Services" group in the Solutions menu link to the new pages. | Claude |
| 2026-12-11 | Figma service text is used word for word (draft), including text Figma repeats from another frame: the process step descriptions on Managed IT and Security Advisory, the closing on Technology Partnerships and the "Built for massive throughput" audience subtitle. The Figma sample case study and the empty "What's included" groups are placeholders. | Claude |
| 2026-12-11 | Third-party brand logos in the Figma Technology Partnerships frame (client logos and the platform strip) are not shown; the platforms are named in text, as a placeholder, until partnerships and logo permissions are confirmed (PRD §3.1) | Claude |
| 2026-12-11 | About follows Figma: Figma subtitle and vision wording, "People behind the work" and beliefs intros, CTA with "Contact Us". The "Why we are called Rubion" / values section and the certifications placeholder are removed (not in Figma; values remain on /careers). The founder keeps the confirmed name Praise Kelechi O. (Figma shows a different surname). | Claude |
| 2026-12-11 | Site-wide style from Figma: upright Rich Crimson accent words, DM Sans uppercase overlines in Obsidian (white on dark), larger section titles, 6px card radius with a Champagne hairline, Pearl/Champagne secondary button, photo CTA box (Rich Crimson + Pearl buttons) for every closing band. The Figma frames' black footer is not used; the Midnight home footer stays. | Claude |

---

## 11. Change log

| Date | Change |
|---|---|
| 2026-12-09 | v0.1: discovery document created (outside the repo). |
| 2026-12-09 | v0.2: owner decisions applied and PRD/BIS reconciled. Phase 1 site built with all routes, forms, SEO, consent, tests and CI. Document moved into the repo. |
| 2026-12-09 | v0.3: added the motion and micro-interaction layer (§3a), the home page redesign, DM Serif Display Italic, and a footer brand line ("Precision. Trust. Impact." from Brand Guideline p2). |
| 2026-12-10 | v0.4: Figma-inspired pass. Service pages rebuilt in the Figma Services layout (`src/content/service-pages.ts`); photo-banner `PageHero` on listing pages; About rebuilt (story, stats, mission/vision, founder, beliefs, values, process); home gains a landscape band, photo hover on solution cards, a case-study image and a photo CTA. New motion helpers: `data-reveal="clip"`, `.hero-zoom`, `.img-zoom`, `.acc` accordion, `.draw-line`. |
| 2026-12-11 | Footer simplified: brand line and newsletter card removed; the newsletter test now runs on an article page. |
| 2026-12-11 | Removed the `bg-grid` / `bg-grid-dark` backgrounds (home, page heroes, About, service pages, CTA band) and the hover photos on the home solution cards. |
| 2026-12-11 | Renamed the consulting button to "Request engagement"; added the engagement dialog and removed the inline inquiry form from the five service pages. |
| 2026-12-11 | Removed the short dash before section overlines (e.g. "Who we are") in `SectionHeading`, `PageHero` and the home page (owner request). |
| 2026-12-11 | "What's included" accordions on service pages open one group at a time (`<details name>`, with a fallback in `MotionController` for older browsers). The site has no other accordions; the desktop menus already open one at a time. |
| 2026-12-11 | Removed the `PlaceholderTag` badge component and all 30 of its uses (including the badge inside `PlaceholderBlock`). |
| 2026-12-11 | Reverted the trial dark home hero (never merged to main). Kept its test fix: the header motion test waits for the motion controller before scrolling. |
| 2026-12-11 | Service pages rebuilt from the Figma Services frames as one data-driven template (`src/app/solutions/[slug]/page.tsx`, `src/content/services.ts`): photo banner, two statements (alignment per page), overview (photo or platforms panel), audience, approach (stacked, side or centred; Deep Ruby or Midnight), "What's included" (centred or side, with group descriptions), "How we engage" with process steps in rows of three, Figma case-study card, Champagne closing box. Four new routes; "Services" group in the Solutions menu and mobile drawer; services section on /solutions (`ServicePhotoCard`, shared with home); four new "Service of interest" options; routes added to the smoke and axe suites plus a pre-selection test. |
| 2026-12-11 | About rebuilt from the Figma About us frame; `CtaBand` is now the Figma photo CTA box (used on home, About and the listing pages); `Accent`, `SectionHeading`, `PageHero`, `Card` and the `secondary` button restyled site-wide. |
| 2026-12-11 | Home rebuilt from Figma: photo hero with a strip, "Meet your enterprise expert" cards, coast landscape, four service cards, "Rubion Figures", insights carousel (`HomeCarousel`), "What we've built", photo CTA and an inline newsletter (`LeadForm inline`). New `crimson` and `neutral` button variants, `.card-rings` and `.bg-topo` decorations, `cottage.jpg` from the Figma file. Header is light (80px tall from 1024px); footer is Midnight with a CSS watermark. |
