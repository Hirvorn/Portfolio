# Gionata Barale — portfolio

Static portfolio built with [Astro](https://astro.build) + TypeScript. Zero client-side framework, ~3 KB of JS, Lighthouse 99–100.

## Commands

| Command           | What it does                                             |
| ----------------- | -------------------------------------------------------- |
| `npm run dev`     | Dev server at `http://localhost:4321/Portfolio/`         |
| `npm run build`   | Type-check (`astro check`) and build to `dist/`          |
| `npm run preview` | Serve the production build                               |
| `npm run deploy`  | Build and publish `dist/` to the `gh-pages` branch       |

## Where to edit content

- `src/data/profile.ts` — name, pitch, availability, links, figures, brands, hobbies
- `src/data/expertise.ts` — the three skill pillars (Android · KMP/CMP · AI)
- `src/data/ai-method.ts` — the AI pipeline steps and principles
- `src/data/experience.ts`, `src/data/stack.ts` — timeline and toolbox
- `src/content/work/*.md` — case studies (each becomes `/work/<slug>/` with its own OG image)
- `public/cv.pdf` — downloadable CV

Anything that starts with `TODO` renders with a dashed orange outline so it can't ship unnoticed:
`grep -rn TODO src/data src/content src/pages`.

## SEO

Per-page title/description/canonical, OpenGraph + Twitter cards with build-time OG images (`src/pages/og/`),
JSON-LD (`Person`, `WebSite`, `ProfilePage`, `Article`, `BreadcrumbList`), sitemap, `robots.txt`, `llms.txt`.
Set the Google Search Console token in `src/components/Seo.astro`.

**Custom domain:** change `SITE_URL`/`BASE_PATH` in `astro.config.mjs`, add `public/CNAME`.
