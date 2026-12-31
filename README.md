# PROJECT ICARUS

**MY WINGS DON'T BURN ANYMORE.**

**PROJECT ICARUS** is an independent digital studio and experimental lab operated under the founder alias **Icarus**, exploring technology, intelligent systems, interactive experiences, and digital ventures.

- **Official Website:** https://alderjallorina.github.io/project-icarus/
- **Official Studio Contact:** [projecticarus.studio@gmail.com](mailto:projecticarus.studio@gmail.com)

---

## Studio Purpose

PROJECT ICARUS serves as the central platform for independently developed software applications, game projects, AI-assisted automation workflows, interactive browser experiments, and digital concepts—organized transparently by lifecycle stage rather than presented as a personal résumé.

---

## Current Features (v1.0.0)

- **Brand & Theme System:** Official **Icarus Monogram**, Night (Lunar Silver) and Day (Solar Gold) themes with local persistence, dynamic theme-synced SVG favicon, and the **Animated Icarus Feather** pointer with native cursor restoration and `prefers-reduced-motion` support.
- **The Three Worlds & The Spark:**
  - **The Fall (`/fall`):** Discontinued projects and practical engineering takeaways.
  - **The Forge (`/forge`):** Projects in development and paused work across software, games, music and business.
  - **The Ascension (`/ascension`):** Reserved for completed, publicly released products.
  - **The Spark (`/spark`):** Early ideas and concepts under evaluation.
- **Studio Overview Dashboard:** Dynamic homepage portfolio snapshot calculated directly from the typed project registry (`15` documented entries across active builds, concepts, and retired projects).
- **Project Detail Views & Archive (`/projects`, `/projects/:slug`):** Dedicated detail pages for every documented project and concept alongside a searchable secondary archive.
- **Global Search:** Accessible keyboard-navigable modal indexing public projects, concepts, Lab entries, and studio pages.
- **Studio Journal & Lab Foundations (`/journal`, `/lab`):** Static Markdown publication engine and modular interactive experiment registry prepared for upcoming releases.
- **About, Contact & Custom 404 (`/about`, `/contact`):** Studio overview, official `mailto:` and copy-email correspondence, and static prerendered SPA routing with custom 404 fallback.

---

## Technology Stack

- **Frontend:** React 19, TypeScript 6, React Router v7
- **Build & Styling:** Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React
- **Hosting & CI/CD:** GitHub Pages via GitHub Actions (static route prerendering with zero backend or paid external services)

---

## Local Development

```bash
# Install dependencies deterministically
npm ci

# Start local development server
npm run dev

# Run ESLint checks
npm run lint
```

---

## Production Build

```bash
# Build for GitHub Pages subpath (/project-icarus/) + prerender static routes
npm run build:pages

# Or build with a custom base path (defaults to "/")
BASE_PATH=/project-icarus/ npm run build

# Preview production build locally
npx vite preview --base /project-icarus/
```

---

## Deployment Overview

Deployment is automated through [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml):

1. Pushes to `main` (or manual `workflow_dispatch`) run `npm ci`, `npm run lint`, and `npm run build` with `BASE_PATH=/project-icarus/`.
2. `scripts/prerender-routes.mjs` generates static route-specific `index.html` entrypoints and `404.html` inside `dist/` so direct deep links, browser refreshes, and canonical metadata work natively on GitHub Pages.
3. The resulting `dist/` artifact is published to GitHub Pages via `actions/deploy-pages@v4`.

---

## Contact

For studio inquiries and collaborations: **[projecticarus.studio@gmail.com](mailto:projecticarus.studio@gmail.com)**

All rights reserved — PROJECT ICARUS. No open-source license is granted without explicit written permission.
