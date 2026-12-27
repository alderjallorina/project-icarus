import { FlaskConical } from 'lucide-react';
import {
  getAvailableLabExperiments,
  getExploratoryLabExperiments,
  getFlagshipLabExperiments,
} from '@/data/lab';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { LabExperiment } from '@/types/content';

function ExperimentPreviewGraphic({ slug }: { slug: string }) {
  return (
    <div
      className="flex h-36 w-full items-center justify-center border bg-micro-dots p-4"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-inset)',
      }}
    >
      {slug === 'chess' && (
        <svg
          viewBox="0 0 180 96"
          fill="none"
          className="h-full w-auto"
          aria-hidden="true"
        >
          <rect
            x="46"
            y="8"
            width="88"
            height="80"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) =>
              (r + c) % 2 === 1 ? (
                <rect
                  key={`${r}-${c}`}
                  x={46 + c * 22}
                  y={8 + r * 20}
                  width="22"
                  height="20"
                  fill="var(--border-subtle)"
                />
              ) : null,
            ),
          )}
          <circle cx="79" cy="58" r="5" fill="var(--accent-solar)" />
          <circle
            cx="101"
            cy="38"
            r="5"
            stroke="var(--ink-primary)"
            strokeWidth="1.5"
          />
          <path
            d="M79 58 L101 38"
            stroke="var(--accent-solar)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
        </svg>
      )}

      {slug === 'icarus-flight' && (
        <svg
          viewBox="0 0 180 96"
          fill="none"
          className="h-full w-auto"
          aria-hidden="true"
        >
          <line
            x1="24"
            y1="76"
            x2="156"
            y2="76"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <rect
            x="48"
            y="24"
            width="18"
            height="32"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <rect
            x="114"
            y="34"
            width="18"
            height="42"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <path
            d="M32 64 Q 76 18 144 26"
            stroke="var(--accent-solar)"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <polygon points="90,26 97,36 83,36" fill="var(--ink-primary)" />
        </svg>
      )}

      {slug === 'algorithms' && (
        <svg
          viewBox="0 0 180 96"
          fill="none"
          className="h-full w-auto"
          aria-hidden="true"
        >
          {[22, 46, 32, 62, 52, 74, 40].map((h, idx) => (
            <rect
              key={idx}
              x={34 + idx * 17}
              y={84 - h}
              width="11"
              height={h}
              fill={idx === 3 || idx === 5 ? 'var(--accent-solar)' : 'var(--border-strong)'}
            />
          ))}
        </svg>
      )}
    </div>
  );
}

