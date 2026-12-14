# G Creation Website — Redesign & Architecture Notes

**Last Updated:** 2026-12-13  
**Project Root:** `C:\Projects\g-creation-site\g-creation-site`  
**Stack:** Next.js 14.2.35 (App Router), React 18, TypeScript, Tailwind CSS 3.4

This document records the full redesign of the **G Creation — Digital Marketing Agency** website so other agents, developers, and connected apps understand the current layout, visual assets, kinetic UI architecture, design tokens, and content contracts.

---

## 1. Executive Summary of Changes

The original single-page site was a static brochure layout with no navigation chrome, repetitive card/box grids, repeated `01..05` numbering, and zero interactive conversion paths. The redesigned site elevates G Creation into a modern editorial studio experience anchored on G Creation's **Key** brand motif ("Unlocking Brand Growth"), custom-generated studio visuals, animated SVG scenes, and varied section rhythms—while preserving 100% of the authentic facts from the *G Creation Agency Profile (2026)* brochure.

### Key Improvements (Before → After)

| Area | Previous State | Redesigned Implementation |
| --- | --- | --- |
| **Header & Navigation** | Static logo + tagline; no links or CTA | Sticky responsive `SiteHeader` (`components/layout/SiteHeader.tsx`) with scroll-reactive frosted glass, `ResizeObserver`-measured inline/popover nav, scrollspy highlighting, and `"Start a Project"` CTA |
| **Hero Section** | Flat `#0D2A4C` block with static copy | 12-column editorial dark midnight hero (`components/sections/Hero.tsx`) with bespoke 3D glass key visual (`public/images/hero-agency.jpg`), animated SVG orbital ring, floating badge, fluid `clamp()` typography, dual CTAs, and founder contact line—zero duplicated service/step lists |
| **Growth Framework** | Static lines / uniform boxes | Interactive kinetic **Key-Loop Track** (`components/sections/GrowthFramework.tsx`) with animated SVG dash path, 5 stage nodes (`Discover` → `Optimize`, defaulting to `Launch`), and animated stage-specific SVG illustrations (`FrameworkStageArtwork`) |
| **Core Services** | Generic card grid | Interactive **Split Showcase** (`components/sections/CoreServices.tsx`) pairing a vertical/scrollable service selector rail with an animated dark visual stage (`ServiceArtwork` SVGs over `public/images/studio-creative.jpg`), scope chips, and `"Inquire about ..."` modal triggers |
| **Why G Creation** | Plain text blocks / uniform cards | Editorial split (`components/sections/WhyUs.tsx`): sticky left studio photography (`public/images/studio-creative.jpg` with subtle `scroll-parallax`) + founder accountability panel paired with a hairline typographic manifesto and custom SVG glyphs |
| **Outcomes Strip** | Static horizontal bar | Dark midnight band (`components/sections/OutcomesStrip.tsx`) featuring a continuous typographic marquee with WCAG-compliant **Pause/Resume motion** control and a 4-column hairline divider strip |
| **Clients** | Minimal 4-cell box grid | Hairline architectural showcase (`components/sections/Clients.tsx`) with custom vector sector emblems for `Story Carpet`, `Green Carpet`, `SBLT`, and `Oyg Holidays` |
| **Engagement Models** | Two plain white left-bordered boxes | High-contrast comparison panels (`components/sections/EngagementModels.tsx`) contrasting the dark featured `Long-term partnership` retainer against the light `Short-term project` sprint, each pre-selecting the model in the consultation modal |
| **Conversion & Contact** | Static mail/phone links only | Native HTML `<dialog>` consultation modal (`components/layout/ConsultationProvider.tsx`) with accessible brief form (`Email`, `WhatsApp`, `Copy brief`) + wave-backed `FinalCTA` (`public/images/cta-waves.jpg`) and multi-column `Footer` |
| **Motion & Accessibility** | Global `animation-duration: 0.01ms` reset; zero reveals | Progressive-enhancement CSS Scroll-Driven Animations (`scroll-reveal`, `scroll-parallax`) + `IntersectionObserver` fallback (`components/ui/Reveal.tsx`), proper `prefers-reduced-motion` handling, skip-to-content link, and semantic landmarks |

