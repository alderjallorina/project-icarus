import { ArrowLeft, Compass } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { IcarusFigure } from '@/components/brand/IcarusFigure';
import { PROJECTS } from '@/data/projects';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Even Icarus Loses His Way',
    description: 'The requested path does not exist on PROJECT ICARUS.',
  });

  const navigate = useNavigate();

  const openRandom = () => {
    const pick = PROJECTS[Math.floor(Math.random() * PROJECTS.length)];
    if (pick) navigate(`/projects/${pick.slug}`);
  };

  return (
    <section className="bg-swiss-grid">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div
          className="grid grid-cols-1 items-center gap-10 border p-8 sm:p-12 lg:grid-cols-12"
          style={{
            borderColor: 'var(--border-default)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <div className="flex justify-center lg:col-span-5">
            <IcarusFigure className="h-52 w-64" />
          </div>

          <div className="lg:col-span-7">
            <p
              className="font-mono text-[11px] font-medium uppercase tracking-[0.2em]"
              style={{ color: 'var(--accent-solar)' }}
            >
              ERROR 404 // OFF COURSE
            </p>

            <h1
              className="mt-4 font-[var(--font-display)] text-4xl font-bold uppercase tracking-[-0.04em] sm:text-5xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              EVEN ICARUS LOSES HIS WAY.
            </h1>

            <p
              className="mt-4 max-w-[50ch] text-[15.5px] leading-[1.7]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              The route you requested does not match an active venture, dossier,
              or page in the PROJECT ICARUS archive. Recalibrate and return to
              base.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 border px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
                style={{
                  borderColor: 'var(--ink-primary)',
                  backgroundColor: 'var(--ink-primary)',
                  color: 'var(--ink-inverse)',
                }}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return Home</span>
              </Link>

              <button
                type="button"
                onClick={openRandom}
                className="inline-flex items-center gap-2 border px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] cursor-pointer"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--ink-primary)',
                }}
              >
                <Compass
                  className="h-3.5 w-3.5"
                  style={{ color: 'var(--accent-solar)' }}
                />
                <span>Random Discovery</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
