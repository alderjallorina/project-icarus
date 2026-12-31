import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpaceIcon } from '@/components/ui/SpaceIcon';
import { WorldEnvironment } from '@/components/worlds/WorldEnvironment';
import { WorldJourneyNav } from '@/components/worlds/WorldJourneyNav';
import { getProjectBySlug, getProjectsBySpace } from '@/data/projects';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export function ForgeWorldPage() {
  useDocumentMeta({
    title: 'Chapter II: The Forge — Active Development',
    description:
      'Active development, technical prototyping, and engineering work in progress at PROJECT ICARUS.',
  });

  const forgeProjects = getProjectsBySpace('forge');

  return (
    <WorldEnvironment world="forge">
      {/* Chapter Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
        <WorldJourneyNav current="forge" />

        <div className="mt-12 max-w-3xl sm:mt-16">
          <p className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#E5A93C]">
            <SpaceIcon space="forge" />
            <span>Chapter II · The Workshop</span>
          </p>
          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(3rem,8vw,6rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em] text-[#F5F5F5]">
            THE FORGE
          </h1>
          <p className="mt-5 text-xl font-medium text-[#F1D59B] sm:text-2xl">
            Ambition refined through discipline.
          </p>
          <p className="mt-4 max-w-[58ch] text-[15.5px] leading-[1.75] text-[#D4CDC2]">
            Projects committed to active development, technical prototyping, and
            iterative refinement. Ideas under early evaluation remain separate
            in The Spark until active work begins.
          </p>
        </div>
      </section>

      {/* Active Projects */}
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="space-y-8">
          {forgeProjects.map((project) => {
            const originRel = project.relations?.[0]
              ? getProjectBySlug(project.relations[0].targetSlug)
              : undefined;

            return (
              <article
                key={project.id}
                className="border border-[#E5A93C]/30 bg-[#120D09]/70 p-7 backdrop-blur-md sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5A93C]/20 pb-6">
                  <div>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E5A93C]">
                      {project.flagship ? 'Flagship Project · ' : ''}
                      {project.category}
                    </span>
                    <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="hover:text-[#F4D084]"
                      >
                        {project.title}
                      </Link>
                    </h2>
                  </div>

                  <span className="inline-flex items-center gap-2 border border-[#E5A93C]/40 bg-[#E5A93C]/12 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#F4D084]">
                    {project.status === 'In Development' && (
                      <span className="h-1.5 w-1.5 bg-[#E5A93C] animate-status-pulse" />
                    )}
                    {project.status}
                  </span>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="space-y-5 lg:col-span-7">
                    <p className="text-[16px] leading-[1.75] text-[#ECE6DC]">
                      {project.summary}
                    </p>
                    {project.overview[1] && (
                      <p className="text-[14.5px] leading-[1.72] text-[#C8C0B4]">
                        {project.overview[1]}
                      </p>
                    )}

                    {project.highlights && project.highlights.length > 0 && (
                      <div className="pt-2">
                        <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#D8B470]">
                          {project.highlightsLabel || 'Development Scope'}
                        </h3>
                        <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {project.highlights.map((area) => (
                            <li
                              key={area}
                              className="flex items-start gap-2.5 border border-white/10 bg-black/35 p-3 text-[13.5px] leading-snug text-[#D8CFC2]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#E5A93C]"
                              />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="space-y-5 lg:col-span-5">
                    {project.milestones && project.milestones.length > 0 && (
                      <div className="border border-white/12 bg-black/45 p-6">
                        <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#E5A93C]">
                          Development Focus
                        </h3>
                        <ol className="mt-4 space-y-3.5">
                          {project.milestones.map((m) => (
                            <li
                              key={m.phase}
                              className="flex items-start gap-3 border-l border-[#E5A93C]/30 pl-3.5"
                            >
                              <span
                                className={`font-mono text-[11.5px] font-semibold ${
                                  m.state === 'active'
                                    ? 'text-[#E5A93C]'
                                    : 'text-[#8C8378]'
                                }`}
                              >
                                {m.phase}
                              </span>
                              <span className="text-[13.5px] leading-snug text-[#D8D0C4]">
                                {m.label}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {originRel && (
                      <Link
                        to={`/projects/${originRel.slug}`}
                        className="group flex items-center justify-between border border-white/15 bg-black/40 p-4 transition-colors hover:border-white/35"
                      >
                        <div>
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B8AEA2]">
                            Project Lineage (The Fall)
                          </span>
                          <span className="mt-0.5 block font-[var(--font-display)] text-base font-bold text-[#F5F5F5]">
                            Evolved from {originRel.title}
                          </span>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[#E5A93C]" />
                      </Link>
                    )}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="text-[13px] text-[#ACA296]">
                    {project.platform}
                  </span>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#F5F5F5] hover:text-[#E5A93C]"
                  >
                    <span>Full Project Overview</span>
                    <ArrowUpRight className="h-4 w-4 text-[#E5A93C]" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Exit Narrative -> Chapter III: The Ascension */}
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8 sm:pb-32">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-white/15 pt-14 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E5A93C]">
              Next Stage
            </p>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl">
              What was broken is being rebuilt.
            </h2>
            <p className="mt-3 max-w-[48ch] text-[15.5px] leading-[1.7] text-[#C8C0B5]">
              Continue to The Ascension, reserved for completed and publicly
              released work.
            </p>
          </div>

          <Link
            to="/ascension"
            className="inline-flex items-center gap-3 border border-[#F5F5F5] bg-[#F5F5F5] px-7 py-4 text-[14px] font-semibold text-[#09090B] transition-opacity hover:opacity-90"
          >
            <span>Continue to The Ascension</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </WorldEnvironment>
  );
}