---

## 2. Visual & Media Assets (`public/images/`)

- `public/images/hero-agency.jpg` — Sculptural 3D architectural glass key with cobalt light refraction on midnight navy (Hero showcase).
- `public/images/studio-creative.jpg` — Moody dark-studio creative & video production desk with cinema lens and cobalt rim light (Why Us sticky studio card & Services stage backdrop).
- `public/images/cta-waves.jpg` — Translucent layered cobalt glass light waves on midnight navy (Final CTA atmospheric backdrop).
- `public/assets/extracted/g-creation-logo.svg` & `g-creation-logo.png` — Extracted G Creation key brand mark.

---

## 3. File Inventory & Component Architecture

### App Shell & Global Configuration
- `app/layout.tsx` — Loads **Fraunces** (`--font-fraunces`), **Manrope** (`--font-manrope`), and **JetBrains Mono** (`--font-jetbrains-mono`) via `next/font/google`.
- `app/globals.css` — Defines CSS custom properties, architectural grid helpers (`.bg-architectural-grid`, `.bg-light-grid`), sticky responsive `.site-header` & native `[popover]` styles, native `dialog.consultation-dialog` entry/exit transitions (`@starting-style` + `transition-behavior: allow-discrete`), scrollspy (`scroll-target-group: auto` + `:target-current`), kinetic SVG/marquee keyframes (`float-slow`, `orbit-spin`, `dash-flow`, `panel-enter`, `marquee-scroll`), and scroll-driven reveal/parallax keyframes.
- `app/page.tsx` — Wraps the page in `ConsultationProvider`, adds a keyboard `"Skip to main content"` link, renders `SiteHeader`, `<main id="main-content">` with all 8 content sections, and `Footer`.
- `tailwind.config.ts` — Extended palette (`ink.950`, `brand.400`, `brand.500`, `surface.subtle`), `fontFamily.mono`, and custom `boxShadow` tokens (`card`, `card-hover`, `glow`).

### Layout & Interactive Providers (`components/layout/`)
- `components/layout/ConsultationProvider.tsx` — Provides `useConsultation()` hook (`openConsultation({ service?, engagement? })`) and renders the native `<dialog>` consultation modal (`closedby="any"` + pointer backdrop dismiss fallback). Generates pre-filled `mailto:` links, `https://wa.me/919952960393` links, or clipboard brief summaries.
- `components/layout/SiteHeader.tsx` — Sticky navigation bar (`#framework`, `#services`, `#why-us`, `#clients`, `#engagement`). Dynamically switches between wide inline navigation (`is-wide`) and a native `popover="auto"` mobile drawer via `ResizeObserver` (with a lightweight state fallback if `HTMLElement.prototype.popover` is unavailable). Syncs `aria-current="true"` via native `scroll-target-group` or `IntersectionObserver`.

### Page Sections (`components/sections/`)
1. `Hero.tsx` (`#top`) — Agency profile pill, headline, capability pills, primary/secondary CTAs, founder contact line, and framed 3D Key visual with orbital SVG ring and floating badge.
2. `GrowthFramework.tsx` (`#framework`) — Kinetic 5-stage key-loop track (`Discover`, `Strategize`, `Create`, `Launch`, `Optimize`) with tablist semantics and `FrameworkStageArtwork` visual spotlight.
3. `CoreServices.tsx` (`#services`) — Interactive split showcase for `Search Engine Optimization`, `Social Media Marketing`, `Personal Branding`, `Google Business Optimization`, and `Video Production`.
4. `WhyUs.tsx` (`#why-us`) — Sticky studio photo & founder accountability panel + 6 hairline manifesto rows with vector glyphs.
5. `OutcomesStrip.tsx` — Outcomes marquee with Pause/Resume toggle + 4-column typographic proof strip.
6. `Clients.tsx` (`#clients`) — Hairline showcase rows with custom sector emblems for `Story Carpet`, `Green Carpet`, `SBLT`, and `Oyg Holidays`.
7. `EngagementModels.tsx` (`#engagement`) — Comparison panels for `Long-term partnership` and `Short-term project`.
8. `FinalCTA.tsx` (`#contact`) — Wave-backed studio CTA panel with Growth Brief button, WhatsApp link, and direct phone/email tiles.
9. `Footer.tsx` — Multi-column footer with logo, section links, founder contact info, and confidentiality line.

