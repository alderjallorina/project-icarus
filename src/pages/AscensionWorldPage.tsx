import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IcarusFigure } from '@/components/brand/IcarusFigure';
import { SpaceIcon } from '@/components/ui/SpaceIcon';
import { WorldEnvironment } from '@/components/worlds/WorldEnvironment';
import { WorldJourneyNav } from '@/components/worlds/WorldJourneyNav';
import { useTheme } from '@/context/ThemeContext';
import { getProjectsBySpace } from '@/data/projects';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export function AscensionWorldPage() {
  useDocumentMeta({
    title: 'Chapter III: The Ascension — Released Projects',
    description:
      'Completed and publicly released projects from PROJECT ICARUS.',
  });

  const { theme } = useTheme();
  const isDay = theme === 'day';
  const releasedProjects = getProjectsBySpace('ascension');

  const headingColor = isDay ? 'text-[#141210]' : 'text-[#F5F5F5]';
  const bodyColor = isDay ? 'text-[#3B362E]' : 'text-[#D6DCE6]';
  const mutedColor = isDay ? 'text-[#665C4E]' : 'text-[#A6B0C0]';
  const accentColor = isDay ? 'text-[#9A650B]' : 'text-[#F1D48F]';
  const panelStyle = isDay
    ? 'border-[#141210]/15 bg-[#FAF6EE]/80'
    : 'border-white/18 bg-[#0C1220]/66';

  return (
    <WorldEnvironment world="ascension">
      {/* Chapter Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
        <WorldJourneyNav current="ascension" lightSurface={isDay} />

        <div className="mt-12 max-w-3xl sm:mt-16">
          <p
            className={`inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] ${accentColor}`}
          >
            <SpaceIcon space="ascension" />
            <span>Chapter III · The Summit</span>
          </p>
          <h1
            className={`mt-4 font-[var(--font-display)] text-[clamp(3rem,8vw,6rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em] ${headingColor}`}
          >
            THE ASCENSION
          </h1>
          <p className={`mt-5 text-xl font-medium sm:text-2xl ${accentColor}`}>
            My wings don&apos;t burn anymore.
          </p>
          <p className={`mt-4 max-w-[58ch] text-[15.5px] leading-[1.75] ${bodyColor}`}>
            Dedicated to completed, publicly released products and verified
            studio launches.
          </p>
        </div>
      </section>

      {/* Professional Empty State (Section 7) */}
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        {releasedProjects.length === 0 ? (
          <div
            className={`grid grid-cols-1 items-center gap-10 border p-8 backdrop-blur-md sm:p-12 lg:grid-cols-12 ${panelStyle}`}
          >
            <div className="flex justify-center lg:col-span-5">
              <IcarusFigure
                wingStyle={isDay ? 'gold' : 'silver'}
                className="h-48 w-60 sm:h-56 sm:w-68"
              />
            </div>

            <div className="lg:col-span-7">
              <p
                className={`text-[12px] font-semibold uppercase tracking-[0.16em] ${accentColor}`}
              >
                Release Status
              </p>
              <h2
                className={`mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] sm:text-4xl ${headingColor}`}
              >
                No released projects yet.
              </h2>
              <p className={`mt-4 max-w-[52ch] text-[15.5px] leading-[1.75] ${bodyColor}`}>
                Active studio work is currently underway in The Forge. Projects
                will be listed here only once they are completed and publicly
                available.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/forge"
                  className={`inline-flex items-center gap-2.5 border px-6 py-3.5 text-[14px] font-semibold transition-opacity hover:opacity-90 ${
                    isDay
                      ? 'border-[#141210] bg-[#141210] text-[#F5F1E8]'
                      : 'border-[#F5F5F5] bg-[#F5F5F5] text-[#09090B]'
                  }`}
                >
                  <span>View Active Projects in The Forge</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/spark"
                  className={`inline-flex items-center gap-2 border px-5 py-3.5 text-[14px] font-medium transition-colors ${
                    isDay
                      ? 'border-[#141210]/25 text-[#141210] hover:border-[#141210]/55'
                      : 'border-white/25 text-[#F5F5F5] hover:border-white/55'
                  }`}
                >
                  <span>Browse Ideas in The Spark</span>
                </Link>
              </div>
            </div>
          </div>
        ) : null}
      </section>

      {/* Footer Continuation */}
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-14 sm:px-8 sm:pb-32">
        <div
          className={`flex flex-col items-start justify-between gap-8 border-t pt-14 md:flex-row md:items-end ${
            isDay ? 'border-[#141210]/15' : 'border-white/15'
          }`}
        >
          <div>
            <p
              className={`text-[12px] font-semibold uppercase tracking-[0.16em] ${mutedColor}`}
            >
              PROJECT ICARUS
            </p>
            <h2
              className={`mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] sm:text-4xl ${headingColor}`}
            >
              Continue exploring the studio.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/"
              className={`inline-flex items-center gap-2.5 border px-6 py-4 text-[14px] font-semibold transition-opacity hover:opacity-90 ${
                isDay
                  ? 'border-[#141210] bg-[#141210] text-[#F5F1E8]'
                  : 'border-[#E5A93C] bg-[#E5A93C] text-[#09090B]'
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
            </Link>

            <Link
              to="/about"
              className={`inline-flex items-center gap-2 border px-5 py-4 text-[14px] font-medium ${
                isDay
                  ? 'border-[#141210]/25 text-[#141210]'
                  : 'border-white/25 text-[#F5F5F5]'
              }`}
            >
              <span>About the Studio</span>
            </Link>
          </div>
        </div>
      </section>
    </WorldEnvironment>
  );
}
