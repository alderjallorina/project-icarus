import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Generates static route-specific HTML entrypoints and a 404.html fallback
 * inside dist/ so direct URL navigation, refreshes, and crawler OG tags work
 * natively on GitHub Pages without requiring HashRouter or server rewrites.
 */
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const journalDir = path.resolve(__dirname, '../src/content/journal');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');

/**
 * Discover published (non-draft) Journal articles so unpublished drafts are
 * never prerendered into public production HTML entrypoints.
 */
function getPublishedJournalRoutes() {
  const includeDrafts = process.env.VITE_INCLUDE_DRAFTS === 'true';
  if (!fs.existsSync(journalDir)) return [];

  const files = fs
    .readdirSync(journalDir)
    .filter((file) => file.endsWith('.md'))
    .sort();

  const publishedRoutes = [];
  for (const file of files) {
    const raw = fs.readFileSync(path.join(journalDir, file), 'utf8');
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!match) continue;

    const meta = {};
    for (const line of match[1].split(/\r?\n/)) {
      const idx = line.indexOf(':');
      if (idx === -1) continue;
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim();
      meta[key] = val;
    }

    const isDraft = meta.draft !== 'false';
    if (isDraft && !includeDrafts) continue;

    if (meta.slug && meta.title) {
      publishedRoutes.push({
        route: `journal/${meta.slug}`,
        title: `${meta.title} — Journal — PROJECT ICARUS`,
        description:
          meta.summary ||
          'Editorial article and development documentation from PROJECT ICARUS.',
      });
    }
  }

  return publishedRoutes;
}

