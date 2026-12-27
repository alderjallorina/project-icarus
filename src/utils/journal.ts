import type { JournalArticle, JournalCategory } from '@/types/content';
import { extractMarkdownHeadings } from '@/utils/markdown';

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  'Studio',
  'Game Development',
  'Artificial Intelligence',
  'Software & Engineering',
  'Project Retrospectives',
  'Research & Experiments',
];

const rawModules = import.meta.glob('../content/journal/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: raw.trim() };
  }

  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const value = line.slice(colonIdx + 1).trim();
    if (key) meta[key] = value;
  }

  return { meta, body: match[2].trim() };
}

function isJournalCategory(value: string): value is JournalCategory {
  return JOURNAL_CATEGORIES.includes(value as JournalCategory);
}

/**
 * Unpublished editorial drafts (`draft: true` in frontmatter) are excluded from
 * public listings, routes, and Global Search by default. Set `draft: false` on
 * an approved article—or run locally with `VITE_INCLUDE_DRAFTS=true` for editorial preview.
 */
const INCLUDE_DRAFTS = import.meta.env.VITE_INCLUDE_DRAFTS === 'true';

export function getJournalArticles(options?: {
  includeDrafts?: boolean;
}): JournalArticle[] {
  const allowDrafts = options?.includeDrafts ?? INCLUDE_DRAFTS;

  const articles: JournalArticle[] = Object.entries(rawModules).map(
    ([path, raw], index) => {
      const { meta, body } = parseFrontmatter(raw);
      const fallbackSlug =
        path.split('/').pop()?.replace(/\.md$/, '') ?? `article-${index}`;
      const category: JournalCategory = isJournalCategory(meta.category)
        ? meta.category
        : 'Studio';

      return {
        slug: meta.slug || fallbackSlug,
        title: meta.title || fallbackSlug,
        category,
        order: Number(meta.order || index + 1),
        date: meta.date || undefined,
        featured: meta.featured === 'true',
        draft: meta.draft !== 'false',
        relatedProjectSlug: meta.relatedProjectSlug || undefined,
        summary: meta.summary || '',
        body,
        headings: extractMarkdownHeadings(body),
      };
    },
  );

  return articles
    .filter((article) => allowDrafts || !article.draft)
    .sort((a, b) => a.order - b.order);
}

export function getJournalArticleBySlug(
  slug: string,
): JournalArticle | undefined {
  return getJournalArticles().find((article) => article.slug === slug);
}
