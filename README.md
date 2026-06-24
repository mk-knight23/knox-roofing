# Knox Roofing — Premium Demo Site

A premium, AI-media-rich demo rebuild of [Knox Roofing](https://www.knoxroofingpros.com/)'s website, a founder-led Dallas&ndash;Fort Worth roofing contractor built around a 4,000 sq ft in-house sheet metal shop.

**Live demo:** https://knox-roofing.vercel.app (goes live after deploy)

## What this is

A multi-page, conversion-focused concept rebuild of Knox Roofing's site, re-skinned to the company's real brand and rebuilt with their real content: real services with a metal-roofing emphasis, real founder and team, real Google reviews linked to their live profile, real certifications, and real service areas. It is a design-review demo, **not** the company's live site. Project photos and the logo are real; team and crew portraits are AI-generated and labeled as such.

Direction: **folded-metal craft**. Graphite and copper, the Archivo + Spline Sans pairing, and a copper-on-graphite hero treatment that emphasizes Knox's standing-seam metal and in-house fabrication.

## Features

| Feature | Detail |
|---|---|
| Multi-page | Home, About, Services, Commercial, Team, Projects, Reviews, Areas, Contact |
| Live-look Google Reviews | Real 5.0 / 200+ reviews in a carousel, each linked to Knox's live Google profile |
| Certifications marquee | Knox's real badges: GAF Master Elite, CertainTeed ShingleMaster, Malarkey, DaVinci, McElroy Metal, TRIA, Mule-Hide, NRCA, BBB A+ |
| AI inspection assistant | Guided triage modal, books a free inspection, flags urgent storm leads |
| Instant estimate | Size and material picker returns a ballpark range |
| 3D roof + damage map | Tap hotspots, preview copper/graphite/slate finishes |
| Before/after slider | Drag-to-compare worn asphalt to a finished Knox roof |
| Real + AI media | 38 images and 10 videos, including real Knox photos and shop footage |
| Responsive | Mobile, tablet, desktop; iOS and Android; sticky mobile bar with safe-area |
| SEO + AEO | Per-page title/description, canonical, Open Graph, Twitter cards, JSON-LD (RoofingContractor with real 5.0/224 aggregateRating, FAQPage, BreadcrumbList), robots.txt, sitemap.xml |

## Tech

Static HTML, CSS, and JavaScript. Google Fonts (Archivo, Spline Sans). No build step, no framework. Deploys on Vercel as a zero-config static site.

## Project structure

```
.
├── index.html          # Home
├── about.html          # Founder story, values, owner profile
├── services.html       # Metal, replacement, repair, inspection, storm, tile/slate
├── commercial.html     # TPO, metal, industrial, HOA/multifamily
├── team.html           # Dakota Carson + named crew
├── projects.html       # Before/after, gallery, video showcase
├── reviews.html        # Live-look Google reviews widget + named-crew grid
├── areas.html          # 16 DFW communities + map
├── contact.html        # Contact form, hours, marquee
├── assets/
│   ├── site.css        # Brand skin: graphite + copper, Archivo/Spline Sans
│   └── site.js         # Modals, estimate, reviews carousel, slider, hotspots
├── media/              # Real Knox photos/video + brand-matched AI media
├── favicon.png         # Derived from the Knox logo
├── robots.txt
└── sitemap.xml
```

## Run locally

Open `index.html` by double-click, or serve the folder:

```
npx serve .
```

## Deploy

Vercel static, zero config. The app folder is the repo root, so `index.html` at the root deploys as-is.

## Brand

- Graphite `#24272C` / darker `#15171A`
- Copper accent `#B5703A` / deep copper `#8F5527`
- Warm linen surface `#F2EFEA`
- Display **Archivo**, body **Spline Sans**
- Radius scale: 0 / 8px / 14px / 999px

## Integrity & demo disclaimer

This is a demo concept rebuild for design review, not Knox Roofing's live site. Project photos and the logo are real (downloaded from the company's own site). Team and crew portraits are AI-generated and labeled; replace them with real staff photos before going live. All review text is verbatim from public Google reviews and links to Knox Roofing's live Google profile. Certifications shown are the company's own published claims.
