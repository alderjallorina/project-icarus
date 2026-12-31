import { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpaceIcon } from '@/components/ui/SpaceIcon';
import { PROJECTS } from '@/data/projects';
import { SPACE_META } from '@/data/site';
import type { ProjectSpaceId } from '@/types/content';

const SPACE_PRIORITY: Record<ProjectSpaceId, number> = {
  forge: 1,
  spark: 2,
  fall: 3,
  ascension: 4,
};

/**
 * Compact Studio Overview Dashboard placed immediately below the world gateways.
 * 100% dynamically derived from the structured PROJECTS registry (zero hardcoded counts,
 * zero charting libraries, Night & Day compatible).
 */
export function StudioDashboard() {
  const stats = useMemo(() => {
    const total = PROJECTS.length;
    const activeProjects = PROJECTS.filter((p) => p.status === 'In Development');
    const concepts = PROJECTS.filter((p) => p.status === 'Concept');
    const discontinued = PROJECTS.filter((p) => p.status === 'Discontinued');
    const released = PROJECTS.filter((p) => p.status === 'Released');

    // Derive clickable categories and map each to its primary world
    const categoryMap = new Map<
      string,
      { category: string; count: number; primarySpace: ProjectSpaceId }
    >();

    for (const project of PROJECTS) {
      const existing = categoryMap.get(project.category);
      if (!existing) {
        categoryMap.set(project.category, {
          category: project.category,
          count: 1,
          primarySpace: project.space,
        });
      } else {
        existing.count += 1;
        if (
          SPACE_PRIORITY[project.space] < SPACE_PRIORITY[existing.primarySpace]
        ) {
          existing.primarySpace = project.space;
        }
      }
    }

    const categories = Array.from(categoryMap.values()).sort(
      (a, b) =>
        SPACE_PRIORITY[a.primarySpace] - SPACE_PRIORITY[b.primarySpace] ||
        b.count - a.count,
    );

    return {
      total,
      pausedCount: PROJECTS.filter((p) => p.status === 'Paused').length,
      activeProjects,
      inDevelopmentCount: activeProjects.length,
      conceptsCount: concepts.length,
      discontinuedCount: discontinued.length,
      releasedCount: released.length,
      categories,
    };
  }, []);

  const pct = (count: number) =>
    stats.total > 0 ? Math.round((count / stats.total) * 1000) / 10 : 0;

  const distributionSegments: Array<{
    id: string;
    label: string;
    count: number;
    to: string;
    color: string;
  }> = [
    {
      id: 'forge',
      label: 'In Development',
      count: stats.inDevelopmentCount,
      to: '/forge',
      color: 'var(--accent-solar)',
    },
    {
      id: 'paused',
      label: 'Paused',
      count: stats.pausedCount,
      to: '/projects',
      color: 'var(--ink-muted)',
    },
    {
      id: 'spark',
      label: 'Concepts',
      count: stats.conceptsCount,
      to: '/spark',
      color: 'var(--ink-primary)',
    },
    {
      id: 'fall',
      label: 'Discontinued',
      count: stats.discontinuedCount,
      to: '/fall',
      color: 'var(--ink-faint)',
    },
    {
      id: 'ascension',
      label: 'Released',
      count: stats.releasedCount,
      to: '/ascension',
      color: 'var(--stage-ascension-accent)',
    },
  ];

  return (
    <section
      id="studio-overview"
      aria-labelledby="studio-overview-heading"
      className="scroll-mt-20 border-b"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-inset)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="text-[13px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: 'var(--accent-solar)' }}
            >
              Studio Overview
            </p>
            <h2
              id="studio-overview-heading"
              className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-[-0.035em] sm:text-4xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              Portfolio Snapshot
            </h2>
          </div>
          <p
            className="max-w-[44ch] text-[14px] leading-[1.6]"
            style={{ color: 'var(--ink-muted)' }}
          >
            Live inventory derived directly from the studio project registry.
          </p>
        </div>

        {/* 1. Compact Dynamic Statistical Cards */}
        <div className="mt-9 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          <div
            className="flex flex-col justify-between border p-5"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <span
              className="text-[12px] font-medium"
              style={{ color: 'var(--ink-muted)' }}
            >
              Total Documented
            </span>
            <span
              className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              {stats.total}
            </span>
          </div>

          <Link
            to="/forge"
            className="group flex flex-col justify-between border p-5 transition-colors"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <span
              className="inline-flex items-center justify-between text-[12px] font-medium"
              style={{ color: 'var(--accent-solar)' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <SpaceIcon space="forge" className="h-3.5 w-3.5" />
                <span>In Development</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span
              className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              {stats.inDevelopmentCount}
            </span>
          </Link>

          <Link
            to="/spark"
            className="group flex flex-col justify-between border p-5 transition-colors"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <span
              className="inline-flex items-center justify-between text-[12px] font-medium"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <SpaceIcon space="spark" className="h-3.5 w-3.5" />
                <span>Concepts</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span
              className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              {stats.conceptsCount}
            </span>
          </Link>

          <Link
            to="/fall"
            className="group flex flex-col justify-between border p-5 transition-colors"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <span
              className="inline-flex items-center justify-between text-[12px] font-medium"
              style={{ color: 'var(--ink-muted)' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <SpaceIcon space="fall" className="h-3.5 w-3.5" />
                <span>Discontinued</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span
              className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              {stats.discontinuedCount}
            </span>
          </Link>

          <Link
            to="/ascension"
            className="group col-span-2 flex flex-col justify-between border p-5 transition-colors sm:col-span-1"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <span
              className="inline-flex items-center justify-between text-[12px] font-medium"
              style={{ color: 'var(--ink-muted)' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <SpaceIcon space="ascension" className="h-3.5 w-3.5" />
                <span>Released</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span
              className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              {stats.releasedCount}
            </span>
          </Link>
        </div>

        {/* 2. Lightweight Project Distribution Visualization */}
        <div
          className="mt-4 border p-5 sm:p-6"
          style={{
            borderColor: 'var(--border-default)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="text-[12px] font-semibold uppercase tracking-[0.13em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Status Distribution
            </span>
            <span
              className="font-mono text-[11px]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {stats.total} Total Entries
            </span>
          </div>

          {/* Segmented proportional bar */}
          <div
            role="img"
            aria-label={`Project distribution: ${stats.inDevelopmentCount} in development, ${stats.pausedCount} paused, ${stats.conceptsCount} concepts, ${stats.discontinuedCount} discontinued, ${stats.releasedCount} released out of ${stats.total} total`}
            className="mt-3.5 flex h-2.5 w-full overflow-hidden"
            style={{ backgroundColor: 'var(--bg-canvas)' }}
          >
            {distributionSegments
              .filter((seg) => seg.count > 0)
              .map((seg) => (
                <div
                  key={seg.id}
                  style={{
                    width: `${pct(seg.count)}%`,
                    backgroundColor: seg.color,
                  }}
                  className="h-full border-r last:border-r-0"
                  title={`${seg.label}: ${seg.count} (${Math.round(pct(seg.count))}%)`}
                />
              ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            {distributionSegments.map((seg) => (
              <Link
                key={seg.id}
                to={seg.to}
                className="inline-flex items-center gap-2 text-[12.5px] transition-opacity hover:opacity-80"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0"
                  style={{
                    backgroundColor: seg.color,
                    opacity: seg.count === 0 ? 0.35 : 1,
                  }}
                />
                <span>
                  {seg.label}:{' '}
                  <strong style={{ color: 'var(--ink-primary)' }}>
                    {seg.count}
                  </strong>
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* 3. Currently Active Projects + 4. Clickable Categories Linking to Worlds */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Active Development Listing */}
          <div
            className="border p-6 lg:col-span-7"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.13em]"
                style={{ color: 'var(--accent-solar)' }}
              >
                <SpaceIcon space="forge" className="h-3.5 w-3.5" />
                <span>Currently Active in The Forge</span>
              </span>
              <Link
                to="/forge"
                className="text-[12.5px] font-medium hover:underline"
                style={{ color: 'var(--ink-muted)' }}
              >
                Enter World →
              </Link>
            </div>

            <ul className="mt-4 divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
              {stats.activeProjects.map((project) => (
                <li
                  key={project.id}
                  className="py-4 first:pt-1 last:pb-1"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="font-[var(--font-display)] text-lg font-bold hover:underline"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {project.title}
                        </Link>
                        <span
                          className="inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em]"
                          style={{
                            borderColor: 'var(--border-default)',
                            backgroundColor: 'var(--bg-canvas)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 animate-status-pulse"
                            style={{ backgroundColor: 'var(--accent-solar)' }}
                          />
                          {project.status}
                        </span>
                      </div>
                      <p
                        className="mt-1 text-[12.5px]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {project.category}
                      </p>
                      <p
                        className="mt-2 text-[13.5px] leading-[1.6]"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {project.summary}
                      </p>
                    </div>

                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex shrink-0 items-center gap-1 border px-3 py-1.5 text-[12.5px] font-semibold transition-colors"
                      style={{
                        borderColor: 'var(--border-default)',
                        backgroundColor: 'var(--bg-canvas)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <span>Details</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        style={{ color: 'var(--accent-solar)' }}
                      />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Clickable Project Categories Linking to Respective Worlds */}
          <div
            className="border p-6 lg:col-span-5"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <p
              className="text-[12px] font-semibold uppercase tracking-[0.13em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Categories by World
            </p>
            <p
              className="mt-1.5 text-[13px]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Select a discipline to explore its associated world environment.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {stats.categories.map((entry) => {
                const target = SPACE_META[entry.primarySpace];
                return (
                  <Link
                    key={entry.category}
                    to={target.to}
                    title={`Enter ${target.shortTitle} (${entry.category})`}
                    className="group inline-flex items-center gap-2 border px-3 py-1.5 text-[12.5px] transition-colors"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-canvas)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <SpaceIcon
                      space={entry.primarySpace}
                      className="h-3 w-3 opacity-80"
                    />
                    <span
                      className="group-hover:underline"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {entry.category}
                    </span>
                    <span
                      className="font-mono text-[10.5px]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      ({entry.count})
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
