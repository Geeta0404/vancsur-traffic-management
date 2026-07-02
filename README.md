# Vancsur Traffic Management — Website

Production Next.js rebuild of [vancsurtraffic.ca](https://vancsurtraffic.ca). See
[ARCHITECTURE.md](./ARCHITECTURE.md) for the sitemap, component structure, routing
plan, and data flow.

## Getting Started

```bash
npm install
cp .env.example .env.local   # add RESEND_API_KEY to enable the contact form
npm run dev
```

## Coding Standards

- **Folder structure**: `src/app` (routes only), `src/components` (grouped by
  `layout/`, `shared/`, `home/`, `contact/`, `ui/`), `src/lib` (data + utilities, no
  React), `src/context`, `src/emails`. Path alias `@/*` → `src/*`.
- **Naming**: components are `PascalCase.tsx`; data/utility modules are
  `kebab-case.ts` or `camelCase.ts` matching their exported symbol.
- **Component architecture**: Server Components by default; a file is only marked
  `"use client"` when it needs state, effects, or browser APIs (forms, the palette
  switcher, the header's scroll listener, animated hero content). Shared UI lives once
  in `components/shared` rather than being duplicated per page — see the service
  detail template in `app/services/[slug]/page.tsx`, which renders all 6 services
  from one file.
- **Styling**: Tailwind CSS v4, utility-first, no inline styles except where a value is
  computed at runtime (e.g. a palette swatch gradient). Theme colors are CSS custom
  properties (`--primary`, `--background`, etc.) mapped through `@theme inline` in
  `globals.css`, so the same utility classes (`bg-primary`, `text-foreground`) render
  correctly under all 10 themes.
- **Type safety**: TypeScript `strict: true`. Form input is validated with `zod`
  schemas shared between the client (`react-hook-form` + `@hookform/resolvers`) and
  the server action, so validation logic is never duplicated.
- **Linting**: `eslint-config-next` (core-web-vitals + typescript) via flat config.
  `npm run lint` must pass with zero errors before merging.
- **Testing / verification process** for this build: `npm run lint`, `npx tsc
  --noEmit`, and `npm run build` all pass cleanly; every route was confirmed to
  statically prerender (`○`/`●` in the build output — no server-rendered pages); the
  palette switcher, WhatsApp button, contact form validation, and the contact server
  action were exercised directly in a running dev server.

## Environment Variables

See `.env.example`. `RESEND_API_KEY` is required for the contact form to actually
deliver email — without it, the form still validates and submits, but returns a
friendly "not configured" message instead of sending.

## Known TODOs Before Launch

- Swap every image in `src/lib/images.ts` for real Vancsur photography (each entry is
  marked with a `// TODO` comment).
- Replace the text wordmark in `src/components/layout/Logo.tsx` with the real logo
  file once supplied.
- Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in the Vercel
  project's environment variables.
- Connect the Vercel project and production domain (not performed in this session).
