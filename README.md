# Luqman Hadi Sudiana — Portfolio

Personal portfolio for Luqman Hadi Sudiana, positioned as a Product & Project
Management professional connecting business, technology, and execution.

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
| `src/content/` | **All public content** — profile, expertise, experience, work/case studies, credentials, notes, AI & tools |
| `src/sections/` | Home page sections (Hero, About, Expertise, …) |
| `src/components/` | Reusable UI: avatar, theme, header/footer, search palette |
| `src/app/work/[slug]/` | Case study pages generated from `src/content/work.ts` |
| `public/images/hadi-avatar.png` | Personal avatar (replaceable) |
| `public/cv/` | Downloadable CV PDF |
| `scripts/generate-cv-placeholder.cjs` | Regenerates the placeholder CV (`npm run cv:placeholder`) |

## ⚠️ Before going live — replace placeholder content

The referenced skill file `.opencode/skills/luqman-portfolio-builder/SKILL.md`
was **not present** when this site was built, so the following are
deliberately generic placeholders and must be updated with real data:

1. `src/content/site.ts` — email, LinkedIn URL, site URL (`TODO` comments).
2. `src/content/experience.ts` — real roles, companies, dates.
3. `src/content/work.ts` — real products/projects and case studies (current
   entries are anonymized, metric-free stubs).
4. `src/content/credentials.ts` — certificates and education arrays.
5. `public/cv/Luqman-Hadi-Sudiana-CV.pdf` — the real CV.
6. Search index (`src/components/search-index.ts`) updates automatically from
   the content files above.

## Features

- Dark-first design with a light theme and no-flash boot script
  (`src/components/theme-provider.tsx`).
- ⌘K / Ctrl+K command palette searching sections, expertise, experience,
  products, projects, notes, and actions (arrow keys + Enter, Esc to close).
- Interactive avatar (`src/components/avatar.tsx`) with `idle | blink | wave |
  happy` states, click-to-cycle, reduced-motion safe; independent from layout.
- Products vs Projects clearly distinguished across the work grid, case study
  pages, and search results.
- SEO: metadata, Open Graph, JSON-LD Person, `sitemap.ts`, `robots.txt`,
  SVG icon; fully static output.
