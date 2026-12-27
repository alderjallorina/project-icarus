import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '@/types/content';
import { ProjectSchematic } from './ProjectSchematic';
import { SpaceBadge, StatusBadge } from './StatusBadge';

interface ProjectCardProps {
  project: Project;
  variant?: 'flagship' | 'standard';
}

export function ProjectCard({
  project,
  variant = 'standard',
}: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [spot, setSpot] = useState({ x: '50%', y: '50%' });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    setSpot({
      x: `${Math.round(px * 100)}%`,
      y: `${Math.round(py * 100)}%`,
    });
  };

  const stageSpotlight =
    project.space === 'fall'
      ? 'var(--stage-fall-glow)'
      : project.space === 'ascension'
        ? 'var(--stage-ascension-glow)'
        : 'var(--stage-forge-glow)';

  const cardStyle = {
    borderColor: 'var(--border-default)',
    backgroundColor: 'var(--bg-surface)',
    '--mx': spot.x,
    '--my': spot.y,
    '--card-spotlight': stageSpotlight,
  } as React.CSSProperties;

  if (variant === 'flagship') {
    return (
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        style={cardStyle}
        className="reactive-card group grid grid-cols-1 border lg:grid-cols-12"
      >
        <div
          className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:border-r lg:p-10"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <SpaceBadge space={project.space} />
                <StatusBadge status={project.status} />
              </div>
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent-solar)' }}
              >
                Flagship Project
              </span>
            </div>

            <div className="mt-7">
              <p
                className="text-[12.5px] font-medium"
                style={{ color: 'var(--ink-muted)' }}
              >
                {project.category}
              </p>
              <h3
                className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-[-0.035em] sm:text-4xl lg:text-[42px] lg:leading-[1.05]"
                style={{ color: 'var(--ink-primary)' }}
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="hover:underline focus-visible:underline"
                >
                  {project.title}
                </Link>
              </h3>
              <p
                className="mt-4 max-w-[54ch] text-[15px] leading-[1.7]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {project.summary}
              </p>
            </div>

            {project.highlights && project.highlights.length > 0 && (
              <ul
                className="mt-6 grid grid-cols-1 gap-2.5 border-t pt-5 sm:grid-cols-2"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                {project.highlights.slice(0, 4).map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2.5 text-[13px] leading-snug"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-1 shrink-0"
                      style={{ backgroundColor: 'var(--accent-solar)' }}
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div
            className="mt-8 flex items-center justify-between border-t pt-5"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <Link
              to={`/${project.space}`}
              className="text-[13px] font-medium hover:underline"
              style={{ color: 'var(--ink-muted)' }}
            >
              Enter The Forge
            </Link>
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold transition-colors"
              style={{ color: 'var(--ink-primary)' }}
            >
              <span>Project Overview</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div
          className="flex items-center p-6 sm:p-8 lg:col-span-6 lg:p-10"
          style={{ backgroundColor: 'var(--bg-inset)' }}
        >
          <Link
            to={`/projects/${project.slug}`}
            className="block w-full"
            aria-label={`View ${project.title} details`}
          >
            <ProjectSchematic
              kind={project.schematic}
              code={project.schematicCode}
              space={project.space}
              aspect="wide"
            />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={cardStyle}
      className="reactive-card group flex flex-col justify-between border p-6 sm:p-7"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <SpaceBadge space={project.space} />
          <StatusBadge
            status={project.status}
            note={project.provisionalNote ? 'Provisional' : undefined}
          />
        </div>

        <p
          className="mt-4 text-[12px] font-medium"
          style={{ color: 'var(--ink-muted)' }}
        >
          {project.category}
          {project.period ? ` · ${project.period}` : ''}
        </p>

        <h3
          className="mt-1.5 font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em]"
          style={{ color: 'var(--ink-primary)' }}
        >
          <Link
            to={`/projects/${project.slug}`}
            className="hover:underline focus-visible:underline"
          >
            {project.title}
          </Link>
          {project.workingTitle && (
            <span
              className="ml-2 align-middle font-sans text-[12px] font-normal"
              style={{ color: 'var(--ink-muted)' }}
            >
              (Working title)
            </span>
          )}
        </h3>

        {project.fullName && (
          <p
            className="mt-1 text-[13px] italic"
            style={{ color: 'var(--ink-muted)' }}
          >
            {project.fullName}
          </p>
        )}

        <p
          className="mt-3 text-[14.5px] leading-[1.65]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          {project.summary}
        </p>
      </div>

      <div
        className="mt-6 flex items-center justify-between border-t pt-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <Link
          to={`/${project.space}`}
          className="text-[12.5px] font-medium hover:underline"
          style={{ color: 'var(--ink-muted)' }}
        >
          {project.space === 'fall'
            ? 'In The Fall'
            : project.space === 'forge'
              ? 'In The Forge'
              : project.space === 'spark'
                ? 'In The Spark'
                : 'In The Ascension'}
        </Link>
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold transition-colors"
          style={{ color: 'var(--ink-primary)' }}
        >
          <span>Details</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