const routes = [
  {
    route: 'fall',
    title: 'The Fall — PROJECT ICARUS',
    description:
      'Discontinued projects, retired concepts, and practical takeaways documented at PROJECT ICARUS.',
  },
  {
    route: 'forge',
    title: 'The Forge — PROJECT ICARUS',
    description:
      'Active development, technical prototyping, and engineering work in progress at PROJECT ICARUS.',
  },
  {
    route: 'ascension',
    title: 'The Ascension — PROJECT ICARUS',
    description:
      'Completed and publicly released products from PROJECT ICARUS.',
  },
  {
    route: 'spark',
    title: 'The Spark — PROJECT ICARUS',
    description:
      'Ideas, concepts, and potential ventures under consideration at PROJECT ICARUS.',
  },
  {
    route: 'lab',
    title: 'The Lab — PROJECT ICARUS',
    description:
      'Interactive experiments, algorithmic visualizations, and browser prototypes built inside the PROJECT ICARUS Lab.',
  },
  {
    route: 'journal',
    title: 'Journal — PROJECT ICARUS',
    description:
      'Editorial articles, development notes, technical explorations, and project retrospectives from PROJECT ICARUS.',
  },
  ...getPublishedJournalRoutes(),
  // Legacy /devlog compatibility entrypoint (SPA redirects immediately to /journal)
  {
    route: 'devlog',
    canonicalRoute: 'journal',
    title: 'Journal — PROJECT ICARUS',
    description:
      'Editorial articles and development updates from PROJECT ICARUS.',
  },
  {
    route: 'about',
    title: 'About — PROJECT ICARUS',
    description:
      'What PROJECT ICARUS is, the five areas it explores, and how projects are approached.',
  },
  {
    route: 'contact',
    title: 'Contact — PROJECT ICARUS',
    description:
      'General inquiries, collaboration opportunities, and professional correspondence with PROJECT ICARUS.',
  },
  {
    route: 'projects',
    title: 'Project Archive — PROJECT ICARUS',
    description:
      'Searchable index of active projects, concepts, and discontinued experiments at PROJECT ICARUS.',
  },
  // The Forge
  {
    route: 'projects/run-it-back',
    title: 'Run It Back!!! — PROJECT ICARUS',
    description:
      'A Roblox endless runner combining escalating difficulty, seasonal environments, progression, and housing.',
  },
  {
    route: 'projects/ai-command-center',
    title: 'AI Command Center — PROJECT ICARUS',
    description:
      'An experimental orchestration system coordinating AI-assisted development workflows.',
  },
  {
    route: 'projects/athena',
    title: 'Project Athena — PROJECT ICARUS',
    description:
      'A personal workspace for keeping project decisions, research and handoffs together.',
  },
  {
    route: 'projects/argovant',
    title: 'ArgoVAnt — PROJECT ICARUS',
    description:
      'ArgoVAnt grew out of Unfazed VA Agency and focuses on matching clients with virtual assistants.',
  },
  {
    route: 'projects/project-eros',
    title: 'Project Eros — PROJECT ICARUS',
    description:
      'An original songwriting project blending Tagalog melodic rap with atmospheric R&B.',
  },
  // The Fall
  {
    route: 'projects/santas-gift-run',
    title: "Santa's Gift Run — PROJECT ICARUS",
    description:
      'Discontinued Christmas-themed Roblox runner concept whose lessons informed Run It Back!!!.',
  },
  {
    route: 'projects/poets-dump',
    title: 'Poets Dump — PROJECT ICARUS',
    description:
      'Discontinued anonymous poetry-sharing website concept built around yellow sticky-note posts.',
  },
  {
    route: 'projects/lightnovel-commandment',
    title: 'LightNovel Commandment — PROJECT ICARUS',
    description:
      'Discontinued blog project centered on light novels and written commentary.',
  },
  {
    route: 'projects/unfazed-va-agency',
    title: 'Unfazed VA Agency — PROJECT ICARUS',
    description:
      'The earlier virtual assistance and digital services venture that evolved into ArgoVAnt.',
  },
  // The Spark
  {
    route: 'projects/unfazed-clothing',
    title: 'Unfazed Clothing — PROJECT ICARUS',
    description:
      'Minimalist clothing brand concept centered on composure, discipline, and understated design.',
  },
  {
    route: 'projects/cdlc',
    title: 'CDLC (Crème de la crème) — PROJECT ICARUS',
    description:
      'Curated thrift fashion brand concept with a black, charcoal, and ivory visual identity.',
  },
  {
    route: 'projects/ai-virtual-assistant',
    title: 'AI Virtual Assistant — PROJECT ICARUS',
    description:
      'Proposed AI-powered virtual assistant concept for everyday workflows and productivity.',
  },
  {
    route: 'projects/midnight-highway',
    title: 'Midnight Highway — PROJECT ICARUS',
    description:
      'Proposed cinematic nighttime driving experience concept for Roblox.',
  },
  {
    route: 'projects/digital-media-ventures',
    title: 'Digital Media Ventures — PROJECT ICARUS',
    description:
      'Exploration of digital content creation and sustainable online media production workflows.',
  },
  {
    route: 'projects/ai-study-buddy',
    title: 'AI Study Buddy — PROJECT ICARUS',
    description:
      'Proposed AI-powered study assistant concept transforming recorded lectures into structured study materials.',
  },
];

const PUBLIC_BASE_URL = 'https://alderjallorina.github.io/project-icarus';

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function buildCanonicalUrl(route, canonicalOverride) {
  const slug = (canonicalOverride ?? route ?? '').replace(/^\/+|\/+$/g, '');
  return slug ? `${PUBLIC_BASE_URL}/${slug}/` : `${PUBLIC_BASE_URL}/`;
}

function applyMeta(html, { route, canonicalRoute, title, description }) {
  const safeTitle = escapeAttr(title);
  const safeDesc = escapeAttr(description);
  const safeCanonical = escapeAttr(buildCanonicalUrl(route, canonicalRoute));
  return html
    .replace(/<title>.*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${safeCanonical}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${safeCanonical}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`,
    );
}

for (const entry of routes) {
  const targetDir = path.join(distDir, entry.route);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(
    path.join(targetDir, 'index.html'),
    applyMeta(template, entry),
    'utf8',
  );
}

fs.writeFileSync(
  path.join(distDir, '404.html'),
  applyMeta(template, {
    title: 'Even Icarus Loses His Way — PROJECT ICARUS',
    description:
      'Independent digital studio and experimental lab exploring technology, intelligent systems, interactive experiences, and digital ventures.',
  }),
  'utf8',
);

console.log(`Prerendered ${routes.length} static routes + 404.html in dist/.`);
