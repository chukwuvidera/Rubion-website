# CLAUDE.md: Rubion Technologies website

Read `docs/SOURCE_OF_TRUTH.md` first. When something is decided, update its Decision log and Change log. If the decision changes a rule below, update this file too.

## Project
Rubion Technologies Ltd is a Nigerian full-spectrum ICT company. This repository is its corporate marketing and lead-generation site. Stack: Next.js 16 App Router (Cache Components), React 19, TypeScript strict, Tailwind v4, RHF + Zod.

## Hard rules
- **Never invent company facts.** That covers history, dates, clients, partners, logos, certifications, metrics, testimonials, prices, products, case studies, bios and addresses. Use a `status: "placeholder"` entry with `[bracketed]` text, and run `npm run content:audit`. Placeholders carry no visible badge (owner, 2026-12-11), so the audit is the only list of what still needs confirming.
- Do **not** commit the PRD, the Brand Identity System, the Brand Guideline or the build brief. The PRD is confidential and this repo is currently public.
- Owner-confirmed facts:
  - Founder: **Praise Kelechi O.**
  - Phone: +234 708 3990 844
  - Email: info@rubion.ng
  - Domain: rubion.ng
- No CRM, CMS or email vendor is hard-coded. Integrations go through `src/lib/integrations/*` and are switched on by env vars.
- Design direction: dramatic and interactive, in the spirit of cqubedigital.com (owner, 2026-12-09), expressed through Rubion's gem, ruby palette and serif display type. Never copy their text, layouts or artwork. The owner's Figma file (Homepage, About us, Services frames) is the visual reference for page layouts and the source of `src/assets/images` (2026-12-10); its numbers, logos and founder details stay placeholders until confirmed. The home page, header and footer follow the Figma Homepage frame (owner, 2026-12-11; home copy in `src/content/home.ts`). About and all `/solutions/[slug]` pages follow the Figma About us and Services frames (copy in `src/content/about.ts` and `src/content/services.ts`); new pages should reuse that style: upright Rich Crimson accent words, DM Sans uppercase overlines, the Figma photo `CtaBand`. Motion rules are in SOURCE_OF_TRUTH §3a: content visible without JS, honour reduced motion, animate transform and opacity only.

## Brand
- **Colours** follow the Brand Guideline (`src/app/globals.css`):
  - Obsidian `#1A0A0C`, Deep Ruby `#6C0D19`, Polished Ruby `#C41E3A`, Rose Facet `#EA3E57`, Pearl `#FFF9F7`.
  - The BIS extras are Rich Crimson, Rose Gold, Champagne, Charcoal, Steel and Mist. Midnight Navy is used for the footer, the home insights band and the Midnight approach cards on service pages.
- **Colour rules:**
  - Polished Ruby only ever sits on white or Pearl. On dark surfaces, use the `onDark` / `onDarkOutline` buttons; on photographs, use the Rich Crimson `crimson` button.
  - Obsidian is never a card background.
  - Pure white is for cards and modals only.
  - Never place white text on Rose Facet.
- **Type** follows the build prompt:
  - DM Serif Display for display, H1 and H2.
  - DM Sans for H3, body (16px minimum) and UI.
  - JetBrains Mono for technical labels.
  - New `text-*` size names must also be added in `src/lib/utils.ts` (tailwind-merge).
- **Accessibility:** WCAG 2.1 AA, and axe must find zero serious or critical issues (`npm run test:e2e`). Keep visible focus states and a single H1 per page.

## Next.js 16 gotchas
- For dynamic routes, `generateStaticParams` must return at least one entry. Use `staticSlugs()`; the `__none__` sentinel then hits `notFound()`.
- `params` is a Promise. Use the generated `PageProps<"/route/[slug]">` type and run `next typegen` before `tsc`.
- `new Date()` in a server component needs `'use cache'`.
- The bundled docs are in `node_modules/next/dist/docs/`.

## Commands
`npm run dev` · `npm run lint` · `npm run typecheck` · `npm run build` · `npm run test:e2e` (after build) · `npm run content:audit`
