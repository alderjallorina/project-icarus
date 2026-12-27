import { LAB_EXPERIMENTS } from '@/data/lab';
import { PROJECTS } from '@/data/projects';
import { SPACE_META } from '@/data/site';
import { getJournalArticles } from '@/utils/journal';

export type SearchGroup =
  | 'Projects & Concepts'
  | 'Journal'
  | 'Lab Experiments'
  | 'Pages';

export interface SearchResultItem {
  id: string;
  group: SearchGroup;
  title: string;
  subtitle: string;
  meta: string;
  to: string;
  keywords: string;
}

const PUBLIC_PAGES: Array<{
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  to: string;
  keywords: string;
}> = [
  {
    id: 'page-home',
    title: 'Home',
    subtitle: 'PROJECT ICARUS overview and environmental gateways',
    meta: 'Page',
    to: '/',
    keywords: 'home studio hero journey',
  },
  {
    id: 'page-fall',
    title: 'The Fall',
    subtitle: 'Discontinued projects and practical lessons',
    meta: 'World · Chapter I',
    to: '/fall',
    keywords: 'fall abyss discontinued lessons retired',
  },
  {
    id: 'page-forge',
    title: 'The Forge',
    subtitle: 'Active engineering and game development',
    meta: 'World · Chapter II',
    to: '/forge',
    keywords: 'forge workshop active development builds',
  },
  {
    id: 'page-ascension',
    title: 'The Ascension',
    subtitle: 'Completed and publicly released products',
    meta: 'World · Chapter III',
    to: '/ascension',
    keywords: 'ascension summit released completed products',
  },
  {
    id: 'page-spark',
    title: 'The Spark',
    subtitle: 'Ideas and concepts under consideration',
    meta: 'Idea Repository',
    to: '/spark',
    keywords: 'spark ideas concepts repository exploration',
  },
  {
    id: 'page-lab',
    title: 'The Lab',
    subtitle: 'Interactive experiments, chess, arcade, and algorithms',
    meta: 'Workspace',
    to: '/lab',
    keywords: 'lab experiments workspace interactive',
  },
  {
    id: 'page-journal',
    title: 'Journal',
    subtitle: 'Editorial articles, development updates, and retrospectives',
    meta: 'Publication',
    to: '/journal',
    keywords: 'journal devlog articles blog writing notes',
  },
  {
    id: 'page-about',
    title: 'About',
    subtitle: 'Studio mission, five focus areas, methodology, and founder',
    meta: 'Studio',
    to: '/about',
    keywords: 'about studio icarus mission areas approach lifecycle',
  },
  {
    id: 'page-contact',
    title: 'Contact',
    subtitle: 'General inquiries, collaborations, and correspondence',
    meta: 'Correspondence',
    to: '/contact',
    keywords: 'contact inquiries email collaboration correspondence',
  },
  {
    id: 'page-archive',
    title: 'Project Archive',
    subtitle: 'Consolidated searchable directory of all 12 studio records',
    meta: 'Utility',
    to: '/projects',
    keywords: 'archive directory all projects filter table',
  },
];

/**
 * Dynamically derives the public search index directly from structured studio
 * registries (excludes dev-only routes and private data).
 */
export function buildSearchIndex(): SearchResultItem[] {
  const projectItems: SearchResultItem[] = PROJECTS.map((p) => ({
    id: `proj-${p.slug}`,
    group: 'Projects & Concepts',
    title: p.fullName ? `${p.title} (${p.fullName})` : p.title,
    subtitle: p.summary,
    meta: `${SPACE_META[p.space].shortTitle} · ${p.category} · ${p.status}`,
    to: `/projects/${p.slug}`,
    keywords: [
      p.title,
      p.fullName ?? '',
      p.category,
      p.status,
      SPACE_META[p.space].shortTitle,
      p.summary,
      ...(p.highlights ?? []),
    ]
      .join(' ')
      .toLowerCase(),
  }));

  const journalItems: SearchResultItem[] = getJournalArticles().map((a) => ({
    id: `journal-${a.slug}`,
    group: 'Journal',
    title: a.title,
    subtitle: a.summary,
    meta: a.draft ? `${a.category} · Editorial Draft` : a.category,
    to: `/journal/${a.slug}`,
    keywords: [
      a.title,
      a.category,
      a.summary,
      ...a.headings.map((h) => h.text),
    ]
      .join(' ')
      .toLowerCase(),
  }));

  const labItems: SearchResultItem[] = LAB_EXPERIMENTS.map((exp) => ({
    id: `lab-${exp.slug}`,
    group: 'Lab Experiments',
    title: exp.title,
    subtitle: exp.summary,
    meta: `${exp.category} · ${exp.status} (${exp.targetPhase})`,
    to: '/lab',
    keywords: [
      exp.title,
      exp.category,
      exp.status,
      exp.summary,
      ...exp.capabilities,
    ]
      .join(' ')
      .toLowerCase(),
  }));

  const pageItems: SearchResultItem[] = PUBLIC_PAGES.map((pg) => ({
    ...pg,
    group: 'Pages',
    keywords: `${pg.title} ${pg.subtitle} ${pg.keywords}`.toLowerCase(),
  }));

  return [...projectItems, ...journalItems, ...labItems, ...pageItems];
}

export function querySearchIndex(
  index: SearchResultItem[],
  rawQuery: string,
): Record<SearchGroup, SearchResultItem[]> {
  const empty: Record<SearchGroup, SearchResultItem[]> = {
    'Projects & Concepts': [],
    Journal: [],
    'Lab Experiments': [],
    Pages: [],
  };

  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) return empty;

  const tokens = normalized.split(/\s+/).filter(Boolean);

  const scored: Array<{ item: SearchResultItem; score: number }> = [];

  for (const item of index) {
    const titleLower = item.title.toLowerCase();
    const metaLower = item.meta.toLowerCase();

    const matchesAllTokens = tokens.every((tok) => item.keywords.includes(tok));
    if (!matchesAllTokens) continue;

    let score = 10;
    if (titleLower === normalized) score += 100;
    else if (titleLower.startsWith(normalized)) score += 60;
    else if (titleLower.includes(normalized)) score += 40;
    if (metaLower.includes(normalized)) score += 20;

    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score);

  for (const { item } of scored) {
    empty[item.group].push(item);
  }

  return empty;
}
