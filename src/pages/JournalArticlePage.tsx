import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Link2,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getProjectBySlug } from '@/data/projects';
import { SPACE_META } from '@/data/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { getJournalArticles } from '@/utils/journal';
import { MarkdownContent } from '@/utils/markdown';
import { NotFoundPage } from './NotFoundPage';

export function JournalArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const articles = getJournalArticles();
  const currentIndex = articles.findIndex((a) => a.slug === slug);
  const article = currentIndex >= 0 ? articles[currentIndex] : undefined;

  const [copied, setCopied] = useState(false);

  useDocumentMeta({
    title: article ? `${article.title} — Journal` : 'Article Not Found',
    description: article?.summary,
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : undefined;
  const nextArticle =
    currentIndex < articles.length - 1 ? articles[currentIndex + 1] : undefined;

  const relatedProject = article.relatedProjectSlug
    ? getProjectBySlug(article.relatedProjectSlug)
    : undefined;

  const showToc = article.headings.length >= 2;

  const handleCopyLink = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard restriction errors silently
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)' }}>
      {/* Article Header */}
      <header
        className="border-b"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 text-[13.5px] font-medium hover:underline"
              style={{ color: 'var(--ink-muted)' }}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Journal</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyLink}
              aria-live="polite"
              className="inline-flex items-center gap-2 border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer"
              style={{
                borderColor: copied
                  ? 'var(--accent-solar)'
                  : 'var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5"
                    style={{ color: 'var(--accent-solar)' }}
                  />
                  <span>Link copied</span>
                </>
              ) : (
                <>
                  <Link2
                    className="h-3.5 w-3.5"
                    style={{ color: 'var(--accent-solar)' }}
                  />
                  <span>Copy link</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span
              className="text-[12.5px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: 'var(--accent-solar)' }}
            >
              {article.category}
            </span>
            {article.draft && (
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
            {article.date && (
              <time
                dateTime={article.date}
                className="text-[13px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {article.date}
              </time>
            )}
          </div>

          <h1
            className="mt-4 max-w-[24ch] font-[var(--font-display)] text-3xl font-bold tracking-[-0.035em] sm:text-5xl lg:leading-[1.08]"
            style={{ color: 'var(--ink-primary)' }}
          >
            {article.title}
          </h1>

          <p
            className="mt-5 max-w-[64ch] text-[17px] leading-[1.72]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {article.summary}
          </p>
        </div>
      </header>

      {/* Article Body + Table of Contents */}
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sidebar Table of Contents & Related Project */}
          <aside className="space-y-6 lg:col-span-4 lg:order-2">
            <div className="space-y-6 lg:sticky lg:top-24">
              {showToc && (
                <nav
                  aria-label="Article table of contents"
                  className="border p-5"
                  style={{
                    borderColor: 'var(--border-default)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  <p
                    className="text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: 'var(--accent-solar)' }}
                  >
                    On This Page
                  </p>
                  <ul className="mt-3.5 space-y-2">
                    {article.headings.map((h) => (
                      <li
                        key={h.id}
                        className={h.level === 3 ? 'pl-3.5' : undefined}
                      >
                        <a
                          href={`#${h.id}`}
                          className="block text-[13.5px] leading-snug transition-colors hover:underline"
                          style={{
                            color:
                              h.level === 2
                                ? 'var(--ink-secondary)'
                                : 'var(--ink-muted)',
                          }}
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              {relatedProject && (
                <div
                  className="border p-5"
                  style={{
                    borderColor: 'var(--border-default)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  <p
                    className="text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: 'var(--accent-solar)' }}
                  >
                    Related Project
                  </p>
                  <Link
                    to={`/projects/${relatedProject.slug}`}
                    className="group mt-3 block"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="font-[var(--font-display)] text-lg font-bold group-hover:underline"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {relatedProject.title}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4"
                        style={{ color: 'var(--accent-solar)' }}
                      />
                    </div>
                    <p
                      className="mt-1 text-[12.5px]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {SPACE_META[relatedProject.space].shortTitle} ·{' '}
                      {relatedProject.status}
                    </p>
                    <p
                      className="mt-2 text-[13.5px] leading-[1.6]"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {relatedProject.summary}
                    </p>
                  </Link>
                </div>
              )}
            </div>
          </aside>

          {/* Readable Markdown Column */}
          <article className="max-w-[68ch] lg:col-span-8 lg:order-1">
            <MarkdownContent content={article.body} />

            {/* Back to top + Copy link footer */}
            <div
              className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t pt-6"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 text-[13px] font-medium transition-opacity hover:opacity-80 cursor-pointer"
                style={{ color: 'var(--ink-muted)' }}
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Back to top</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 text-[13px] font-medium transition-opacity hover:opacity-80 cursor-pointer"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <Link2
                  className="h-3.5 w-3.5"
                  style={{ color: 'var(--accent-solar)' }}
                />
                <span>{copied ? 'Copied article URL' : 'Copy article link'}</span>
              </button>
            </div>
          </article>
        </div>

        {/* Previous / Next Article Navigation */}
        {(prevArticle || nextArticle) && (
          <nav
            aria-label="Adjacent journal articles"
            className="mt-14 grid grid-cols-1 gap-4 border-t pt-10 sm:grid-cols-2"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {prevArticle ? (
              <Link
                to={`/journal/${prevArticle.slug}`}
                className="group flex flex-col justify-between border p-6 transition-colors"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <span
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Previous Article</span>
                </span>
                <span
                  className="mt-3 font-[var(--font-display)] text-lg font-bold group-hover:underline"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {prevArticle.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextArticle && (
              <Link
                to={`/journal/${nextArticle.slug}`}
                className="group flex flex-col justify-between border p-6 text-left transition-colors sm:text-right"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <span
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium sm:justify-end"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <span>Next Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span
                  className="mt-3 font-[var(--font-display)] text-lg font-bold group-hover:underline"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {nextArticle.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}
