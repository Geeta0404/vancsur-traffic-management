# Site Architecture — Vancsur Traffic Management

## Sitemap / Page Hierarchy

```
/                                    Home
/about                               About
/services                            Services overview
/services/traffic-control-person     Service detail (dynamic route)
/services/lane-closure-technician    Service detail (dynamic route)
/services/traffic-management-plans   Service detail (dynamic route)
/services/special-events             Service detail (dynamic route)
/services/emergency-response         Service detail (dynamic route)
/services/equipment-rental-sales     Service detail (dynamic route)
/contact                             Contact + quote request form
/sitemap.xml, /robots.txt            Generated (app/sitemap.ts, app/robots.ts)
```

The six service pages are **not** six separate `page.tsx` files. They render through a
single dynamic route, `app/services/[slug]/page.tsx`, driven by `generateStaticParams()`
and the data array in `lib/data/services.ts`. Adding a 7th service means adding one
object to that array — no new route file, no duplicated markup.

## Routing Plan

Next.js App Router, fully statically generated (`○` and `●` in `next build` output — no
server-rendered routes, no database). All content is authored data, not fetched at
request time, so every page can be served from a CDN edge cache on Vercel.

## Component Architecture

```
src/
  app/                     routes only — pages compose components, no business logic
  components/
    layout/                Header, Footer, MobileNav, Logo — used on every page
    shared/                cross-page building blocks: TeardropImage, SectionHeading,
                            SectionDivider, CtaBanner, PageBanner, WhatsAppButton,
                            PaletteSwitcher
    home/                  Home-page-only sections (Hero, WhyChooseUs, ServicesGrid,
                            AboutPreview)
    contact/                ContactForm
    ui/                    shadcn/ui primitives (button, form, input, select, sheet,
                            popover, textarea, label, sonner)
  context/PaletteContext.tsx  theme state (see Theme System below)
  lib/
    site-config.ts         company info, nav, "why choose us" copy — single source of
                            truth, imported by Header/Footer/Home/Contact
    images.ts               curated stock photo URLs + alt text (TODO: swap for real
                            photography)
    palettes.ts             the 10 theme definitions
    data/services.ts        the 6 services (copy, icon, image, slug)
    schemas/contact.ts      zod schema shared by the client form and the server action
  emails/ContactNotification.tsx   React Email template rendered by the Resend call
```

**Why this split:** `lib/` holds data and has zero React/DOM dependencies, so it can be
imported from both Server and Client Components, and from the server action, without
pulling client code into the server bundle or vice versa.

## Data Flow

- **Static content** (company info, service copy, images) lives in `lib/` as plain
  TypeScript objects — no CMS, no database, matching the site's actual content model
  (a handful of pages that change rarely).
- **Contact form**: `ContactForm.tsx` (Client Component, react-hook-form + zod) →
  `app/contact/actions.ts` (Server Action, re-validates with the same zod schema) →
  Resend, using the `ContactNotification` React Email template. If `RESEND_API_KEY`
  isn't set, the action returns a friendly error instead of throwing, and the form
  surfaces it via a toast — verified in this session with the key unset.
- **Theme**: `PaletteContext` holds the active palette in React state, mirrors it to
  `localStorage`, and writes each color as a CSS custom property on
  `document.documentElement`. An inline script in `app/layout.tsx`
  (`lib/theme-script.ts`) re-applies the stored palette before hydration so there's no
  flash of the default theme on reload.

## Theme System

10 palettes (5 light, 5 dark) in `lib/palettes.ts`, all built around the same OKLCH
color roles: `primary` (CTA/brand — safety orange in most palettes), `secondary`
(header/footer — charcoal/navy), `accent` (badges/highlights — amber), plus the
standard `background/foreground/card/muted/border/ring` set. Because every palette
defines the same roles, every component styled with `bg-primary`, `text-foreground`,
etc. automatically works under all 10 themes with no per-theme component code.

The `PaletteSwitcher` (fixed bottom-left, per spec) reads the palette list from context
and renders swatch buttons; clicking one calls `setPaletteId`, which updates state,
re-writes the CSS variables, and persists to `localStorage` — verified working with
instant, no-reload updates and correct persistence across a hard reload.

Note: Next.js's dev-mode indicator badge defaults to the same bottom-left corner and
was disabled in `next.config.ts` (`devIndicators: false`) specifically because it
collided with the required Color Palette Selector position.
