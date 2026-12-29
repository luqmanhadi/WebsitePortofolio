# Luqman Hadi Sudiana — Portfolio

Personal portfolio for Luqman Hadi Sudiana, positioned as a Product & Project
Management professional connecting business, technology, and execution.

Content is sourced from `Luqman_Hadi_Sudiana_CV_2026.pdf` (repo root).

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion (subtle motion, reduced-motion aware)
- Lucide icons

## Getting started

```bash
npm install
npm run dev
```

Production build: `npm run build && npm start` · Lint: `npm run lint`

## Where things live

| Path | Purpose |
| --- | --- |
| `src/content/site.ts` | Identity, contact points, nav |
| `src/content/experience.ts` | Professional roles + additional (freelance / project-based) engagements |
| `src/content/work.ts` | Products & projects with case-study content |
| `src/content/expertise.ts` | Expertise areas & capabilities |
| `src/content/credentials.ts` | Certificates, education, leadership |
| `src/content/notes.ts` | Professional notes |
| `src/content/ai.ts` | AI & technology section content |
| `src/sections/` | Home page sections |
| `src/components/` | Reusable UI: avatar, theme, header/footer, search palette |
| `src/app/work/[slug]/` | Case study pages generated from `src/content/work.ts` |
| `public/images/hadi-avatar.png` | Personal avatar (replaceable) |
| `public/cv/Luqman_Hadi_Sudiana_CV_2026_final_v2.pdf` | Downloadable CV |
| `public/cv/pages/` | CV preview images (rendered from the PDF) |
| `scripts/export-cv-pages.sh` | Re-renders CV preview images — run after replacing the CV (requires `brew install poppler`) |

The ⌘K search index (`src/components/search-index.ts`) is derived automatically
from the content files above.

## Notes

- Experience is split into **Professional Experience** (employment) and
  **Additional Experience** (freelance / project-based engagements). Lincah.id
  and Melangkah are presented as two products under one freelance company
  engagement.
- Case studies describe scope and responsibilities only — no invented metrics
  or outcomes (metrics shown are quoted from the CV, e.g. 10+ people
  coordination, 40% documentation acceleration). Confidential items (e.g.
  Data Mediation) are intentionally high-level.
- The Resume section previews the CV as page images (works on mobile, where
  inline PDF rendering is unreliable); the PDF itself opens full screen or
  downloads.
- TODO before going live: set the real site URL in `src/content/site.ts`
  (`url`) so metadata/sitemap generate correct absolute URLs.
