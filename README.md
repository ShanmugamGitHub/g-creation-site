# G Creation — Website

Next.js (App Router) + TypeScript + Tailwind CSS site built from the
*G Creation Digital Marketing Agency Profile (2026)* brochure.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Build for production:

```bash
npm run build
npm run start
```

## Structure

- `app/` — root layout, global styles, the single home page
- `components/layout/` — `SiteHeader` (responsive popover nav + scrollspy) and `ConsultationProvider` (native `<dialog>` brief form)
- `components/sections/` — one component per page section (Hero, Growth Framework, Core Services, Why Us, Outcomes, Clients, Engagement Models, Final CTA, Footer)
- `components/ui/` — small shared primitives (`Eyebrow`, `Pill`, `IconTile`, `Reveal`)
- `data/content.ts` — every piece of copy, typed, sourced directly from the brochure. Edit this file to change text without touching layout.
- `public/assets/extracted/` — logo assets pulled from the source PDF
- `WEBSITE_UPDATES.md` — detailed changelog, design tokens, interactive flows, and agent/app integration guide

## Brand assets

- `g-creation-logo.svg` — vectorized from the brochure's embedded page
  image via `pdfimages` + `potrace`, recolored to the sampled brand
  blue (`#0B4DA3`).
- `g-creation-logo.png` — transparent-background raster of the same
  mark, for contexts that don't support SVG.

## Design tokens

Defined in `tailwind.config.ts`:

| Token | Hex | Use |
|---|---|---|
| `ink` | `#0D2A4C` | Dark bands, headings |
| `brand` | `#0B4DA3` | Single accent — links, active states, rules |
| `surface.tint` | `#E8F1FC` | Light section backgrounds |
| `slate` | `#465568` | Body copy |

Fonts: **Fraunces** (display/headlines) + **Manrope** (UI/body), loaded
via `next/font/google` in `app/layout.tsx` — no external font requests
at runtime.

## Content changes

Everything a non-developer would want to edit (service descriptions,
contact details, client list, etc.) lives in `data/content.ts` as plain
typed objects — no copy is hardcoded inside components.
