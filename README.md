# Rubion Technologies — website

Corporate website for **Rubion Technologies Ltd**, a full-spectrum ICT solutions company (rubion.ng).

- **Source of truth:** [`docs/SOURCE_OF_TRUTH.md`](docs/SOURCE_OF_TRUTH.md) holds brand tokens, decisions, open questions and deviations.
- **Working rules for AI assistants:** [`CLAUDE.md`](CLAUDE.md).

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript (strict) · Tailwind CSS v4 · React Hook Form + Zod · Radix Dialog · Phosphor icons · Playwright + axe-core.

## Getting started

```bash
npm ci
cp .env.example .env.local   # optional; everything works without it
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generates route types, then `tsc --noEmit` |
| `npm run build` | Production build (static prerender) |
| `npm run test:e2e` | Playwright smoke, accessibility (axe), form and navigation tests; run `npm run build` first |
| `npm run content:audit` | Lists placeholder and draft content; exits 1 while blocking placeholders remain |

## Project layout

```
src/
  app/                 routes (one folder per page), metadata routes, server action
  components/
    layout/            header, navigation, footer, breadcrumbs, page hero, legal shell
    sections/          cards, filter grid, form section, CTA band
    forms/             LeadForm (client) shared by every form
    ui/                button, card, section, icon, placeholder primitives
    seo/ analytics/    JSON-LD helpers, consent banner + GTM
  content/             typed content (site facts, solutions, industries, collections)
  forms/definitions.ts form fields + Zod schemas (shared by client and server)
  lib/                 seo, placeholders, routes, analytics, integrations (leads, rate limit)
public/brand/          logos, gem mark, background
tests/e2e/             Playwright suites
```

## Content and placeholders

Every content entry has a `status` of `approved`, `draft` or `placeholder`. Placeholders use `[bracketed]` text and carry a visible **PLACEHOLDER** tag. **Never invent company facts.** If something is missing, add a placeholder and record the question in the source of truth.

Set `NEXT_PUBLIC_SHOW_PLACEHOLDERS=false` for production. Placeholder entries and blocks are then hidden, placeholder detail pages return 404, and listings show their empty states.

## Forms and integrations

All forms post to one server action (`src/app/actions/submit-form.ts`). That action:
- validates with the shared Zod schema;
- checks the honeypot, minimum fill time and rate limit;
- hands the lead to `src/lib/integrations/leads.ts`.

Delivery is configured with environment variables (see `.env.example`):
- `LEAD_WEBHOOK_URL`: JSON to any CRM, Zapier or Make endpoint.
- `RESEND_API_KEY` + `LEAD_NOTIFY_TO` + `EMAIL_FROM`: internal notification email plus a confirmation to the submitter.
- Nothing set: submissions are logged on the server, and the success message says so while placeholders are shown.

Analytics: set `NEXT_PUBLIC_GTM_ID`. Google Tag Manager loads only after the visitor accepts analytics cookies.

## Deployment

The site targets Vercel. Configure the environment variables from `.env.example` in the project settings. Use `rubion.ng` as the production domain and redirect `www` to the apex.