function FlagshipExperimentCard({ exp }: { exp: LabExperiment }) {
  return (
    <article
      className="flex flex-col justify-between border p-6 sm:p-8"
      style={{
        borderColor: 'var(--border-default)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className="truncate text-[11.5px] font-semibold uppercase tracking-[0.11em]"
            style={{ color: 'var(--accent-solar)' }}
          >
            {exp.category}
          </span>
          <span
            className="shrink-0 whitespace-nowrap border px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.11em]"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--ink-muted)',
            }}
          >
            {exp.status} · {exp.targetPhase}
          </span>
        </div>

        <h3
          className="mt-4 font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em]"
          style={{ color: 'var(--ink-primary)' }}
        >
          {exp.title}
        </h3>

        <p
          className="mt-2.5 text-[14.5px] leading-[1.68]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          {exp.summary}
        </p>

        <div className="mt-5">
          <ExperimentPreviewGraphic slug={exp.slug} />
        </div>

        <div
          className="mt-5 border-t pt-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p
            className="text-[11.5px] font-semibold uppercase tracking-[0.13em]"
            style={{ color: 'var(--ink-muted)' }}
          >
            Planned Scope
          </p>
          <ul className="mt-2.5 space-y-2">
            {exp.capabilities.map((cap) => (
              <li
                key={cap}
                className="flex items-start gap-2.5 text-[13.5px] leading-[1.58]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0"
                  style={{ backgroundColor: 'var(--accent-solar)' }}
                />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="mt-5 border-t pt-4 space-y-2"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p
            className="text-[12.5px] leading-[1.6]"
            style={{ color: 'var(--ink-muted)' }}
          >
            <strong style={{ color: 'var(--ink-primary)' }}>
              Architecture:
            </strong>{' '}
            {exp.technicalNotes.join(' ')}
          </p>
          <p
            className="text-[12.5px] leading-[1.6]"
            style={{ color: 'var(--ink-muted)' }}
          >
            <strong style={{ color: 'var(--ink-primary)' }}>
              Accessibility:
            </strong>{' '}
            {exp.accessibilityNotes}
          </p>
          {exp.futureEnhancements && exp.futureEnhancements.length > 0 && (
            <p
              className="text-[12.5px] leading-[1.6]"
              style={{ color: 'var(--ink-muted)' }}
            >
              <strong style={{ color: 'var(--ink-primary)' }}>
                Later Extensions:
              </strong>{' '}
              {exp.futureEnhancements.join('; ')}.
            </p>
          )}
        </div>
      </div>

      {/* Honest status footer — never renders a nonfunctional Launch button */}
      <div
        className="mt-6 flex items-center justify-between border-t pt-4 font-mono text-[11px]"
        style={{
          borderColor: 'var(--border-subtle)',
          color: 'var(--ink-faint)',
        }}
      >
        <span>RESERVED ROUTE: {exp.route}</span>
        <span>INCOMING ({exp.targetPhase.toUpperCase()})</span>
      </div>
    </article>
  );
}

export function LabPage() {
  useDocumentMeta({
    title: 'Lab',
    description:
      'Interactive experiments, algorithmic visualizations, and browser prototypes built inside the PROJECT ICARUS Lab.',
  });

  const available = getAvailableLabExperiments();
  const flagships = getFlagshipLabExperiments();
  const exploratory = getExploratoryLabExperiments();

  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)' }}>
      {/* Workspace Header */}
      <section
        className="border-b bg-swiss-grid"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <p
            className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: 'var(--accent-solar)' }}
          >
            <FlaskConical className="h-4 w-4" />
            <span>Experimental Workspace</span>
          </p>

          <div className="mt-3 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1
                className="font-[var(--font-display)] text-4xl font-bold tracking-[-0.04em] sm:text-5xl lg:text-6xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                The Lab
              </h1>
              <p
                className="mt-4 max-w-[62ch] text-[16px] leading-[1.75]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                A dedicated technical workspace for standalone interactive
                experiments across strategic problem-solving, computer science
                visualizations, and lightweight browser mechanics.
              </p>
            </div>

            <div
              className="border px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em]"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-muted)',
              }}
            >
              LIVE MODULES:{' '}
              <span
                className="font-semibold"
                style={{ color: 'var(--ink-primary)' }}
              >
                {available.length}
              </span>{' '}
              · PLANNED:{' '}
              <span
                className="font-semibold"
                style={{ color: 'var(--ink-primary)' }}
              >
                {flagships.length + exploratory.length}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Honest Availability Notice */}
      <section
        className="border-b"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-inset)',
        }}
      >
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          <div
            className="flex flex-col justify-between gap-4 border p-6 sm:flex-row sm:items-center"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <div>
              <p
                className="text-[12px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent-solar)' }}
              >
                Availability Status
              </p>
              <p
                className="mt-1 text-[15px] leading-[1.65]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {available.length === 0
                  ? 'No interactive Lab experiments are live yet. The workspace architecture and experiment registry are initialized below; flagship interactive modules will ship individually in upcoming updates.'
                  : `${available.length} interactive modules are ready to launch.`}
              </p>
            </div>
            <span
              className="shrink-0 border px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em]"
              style={{
                borderColor: 'var(--border-default)',
                color: 'var(--ink-muted)',
              }}
            >
              FOUNDATION READY
            </span>
          </div>
        </div>
      </section>

      {/* Flagship Priority Experiments */}
      <section
        className="border-b"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-2xl">
            <p
              className="text-[12.5px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: 'var(--accent-solar)' }}
            >
              Initial Priorities
            </p>
            <h2
              className="mt-2.5 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              Flagship Experiments
            </h2>
            <p
              className="mt-3 text-[15px] leading-[1.7]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Each flagship experiment will be implemented, verified, and
              accessibility-tested as an independent interactive module before
              being unlocked.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {flagships.map((exp) => (
              <FlagshipExperimentCard key={exp.id} exp={exp} />
            ))}
          </div>
        </div>
      </section>

      {/* Lower-Priority Exploratory Backlog */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-2xl">
            <p
              className="text-[12.5px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Exploratory Backlog
            </p>
            <h2
              className="mt-2.5 font-[var(--font-display)] text-2xl font-bold tracking-[-0.025em] sm:text-3xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              Additional Experiment Concepts
            </h2>
            <p
              className="mt-3 text-[14.5px] leading-[1.7]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Lower-priority concepts tracked in the registry; each will be
              reassessed for practical value after flagship experiments are
              complete.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {exploratory.map((exp) => (
              <article
                key={exp.id}
                className="flex flex-col justify-between border p-6"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[12px] font-medium"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {exp.category}
                    </span>
                    <span
                      className="border px-2 py-0.5 font-mono text-[10px] uppercase"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-faint)',
                      }}
                    >
                      {exp.status}
                    </span>
                  </div>
                  <h3
                    className="mt-3 font-[var(--font-display)] text-xl font-bold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {exp.title}
                  </h3>
                  <p
                    className="mt-2 text-[14px] leading-[1.65]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {exp.summary}
                  </p>
                </div>

                <p
                  className="mt-5 border-t pt-3 font-mono text-[10.5px]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-faint)',
                  }}
                >
                  {exp.targetPhase}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
