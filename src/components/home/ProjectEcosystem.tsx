import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '@/data/projects';

interface NodePosition {
  slug: string;
  x: number;
  y: number;
}

const NODE_POSITIONS: NodePosition[] = [
  { slug: 'santas-gift-run', x: 185, y: 112 },
  { slug: 'run-it-back', x: 560, y: 112 },
  { slug: 'ai-command-center', x: 560, y: 214 },
];

/**
 * Displays ONLY verified project history connections (Santa's Gift Run -> Run It Back!!!).
 * Zero fabricated connections (Section 16).
 */
export function ProjectEcosystem() {
  const [selectedSlug, setSelectedSlug] = useState<string>('run-it-back');

  const activeProject =
    PROJECTS.find((p) => p.slug === selectedSlug) ?? PROJECTS[0];

  const isLineageSelected =
    selectedSlug === 'santas-gift-run' || selectedSlug === 'run-it-back';

  return (
    <section
      id="ecosystem"
      className="scroll-mt-20 border-b"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-inset)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <p
            className="text-[13px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: 'var(--accent-solar)' }}
          >
            Project Lineage
          </p>
          <h2
            className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.035em] sm:text-4xl md:text-[42px]"
            style={{ color: 'var(--ink-primary)' }}
          >
            Project Ecosystem
          </h2>
          <p
            className="mt-3.5 max-w-[58ch] text-[15.5px] leading-[1.7]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            Documenting verified connections between discontinued experiments
            and active studio projects.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            className="border p-4 sm:p-6 lg:col-span-8 bg-micro-dots"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-canvas)',
            }}
          >
            <div
              className="mb-3 flex items-center justify-between border-b pb-3 font-mono text-[10px] uppercase tracking-[0.14em]"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-muted)',
              }}
            >
              <span>VERIFIED PROJECT RELATIONSHIPS</span>
              <span>SELECT A NODE TO INSPECT</span>
            </div>

            <svg
              viewBox="0 0 780 280"
              className="h-auto w-full"
              role="img"
              aria-label="Diagram showing verified lineage from Santa's Gift Run in The Fall to Run It Back!!! in The Forge"
            >
              <rect
                x="24"
                y="20"
                width="320"
                height="240"
                fill="none"
                stroke="var(--border-subtle)"
                strokeDasharray="3 4"
              />
              <text
                x="40"
                y="44"
                fill="var(--stage-fall-accent)"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
                letterSpacing="1.6"
              >
                THE FALL · DISCONTINUED
              </text>

              <rect
                x="372"
                y="20"
                width="384"
                height="240"
                fill="none"
                stroke="var(--border-subtle)"
                strokeDasharray="3 4"
              />
              <text
                x="388"
                y="44"
                fill="var(--stage-forge-accent)"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
                letterSpacing="1.6"
              >
                THE FORGE · IN DEVELOPMENT
              </text>

              {/* Single confirmed relationship: Santa's Gift Run -> Run It Back!!! */}
              <g>
                <line
                  x1={185 + 112}
                  y1={112}
                  x2={560 - 112}
                  y2={112}
                  stroke={
                    isLineageSelected
                      ? 'var(--accent-solar)'
                      : 'var(--border-strong)'
                  }
                  strokeWidth={isLineageSelected ? '2' : '1.2'}
                />
                <rect
                  x="332"
                  y="92"
                  width="80"
                  height="16"
                  fill="var(--bg-canvas)"
                  stroke={
                    isLineageSelected
                      ? 'var(--accent-solar)'
                      : 'var(--border-subtle)'
                  }
                  strokeWidth="1"
                />
                <text
                  x="372"
                  y="103"
                  textAnchor="middle"
                  fill={
                    isLineageSelected
                      ? 'var(--accent-solar)'
                      : 'var(--ink-faint)'
                  }
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8.5"
                  letterSpacing="1.1"
                >
                  EVOLVED INTO
                </text>
              </g>

              {NODE_POSITIONS.map((pos) => {
                const project = PROJECTS.find((p) => p.slug === pos.slug);
                if (!project) return null;

                const isSelected = project.slug === selectedSlug;
                const accent =
                  project.space === 'fall'
                    ? 'var(--stage-fall-accent)'
                    : 'var(--stage-forge-accent)';

                return (
                  <g
                    key={project.slug}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${project.title}`}
                    onClick={() => setSelectedSlug(project.slug)}
                    onMouseEnter={() => setSelectedSlug(project.slug)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSlug(project.slug);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <rect
                      x={pos.x - 112}
                      y={pos.y - 28}
                      width="224"
                      height="56"
                      fill={
                        isSelected ? 'var(--bg-elevated)' : 'var(--bg-surface)'
                      }
                      stroke={
                        isSelected
                          ? 'var(--accent-solar)'
                          : 'var(--border-default)'
                      }
                      strokeWidth={isSelected ? '1.8' : '1'}
                    />
                    <rect
                      x={pos.x - 112}
                      y={pos.y - 28}
                      width="4"
                      height="56"
                      fill={accent}
                    />
                    <text
                      x={pos.x - 96}
                      y={pos.y - 6}
                      fill={accent}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="9"
                      letterSpacing="1.2"
                    >
                      {project.status.toUpperCase()}
                    </text>
                    <text
                      x={pos.x - 96}
                      y={pos.y + 14}
                      fill="var(--ink-primary)"
                      fontFamily="Space Grotesk, sans-serif"
                      fontSize="14"
                      fontWeight="700"
                    >
                      {project.title}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div
            className="flex flex-col justify-between border p-6 sm:p-7 lg:col-span-4"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <div>
              <p
                className="text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent-solar)' }}
              >
                {activeProject.status}
              </p>

              <h3
                className="mt-2 font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em]"
                style={{ color: 'var(--ink-primary)' }}
              >
                {activeProject.title}
              </h3>

              <p
                className="mt-1.5 text-[12.5px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {activeProject.category}
              </p>

              <p
                className="mt-4 text-[14px] leading-[1.65]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {activeProject.summary}
              </p>

              {activeProject.relations && activeProject.relations.length > 0 && (
                <div
                  className="mt-6 border-t pt-5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <p
                    className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Verified Relationship
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeProject.relations.map((rel) => {
                      const target = PROJECTS.find(
                        (p) => p.slug === rel.targetSlug,
                      );
                      return (
                        <li
                          key={rel.targetSlug}
                          className="border p-3"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'var(--bg-canvas)',
                          }}
                        >
                          <span
                            className="block text-[12.5px] font-semibold"
                            style={{ color: 'var(--accent-solar)' }}
                          >
                            {target?.title ?? rel.targetSlug}
                          </span>
                          <span
                            className="mt-1 block text-[13px]"
                            style={{ color: 'var(--ink-secondary)' }}
                          >
                            {rel.label}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            <Link
              to={`/projects/${activeProject.slug}`}
              className="mt-6 inline-flex items-center justify-between border px-4 py-3 text-[13px] font-semibold transition-colors"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-canvas)',
                color: 'var(--ink-primary)',
              }}
            >
              <span>View Project Details</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
