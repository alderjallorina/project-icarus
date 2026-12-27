import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { JournalCategory } from '@/types/content';
import { getJournalArticles, JOURNAL_CATEGORIES } from '@/utils/journal';

export function JournalIndexPage() {
  useDocumentMeta({
    title: 'Journal',
    description:
      'Editorial articles, development notes, technical explorations, and project retrospectives from PROJECT ICARUS.',
  });

  const [selectedCategory, setSelectedCategory] = useState<
    JournalCategory | 'All'
  >('All');

  const allArticles = useMemo(() => getJournalArticles(), []);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return allArticles;
    return allArticles.filter((a) => a.category === selectedCategory);
  }, [allArticles, selectedCategory]);

  const featuredArticle =
    selectedCategory === 'All'
      ? filteredArticles.find((a) => a.featured) ?? filteredArticles[0]
      : undefined;

  const listArticles = featuredArticle
    ? filteredArticles.filter((a) => a.slug !== featuredArticle.slug)
    : filteredArticles;

  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)' }}>
      {/* Editorial Header */}
      <section
        className="border-b"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p
            className="text-[13px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: 'var(--accent-solar)' }}
          >
            Studio Publication
          </p>
          <h1
            className="mt-3 font-[var(--font-display)] text-4xl font-bold tracking-[-0.04em] sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            Journal
          </h1>
          <p
            className="mt-4 max-w-[62ch] text-[16px] leading-[1.75]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            Development updates, studio notes, technical explorations, and
            project retrospectives from PROJECT ICARUS.
          </p>

          {/* Category Filters — displayed once published articles exist */}
          {allArticles.length > 0 && (
            <div
              role="group"
              aria-label="Filter journal articles by category"
              className="mt-9 flex flex-wrap items-center gap-2"
            >
              {(['All', ...JOURNAL_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className="border px-3.5 py-2 text-[12.5px] font-medium transition-colors cursor-pointer"
                    style={{
                      borderColor: active
                        ? 'var(--accent-solar)'
                        : 'var(--border-default)',
                      backgroundColor: active
                        ? 'var(--bg-elevated)'
                        : 'var(--bg-surface)',
                      color: active
                        ? 'var(--ink-primary)'
                        : 'var(--ink-muted)',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Articles */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        {allArticles.length === 0 ? (
          <div
            className="border p-8 sm:p-12"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <p
              className="text-[12px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: 'var(--accent-solar)' }}
            >
              Publication Status
            </p>
            <h2
              className="mt-3 font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em] sm:text-3xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              Initial articles in preparation.
            </h2>
            <p
              className="mt-3 max-w-[58ch] text-[15px] leading-[1.72]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Introductory studio notes, development updates, and technical
              articles are currently undergoing final editorial review. Entries
              will be published here as they are approved for release.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/forge"
                className="border px-5 py-3 text-[13.5px] font-semibold"
                style={{
                  borderColor: 'var(--ink-primary)',
                  backgroundColor: 'var(--ink-primary)',
                  color: 'var(--ink-inverse)',
                }}
              >
                Explore Active Projects
              </Link>
              <Link
                to="/about"
                className="border px-5 py-3 text-[13.5px] font-medium"
                style={{
                  borderColor: 'var(--border-default)',
                  color: 'var(--ink-primary)',
                }}
              >
                About the Studio
              </Link>
            </div>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div
            className="border p-12 text-center"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <p
              className="font-[var(--font-display)] text-xl font-bold"
              style={{ color: 'var(--ink-primary)' }}
            >
              No articles in {selectedCategory} yet.
            </p>
            <p
              className="mx-auto mt-2 max-w-[46ch] text-[14.5px]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              New notes are published only when verified milestones or technical
              findings are ready to document.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-6 border px-5 py-2.5 text-[13px] font-semibold cursor-pointer"
              style={{
                borderColor: 'var(--ink-primary)',
                backgroundColor: 'var(--ink-primary)',
                color: 'var(--ink-inverse)',
              }}
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Featured Article */}
            {featuredArticle && (
              <article
                className="group border p-7 transition-colors sm:p-10 lg:p-12"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="text-[12px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: 'var(--accent-solar)' }}
                  >
                    Featured · {featuredArticle.category}
                  </span>
                  {featuredArticle.draft && (
                    <span
                      className="border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]"
                      style={{
                        borderColor: 'var(--border-default)',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      Editorial Draft
                    </span>
                  )}
                  {featuredArticle.date && (
                    <time
                      dateTime={featuredArticle.date}
                      className="text-[12.5px]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {featuredArticle.date}
                    </time>
                  )}
                </div>

                <h2
                  className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.035em] sm:text-4xl"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <Link
                    to={`/journal/${featuredArticle.slug}`}
                    className="hover:underline"
                  >
                    {featuredArticle.title}
                  </Link>
                </h2>

                <p
                  className="mt-4 max-w-[65ch] text-[16px] leading-[1.75]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {featuredArticle.summary}
                </p>

                <div className="mt-7">
                  <Link
                    to={`/journal/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-2 text-[14px] font-semibold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <span>Read Article</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: 'var(--accent-solar)' }}
                    />
                  </Link>
                </div>
              </article>
            )}

            {/* Remaining Article Cards */}
            {listArticles.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {listArticles.map((article) => (
                  <article
                    key={article.slug}
                    className="group flex flex-col justify-between border p-7 transition-colors sm:p-8"
                    style={{
                      borderColor: 'var(--border-default)',
                      backgroundColor: 'var(--bg-surface)',
                    }}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="text-[12px] font-semibold uppercase tracking-[0.12em]"
                          style={{ color: 'var(--accent-solar)' }}
                        >
                          {article.category}
                        </span>
                        {article.draft ? (
                          <span
                            className="border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]"
                            style={{
                              borderColor: 'var(--border-default)',
                              color: 'var(--ink-muted)',
                            }}
                          >
                            Editorial Draft
                          </span>
                        ) : (
                          article.date && (
                            <time
                              dateTime={article.date}
                              className="text-[12.5px]"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              {article.date}
                            </time>
                          )
                        )}
                      </div>

                      <h3
                        className="mt-4 font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em]"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        <Link
                          to={`/journal/${article.slug}`}
                          className="hover:underline"
                        >
                          {article.title}
                        </Link>
                      </h3>

                      <p
                        className="mt-3 text-[15px] leading-[1.7]"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {article.summary}
                      </p>
                    </div>

                    <div
                      className="mt-7 flex items-center justify-end border-t pt-4"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <Link
                        to={`/journal/${article.slug}`}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        <span>Read Article</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{ color: 'var(--accent-solar)' }}
                        />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
