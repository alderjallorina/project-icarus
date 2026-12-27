import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpaceIcon } from '@/components/ui/SpaceIcon';
import { WorldEnvironment } from '@/components/worlds/WorldEnvironment';
import { WorldJourneyNav } from '@/components/worlds/WorldJourneyNav';
import { getProjectsBySpace } from '@/data/projects';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export function SparkWorldPage() {
  useDocumentMeta({
    title: 'The Spark — Ideas & Concepts',
    description:
      'Ideas, concepts, and potential ventures under consideration at PROJECT ICARUS—separate from active development in The Forge.',
  });

  const concepts = getProjectsBySpace('spark');

  return (
    <WorldEnvironment world="spark">
      {/* Header */}
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
        <WorldJourneyNav current="spark" />

        <div className="mt-12 max-w-3xl sm:mt-16">
          <p className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#E5A93C]">
            <SpaceIcon space="spark" />
            <span>Ideas &amp; Concepts</span>
          </p>
          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2.8rem,7.5vw,5.75rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em] text-[#F5F5F5]">
            THE SPARK
          </h1>
          <p className="mt-5 text-xl font-medium text-[#E5E2DC] sm:text-2xl">
            Ideas and concepts under consideration.
          </p>
          <p className="mt-4 max-w-[60ch] text-[15.5px] leading-[1.75] text-[#C5C2BC]">
            The Spark documents early concepts and potential ventures before
            development resources are committed. Appearance here indicates an
            area of exploration rather than active production in The Forge.
          </p>
        </div>
      </section>

      {/* Concept Directory */}
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {concepts.map((concept) => (
            <article
              key={concept.id}
              className="flex flex-col justify-between border border-white/15 bg-[#0C0C0F]/68 p-7 backdrop-blur-md transition-colors hover:border-[#E5A93C]/45 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12px] font-medium text-[#B5B2AC]">
                    {concept.category}
                  </span>
                  <span className="border border-[#E5A93C]/35 bg-[#E5A93C]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E5A93C]">
                    {concept.provisionalNote
                      ? 'Concept · Provisional'
                      : concept.status}
                  </span>
                </div>

                <h2 className="mt-4 font-[var(--font-display)] text-2xl font-bold tracking-[-0.025em] text-[#F5F5F5] sm:text-3xl">
                  <Link
                    to={`/projects/${concept.slug}`}
                    className="hover:text-[#F3CE85]"
                  >
                    {concept.title}
                  </Link>
                  {concept.workingTitle && (
                    <span className="ml-2 align-middle font-sans text-[12.5px] font-normal text-[#A8A49D]">
                      (Working title)
                    </span>
                  )}
                </h2>

                {concept.fullName && (
                  <p className="mt-1 text-[13.5px] italic text-[#B8B4AC]">
                    {concept.fullName}
                  </p>
                )}

                <p className="mt-3 text-[15px] leading-[1.7] text-[#D2CFC9]">
                  {concept.summary}
                </p>

                {concept.provisionalNote && (
                  <p className="mt-3 border-l-2 border-[#E5A93C]/50 pl-3 text-[13px] text-[#B8B2A8]">
                    {concept.provisionalNote}.
                  </p>
                )}

                {concept.highlights && concept.highlights.length > 0 && (
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#A8A49E]">
                      {concept.highlightsLabel || 'Concept Scope'}
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {concept.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#C4C0B8]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 bg-[#E5A93C]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-[12.5px] text-[#9A968F]">
                  {concept.platform || 'Exploratory Concept'}
                </span>
                <Link
                  to={`/projects/${concept.slug}`}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#F5F5F5] hover:text-[#E5A93C]"
                >
                  <span>Concept Details</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Connection to The Three Worlds */}
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8 sm:pb-32">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-white/15 pt-14 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E5A93C]">
              Active Development
            </p>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl">
              From concept to committed work.
            </h2>
            <p className="mt-3 max-w-[50ch] text-[15.5px] leading-[1.7] text-[#C4C0B8]">
              When an idea passes evaluation and enters active engineering, it
              moves from The Spark into The Forge.
            </p>
          </div>

          <Link
            to="/forge"
            className="inline-flex items-center gap-3 border border-[#E5A93C] bg-[#E5A93C] px-7 py-4 text-[14px] font-semibold text-[#09090B] transition-opacity hover:opacity-90"
          >
            <span>Explore The Forge</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </WorldEnvironment>
  );
}