### Shared UI Primitives (`components/ui/`)
- `Eyebrow.tsx` — Uppercase section eyebrow with brand rule (`brand` or `light` tone).
- `Pill.tsx` — Status/capability pill (`dark` or `light` tone).
- `IconTile.tsx` — Service icon badge (`search`, `share`, `person`, `pin`, `video`) with `dark`, `brand`, or `light` variants.
- `ServiceArtwork.tsx` — Custom animated SVG scenes (`ServiceArtwork` for all 5 services; `FrameworkStageArtwork` for all 5 framework stages).
- `Reveal.tsx` — Scroll reveal wrapper using native `animation-timeline: view()` when supported, `IntersectionObserver` fallback otherwise, and static visibility under `prefers-reduced-motion: reduce`.

---

## 4. Design Tokens Reference

| Token | Value | Usage |
| --- | --- | --- |
| `ink` | `#0D2A4C` | Primary dark navy headings and cards |
| `ink-900` | `#081D37` | Deep card/header surfaces |
| `ink-950` | `#051224` | Hero and outcomes midnight backdrop |
| `brand` | `#0B4DA3` | Primary G Creation logo cobalt blue |
| `brand-500` | `#1F6FEB` | Interactive CTAs and focus rings |
| `brand-400` | `#4F95FF` | Dark-surface highlights and accents |
| `surface` | `#FFFFFF` | Base light page & card background |
| `surface-subtle` | `#F7FAFE` | Alternating architectural section bands |
| `surface-tint` | `#E8F1FC` | Ice-blue icon tiles, badges, and hover states |
| `slate` | `#425266` | Body copy |
| `slate-light` | `#64748B` | Captions and secondary metadata |

**Typography:**
- Display (`font-display`): **Fraunces** (400, 500, 600; normal & italic)
- Body/UI (`font-sans`): **Manrope** (400, 500, 600, 700)
- Telemetry/Indices (`font-mono`): **JetBrains Mono** (400, 500, 600)

---

## 5. Content & Agent Integration Contract (`data/content.ts`)

All copy, links, and structured items live in `data/content.ts`. Other agents or automation apps updating site copy should edit `data/content.ts` rather than hardcoding text inside JSX components:

- `brand` — Brand name, tagline, profile line, year
- `navigation` — Anchor links rendered in `SiteHeader` and `Footer` (must match section `id`s)
- `hero` — Headline lines, subcopy, pills, CTA labels
- `framework` — 5 steps (`key`, `title`, `description`, `focusArea`, `deliverables[]`)
- `services` — 5 services (`id`, `title`, `shortLabel`, `description`, `icon`, `tags[]`, `outcome`)
- `differentiators` — 6 differentiator items (`key`, `title`, `description`)
- `outcomes` — 4 business outcomes (`title`, `detail`, `key`)
- `clients` — Client roster (`name`, `category`, `sector`)
- `engagementModels` — Partnership models (`id`, `badge`, `title`, `description`, `highlights[]`, `featured`)
- `contact` — Founder name (`Gopi`), role, phone (`+91 9952960393`), `whatsappHref`, email (`gopi10896@gmail.com`)
- `footer` — Footer legal/profile lines

> **Important Note on Backend/Forms:** The consultation modal currently submits via `mailto:`, `https://wa.me/919952960393`, or clipboard copy. If a backend API route (e.g., `/api/contact`) or CRM webhook is added later, wire it inside `handleSubmit` in `components/layout/ConsultationProvider.tsx`.

---

## 6. Verification Commands

Run using `npm.cmd` on Windows PowerShell if `npm.ps1` execution policy is restricted:

```powershell
npx.cmd tsc --noEmit
npm.cmd run build
npm.cmd run dev
```
