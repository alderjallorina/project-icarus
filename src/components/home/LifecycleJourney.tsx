import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpaceIcon } from '@/components/ui/SpaceIcon';
import { getSpaceCounts } from '@/data/projects';
import { SITE_CONFIG } from '@/data/site';
import type { LifecycleStageId } from '@/types/content';

interface GatewayConfig {
  id: LifecycleStageId;
  to: string;
  chapter: string;
  title: string;
  statement: string;
  image: string;
  imageAlt: string;
  accent: string;
  overlay: string;
  objectPos: string;
  countText: (count: number) => string;
}

const GATEWAYS: GatewayConfig[] = [
  {
    id: 'fall',
    to: '/fall',
    chapter: 'Chapter I · The Abyss',
    title: 'THE FALL',
    statement: 'Discontinued projects and practical lessons.',
    image: 'assets/worlds/world-fall.jpg',
    imageAlt:
      'Dark basalt subterranean abyss lit by distant pale light with broken dark feathers on stone',
    accent: '#C4CAD4',
    overlay:
      'linear-gradient(to bottom, rgba(8, 9, 11, 0.62) 0%, rgba(8, 9, 11, 0.14) 28%, rgba(8, 9, 11, 0.36) 58%, rgba(8, 9, 11, 0.92) 88%)',
    objectPos: 'object-center grayscale',
    countText: (n) => `${n} Discontinued`,
  },
  {
    id: 'forge',
    to: '/forge',
    chapter: 'Chapter II · The Workshop',
    title: 'THE FORGE',
    statement: 'Active engineering and game development.',
    image: 'assets/worlds/world-forge.jpg',
    imageAlt:
      'Ancient subterranean stone workshop with glowing amber furnace flames, iron anvil, and unfinished metallic wings',
    accent: '#E5A93C',
    overlay:
      'linear-gradient(to top, rgba(13, 10, 7, 0.9) 12%, rgba(15, 11, 7, 0.34) 54%, rgba(12, 9, 6, 0.14) 100%)',
    objectPos: 'object-[78%_center]',
    countText: (n) => `${n} In Development`,
  },
  {
    id: 'ascension',
    to: '/ascension',
    chapter: 'Chapter III · The Summit',
    title: 'THE ASCENSION',
    statement: 'Completed and publicly released products.',
    image: 'assets/worlds/world-ascension.jpg',
    imageAlt:
      'Expansive golden sky above layered clouds with a distant soaring winged silhouette and rising feathers',
    accent: '#F3D693',
    overlay:
      'linear-gradient(to bottom, rgba(14, 12, 9, 0.58) 0%, rgba(16, 14, 10, 0.12) 28%, rgba(16, 13, 9, 0.36) 58%, rgba(14, 12, 9, 0.9) 88%)',
    objectPos: 'object-[70%_center]',
    countText: (n) => (n === 0 ? 'No Released Projects' : `${n} Released`),
  },
];

/**
 * Primary Three Worlds visual gateways + distinct secondary gateway to The Spark.
 */
export function LifecycleJourney() {
  const counts = getSpaceCounts();
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section
      id="journey"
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
            The Journey
          </p>
          <h2
            className="mt-3 font-[var(--font-display)] text-4xl font-bold uppercase tracking-[-0.04em] sm:text-5xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            {SITE_CONFIG.journeyHeadline}
          </h2>
          <p
            className="mt-4 max-w-[56ch] text-[16px] leading-[1.7]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            Select a stage to enter its dedicated environment—from retired
            experiments and active development to released work.
          </p>
        </div>

        {/* Three Primary Stage Gateways */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {GATEWAYS.map((gw) => {
            const count = counts[gw.id];

            return (
              <Link
                key={gw.id}
                to={gw.to}
                className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden border transition-all duration-500 sm:min-h-[460px]"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: '#0A0A0C',
                }}
              >
                <img
                  src={`${baseUrl}${gw.image}`}
                  alt={gw.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] group-focus-visible:scale-[1.05] ${gw.objectPos}`}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: gw.overlay }}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  style={{ backgroundColor: gw.accent }}
                />

                <div className="relative z-10 flex items-center justify-between gap-2 p-6 sm:p-7">
                  <span
                    className="inline-flex items-center gap-2 whitespace-nowrap text-[11.5px] font-semibold uppercase tracking-[0.1em]"
                    style={{ color: gw.accent }}
                  >
                    <SpaceIcon space={gw.id} className="h-3.5 w-3.5" />
                    <span>{gw.chapter}</span>
                  </span>
                  <span className="shrink-0 whitespace-nowrap border border-white/25 bg-black/72 px-2.5 py-1 text-[11px] font-medium text-[#F5F5F5]">
                    {gw.countText(count)}
                  </span>
                </div>

                <div className="relative z-10 p-6 pt-16 sm:p-7">
                  <h3 className="font-[var(--font-display)] text-3xl font-bold uppercase tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl">
                    {gw.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#D8DCE3]">
                    {gw.statement}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#F5F5F5]">
                    <span>
                      Enter{' '}
                      {gw.id === 'fall'
                        ? 'The Fall'
                        : gw.id === 'forge'
                          ? 'The Forge'
                          : 'The Ascension'}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: gw.accent }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Distinct Secondary Gateway: The Spark (Idea Repository) */}
        <Link
          to="/spark"
          className="group relative mt-6 grid grid-cols-1 items-center overflow-hidden border transition-colors md:grid-cols-12"
          style={{
            borderColor: 'var(--border-default)',
            backgroundColor: '#0C0C0E',
          }}
        >
          <img
            src={`${baseUrl}assets/worlds/world-spark.jpg`}
            alt="Dark architectural chamber with a sleek drafting table and a single floating golden spark"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-75 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(10, 10, 12, 0.92) 0%, rgba(10, 10, 12, 0.72) 55%, rgba(10, 10, 12, 0.35) 100%)',
            }}
          />

          <div className="relative z-10 p-7 sm:p-8 md:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#E5A93C]">
                <SpaceIcon space="spark" className="h-3.5 w-3.5" />
                <span>Ideas &amp; Concepts</span>
              </span>
              <span className="border border-white/20 bg-black/50 px-2.5 py-0.5 text-[11px] font-medium text-[#E5E7EB]">
                {counts.spark} Concepts
              </span>
            </div>

            <h3 className="mt-2.5 font-[var(--font-display)] text-2xl font-bold uppercase tracking-[-0.03em] text-[#F5F5F5] sm:text-3xl">
              THE SPARK
            </h3>
            <p className="mt-2 max-w-[54ch] text-[15px] leading-[1.6] text-[#D0D4DC]">
              {SITE_CONFIG.sparkGatewayCopy} Separate from active development in
              The Forge.
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-start px-7 pb-7 md:col-span-4 md:justify-end md:p-8">
            <span className="inline-flex items-center gap-2 border border-white/25 bg-black/72 px-5 py-3 text-[13.5px] font-semibold text-[#F5F5F5] transition-colors group-hover:border-[#E5A93C]">
              <span>Enter The Spark</span>
              <ArrowRight className="h-4 w-4 text-[#E5A93C] transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
