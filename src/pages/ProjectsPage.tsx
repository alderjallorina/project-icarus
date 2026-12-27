import { useMemo, useState } from 'react';
import { ArrowUpRight, Compass, RotateCcw, Search } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ProjectCard } from '@/components/projects/ProjectCard';
import {
  getProjectCategories,
  getSpaceCounts,
  PROJECT_STATUSES,
  PROJECTS,
} from '@/data/projects';
import { SPACE_META } from '@/data/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { ProjectSpaceId, ProjectStatus } from '@/types/content';

function parseSpaceParam(value: string | null): ProjectSpaceId | 'all' {
  if (
    value === 'fall' ||
    value === 'forge' ||
    value === 'ascension' ||
    value === 'spark'
  ) {
    return value;
  }
  return 'all';
}

/**
 * Secondary utility page: searchable, filterable table/card index across all studio records.
 * Clearly distinguishes flat archive filtering from entering the dedicated environmental worlds.
 */
export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const selectedSpace = parseSpaceParam(
    searchParams.get('space') ?? searchParams.get('stage'),
  );

  useDocumentMeta({
    title: 'Project Archive',
    description:
      'Complete searchable index of active projects, concepts, and discontinued experiments at PROJECT ICARUS.',
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | 'All'>(
    'All',
  );
  const [query, setQuery] = useState('');

  const spaceCounts = useMemo(() => getSpaceCounts(), []);
  const categories = useMemo(() => getProjectCategories(), []);
  const availableStatuses = useMemo(
    () =>
      PROJECT_STATUSES.filter((s) => PROJECTS.some((p) => p.status === s)),
    [],
  );

  const setSpace = (space: ProjectSpaceId | 'all') => {
    const next = new URLSearchParams(searchParams);
    next.delete('stage');
    if (space === 'all') {
      next.delete('space');
    } else {
      next.set('space', space);
    }
    setSearchParams(next, { replace: false });
  };

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      const matchesSpace =
        selectedSpace === 'all' || project.space === selectedSpace;
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;
      const matchesStatus =
        selectedStatus === 'All' || project.status === selectedStatus;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        project.title.toLowerCase().includes(normalizedQuery) ||
        (project.fullName?.toLowerCase().includes(normalizedQuery) ?? false) ||
        project.summary.toLowerCase().includes(normalizedQuery) ||
        project.category.toLowerCase().includes(normalizedQuery);

      return matchesSpace && matchesCategory && matchesStatus && matchesQuery;
    });
  }, [query, selectedCategory, selectedSpace, selectedStatus]);

  const hasAnyFilters =
    selectedSpace !== 'all' ||
    selectedCategory !== 'All' ||
    selectedStatus !== 'All' ||
    query.trim().length > 0;

  const resetFilters = () => {
    setSpace('all');
    setSelectedCategory('All');
    setSelectedStatus('All');
    setQuery('');
  };

  const openRandomProject = () => {
    const pool = filteredProjects.length > 0 ? filteredProjects : PROJECTS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) navigate(`/projects/${pick.slug}`);
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)' }}>
      {/* Header + Clear World Navigation Distinction */}
      <section
        className="border-b bg-swiss-grid"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18">
          <p
            className="text-[12.5px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: 'var(--accent-solar)' }}
          >
            Utility Index
          </p>

          <div className="mt-3 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1
                className="font-[var(--font-display)] text-4xl font-bold tracking-[-0.035em] sm:text-5xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                Project Archive
              </h1>
              <p
                className="mt-3 max-w-[62ch] text-[15px] leading-[1.7]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                A consolidated reference directory for quick search and
                filtering. For the primary studio experience, enter the
                dedicated environments directly below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em]"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--ink-muted)',
                }}
              >
                RECORDS:{' '}
                <span
                  className="font-semibold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {filteredProjects.length} / {PROJECTS.length}
                </span>
              </div>

              <button
                type="button"
                onClick={openRandomProject}
                className="inline-flex items-center gap-2 border px-4 py-2.5 text-[13px] font-medium transition-colors cursor-pointer"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--ink-primary)',
                }}
              >
                <Compass
                  className="h-3.5 w-3.5"
                  style={{ color: 'var(--accent-solar)' }}
                />
                <span>Random</span>
              </button>
            </div>
          </div>

          {/* Direct Environmental World Links (Distinct from flat filtering) */}
          <div
            className="mt-8 flex flex-wrap items-center gap-2.5 border p-3.5"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <span
              className="mr-2 text-[12px] font-semibold uppercase tracking-[0.12em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Enter Worlds:
            </span>
            {(['forge', 'spark', 'fall', 'ascension'] as const).map((id) => (
              <Link
                key={id}
                to={SPACE_META[id].to}
                className="inline-flex items-center gap-1.5 border px-3 py-1.5 text-[13px] font-medium transition-colors"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--ink-primary)',
                }}
              >
                <span>{SPACE_META[id].shortTitle}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5"
                  style={{ color: 'var(--accent-solar)' }}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Search Controls */}
      <section
        className="border-b"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Filter by Space */}
            <div
              role="group"
              aria-label="Filter archive by space"
              className="flex flex-wrap items-center gap-2"
            >
              {(
                [
                  { id: 'all', label: `All (${PROJECTS.length})` },
                  { id: 'forge', label: `The Forge (${spaceCounts.forge})` },
                  { id: 'spark', label: `The Spark (${spaceCounts.spark})` },
                  { id: 'fall', label: `The Fall (${spaceCounts.fall})` },
                  {
                    id: 'ascension',
                    label: `The Ascension (${spaceCounts.ascension})`,
                  },
                ] as const
              ).map((tab) => {
                const active = selectedSpace === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSpace(tab.id)}
                    className="border px-3.5 py-2 text-[12.5px] font-medium transition-colors cursor-pointer"
                    style={{
                      borderColor: active
                        ? 'var(--accent-solar)'
                        : 'var(--border-default)',
                      backgroundColor: active
                        ? 'var(--bg-elevated)'
                        : 'var(--bg-canvas)',
                      color: active
                        ? 'var(--ink-primary)'
                        : 'var(--ink-muted)',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Category + Status + Search */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="sr-only" htmlFor="category-filter">
                Filter by category
              </label>
              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border px-3 py-2 text-[13px]"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--ink-primary)',
                }}
              >
                <option value="All">Category: All</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <label className="sr-only" htmlFor="status-filter">
                Filter by status
              </label>
              <select
                id="status-filter"
                value={selectedStatus}
                onChange={(e) =>
                  setSelectedStatus(e.target.value as ProjectStatus | 'All')
                }
                className="border px-3 py-2 text-[13px]"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--ink-primary)',
                }}
              >
                <option value="All">Status: All</option>
                {availableStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                  style={{ color: 'var(--ink-muted)' }}
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search archive..."
                  aria-label="Search projects"
                  className="w-full border py-2 pl-9 pr-3.5 text-[13px] sm:w-52"
                  style={{
                    borderColor: 'var(--border-default)',
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--ink-primary)',
                  }}
                />
              </div>

              {hasAnyFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center justify-center gap-1.5 border px-3 py-2 text-[12.5px] font-medium cursor-pointer"
                  style={{
                    borderColor: 'var(--border-default)',
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        {selectedSpace === 'ascension' && filteredProjects.length === 0 ? (
          <div
            className="border p-10 text-center"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <h2
              className="font-[var(--font-display)] text-2xl font-bold"
              style={{ color: 'var(--ink-primary)' }}
            >
              No released projects yet.
            </h2>
            <p
              className="mx-auto mt-2.5 max-w-[48ch] text-[14.5px]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Completed releases will appear here once shipped. Enter The
              Ascension world view or filter The Forge to inspect active work.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/ascension"
                className="border px-5 py-2.5 text-[13px] font-semibold"
                style={{
                  borderColor: 'var(--ink-primary)',
                  backgroundColor: 'var(--ink-primary)',
                  color: 'var(--ink-inverse)',
                }}
              >
                Enter The Ascension World
              </Link>
              <button
                type="button"
                onClick={() => setSpace('forge')}
                className="border px-5 py-2.5 text-[13px] font-medium cursor-pointer"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              >
                Filter Active Development
              </button>
            </div>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div
            className="border p-12 text-center"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <p
              className="text-[15px]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              No projects match the selected filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 border px-5 py-2.5 text-[13px] font-semibold cursor-pointer"
              style={{
                borderColor: 'var(--ink-primary)',
                backgroundColor: 'var(--ink-primary)',
                color: 'var(--ink-inverse)',
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="standard"
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
