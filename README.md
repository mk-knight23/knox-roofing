# Knox Roofing — Premium AI Demo Site

> Tight, true lines in hand-folded metal. A premium, AI-media-rich concept rebuild of a Dallas–Fort Worth roofing brand built around an in-house sheet metal shop.

**Live demo:** https://knox-roofing.vercel.app *(goes live after deploy)*

## What this is

A high-end **demo concept rebuild** of Knox Roofing's website — not the company's live site. It reimagines the brand (founder-led, in-house sheet metal craft, owner-on-every-roof) as a fast, multi-page static site with rich AI-generated media, interactive tooling, and full SEO + answer-engine optimization. Real customer reviews link out to the company's actual Google profile; all people/team imagery is AI-generated for this demo and labeled as such.

The visual direction is **folded-metal craft**: a graphite-and-copper palette and an Archivo / Spline Sans type pairing that read as precision and hand-folded craftsmanship rather than generic roofing-contractor red.

## Features

| Feature | Detail |
|---|---|
| Multi-page site | Home, About, Services, Projects, Team, Reviews, Service Areas, Contact |
| Live-look Google Reviews | Real review text in a carousel widget, linked to Knox's real Google profile (5.0 · 200+) |
| Certifications marquee | GAF, CertainTeed, Malarkey, DaVinci, McElroy Metal, TRIA, Mule-Hide, NRCA, BBB A+ |
| AI inspection assistant | Modal chat flow: issue → address → urgency → insurance → photo → contact, with urgent-lead flagging |
| Instant estimate | Roof size × material → ballpark range → book |
| 3D roof + damage map | Tappable hotspots and a graphite/copper finish selector |
| Before / after | Drag slider plus a tagged project gallery |
| Storm & insurance funnel | 60-second damage check and storm-inspection booking |
| In-house metal shop feature | Real shop footage dramatizing the 4,000 sq ft fabrication differentiator |
| Fully responsive | Mobile-first, iOS/Android safe-area aware, 44px+ tap targets, lazy-loaded media |
| SEO + AEO | Per-page titles/descriptions, Open Graph + Twitter cards, canonical URLs, and JSON-LD (RoofingContractor, FAQPage, BreadcrumbList) |

> No YouTube embeds: the `@Knox_Roofing` channel belongs to a different (California) company, so this build uses the brand's own self-hosted video instead.

## Tech

- Static **HTML / CSS / JS** — no build step, no framework, no dependencies.
- **Google Fonts** (Archivo, Spline Sans) loaded via `<link>`.
- Deploys on **Vercel** as a zero-config static site (`index.html` at repo root).

## Project structure

```
.
├── index.html          # Home
├── about.html          # Founder story, mission, values
├── services.html       # Replacement, metal, repair, storm, insurance, sheet metal
├── projects.html       # Before/after + tagged gallery
├── team.html           # Founder + core crew (AI-generated portraits)
├── reviews.html        # 5.0 review wall, linked to Google
├── areas.html          # 16 DFW service-area communities
├── contact.html        # Free-estimate form + FAQ
├── robots.txt
├── sitemap.xml
├── favicon.png
├── apple-touch-icon.png
├── assets/             # site.css, site.js, certs.js
└── media/              # AI-generated + real brand imagery and video
```

## Run locally

```bash
# Option 1: just open it
open index.html

# Option 2: serve it
npx serve .
```

## Deploy

Zero-config static deploy on **Vercel** — `index.html` sits at the repo root, so no framework preset or build command is required. Point Vercel at this repo and ship.

## Brand

- **Palette** — graphite `#24272C` / darker `#15171A`, copper `#B5703A` / deep copper `#8F5527`, warm linen surface `#F2EFEA`, ink `#1B1D21`.
- **Type** — Archivo (display, 700/800) · Spline Sans (body).
- **Radius scale** — `0`, `8px`, `14px`, `999px`.

## Integrity / demo disclaimer

This is a **demo concept**, not Knox Roofing's live website. AI-generated imagery (team portraits, environment shots) is labeled as such and should be replaced with real staff photos before any live use. Customer reviews are real and link to the company's public Google profile. Certification and manufacturer badges reflect the brand's own published claims.
