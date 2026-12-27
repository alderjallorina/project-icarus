import { Compass, Gamepad2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { IcarusFigure } from '@/components/brand/IcarusFigure';
import { PROJECTS } from '@/data/projects';

export function IcarusFlightPreview() {
  const navigate = useNavigate();

  const openRandomVenture = () => {
    const pick = PROJECTS[Math.floor(Math.random() * PROJECTS.length)];
    if (pick) {
      navigate(`/projects/${pick.slug}`);
    }
  };

  return (
    <section
      id="icarus-flight"
      className="scroll-mt-20 border-b"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-canvas)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <p
            className="text-[13px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: 'var(--accent-solar)' }}
          >
            Roadmap Feature
          </p>
          <h2
            className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.035em] sm:text-4xl md:text-[42px]"
            style={{ color: 'var(--ink-primary)' }}
          >
            Icarus Flight
          </h2>
          <p
            className="mt-3.5 max-w-[58ch] text-[15.5px] leading-[1.7]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            A planned lightweight 2D arcade mini-game built directly into the
            website with keyboard and touch controls and local high-score
            storage.
          </p>
        </div>

        <div
          className="mt-10 grid grid-cols-1 border lg:grid-cols-12"
          style={{
            borderColor: 'var(--border-default)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <div
            className="relative flex flex-col items-center justify-center border-b p-8 sm:p-12 lg:col-span-5 lg:border-b-0 lg:border-r"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-inset)',
            }}
          >
            <IcarusFigure className="my-2 h-44 w-56 sm:h-52 sm:w-64" />
            <span
              className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              PLANNED LAB EXPERIMENT
            </span>
          </div>

          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
            <div>
              <span
                className="inline-flex items-center gap-2 border px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em]"
                style={{
                  borderColor: 'var(--stage-forge-border)',
                  color: 'var(--stage-forge-accent)',
                  backgroundColor: 'var(--bg-canvas)',
                }}
              >
                <Gamepad2 className="h-3.5 w-3.5" />
                <span>PLANNED 2D WEB MINI-GAME</span>
              </span>

              <h3
                className="mt-5 font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em] sm:text-3xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                Lightweight browser arcade experience
              </h3>

              <p
                className="mt-3 max-w-[58ch] text-[15px] leading-[1.7]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Planned for a post-launch Lab update with responsive
                keyboard and touch controls, pause and restart states, and
                local-only high scores—requiring no accounts or backend
                infrastructure.
              </p>
            </div>

            <div
              className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <p
                className="max-w-[38ch] text-[13.5px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                Explore any documented project or concept at random:
              </p>

              <button
                type="button"
                onClick={openRandomVenture}
                className="inline-flex items-center gap-2.5 border px-5 py-3 text-[13.5px] font-semibold transition-opacity hover:opacity-90 cursor-pointer"
                style={{
                  borderColor: 'var(--ink-primary)',
                  backgroundColor: 'var(--ink-primary)',
                  color: 'var(--ink-inverse)',
                }}
              >
                <Compass className="h-4 w-4" />
                <span>Random Project</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
