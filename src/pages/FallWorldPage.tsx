import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpaceIcon } from '@/components/ui/SpaceIcon';
import { WorldEnvironment } from '@/components/worlds/WorldEnvironment';
import { WorldJourneyNav } from '@/components/worlds/WorldJourneyNav';
import { getProjectBySlug, getProjectsBySpace } from '@/data/projects';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export function FallWorldPage() {
  useDocumentMeta({
    title: 'Chapter I: The Fall — Discontinued Projects',
    description:
      'Discontinued projects, retired concepts, and practical takeaways documented openly at PROJECT ICARUS.',
  });

  const fallProjects = getProjectsBySpace('fall');

  return (
    <WorldEnvironment world="fall">
      {/* Chapter Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
        <WorldJourneyNav current="fall" />

        <div className="mt-12 max-w-3xl sm:mt-16">
          <p className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#C2C9D4]">
            <SpaceIcon space="fall" />
            <span>Chapter I · The Abyss</span>
          </p>
          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(3rem,8vw,6rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em] text-[#F5F5F5]">
            THE FALL
          </h1>
          <p className="mt-5 text-xl font-medium text-[#E0E4EC] sm:text-2xl">
            Every failure leaves a lesson.
          </p>
          <p className="mt-4 max-w-[58ch] text-[15.5px] leading-[1.75] text-[#C4CAD4]">
            A transparent record of discontinued projects and retired concepts—whether
            concluded after lost development work, shifting priorities, or
            practical assessments of viability.
          </p>
        </div>
      </section>

      {/* Discontinued Projects */}
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="grid grid-cols-1 gap-7">
          {fallProjects.map((project) => {
            const related = project.relations?.[0]
              ? getProjectBySlug(project.relations[0].targetSlug)
              : undefined;

            return (
              <article
                key={project.id}
                className="border border-white/16 bg-[#0B0C10]/64 p-7 backdrop-blur-md sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <span className="text-[12px] font-medium text-[#B0B7C3]">
                      {project.category}
                      {project.period ? ` · ${project.period}` : ''}
                    </span>
                    <h2 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-3xl">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="hover:underline"
                      >
                        {project.title}
                      </Link>
                    </h2>
                  </div>

                  <span className="border border-white/20 bg-white/5 px-3 py-1 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#D4DAE3]">
                    {project.status}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    <p className="text-[15.5px] leading-[1.72] text-[#E0E4EC]">
                      {project.summary}
                    </p>

                    {project.discontinuedReason && (
                      <div className="border-l-2 border-white/25 pl-4">
                        <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#AEB6C2]">
                          Why Discontinued
                        </p>
                        <p className="mt-1 text-[14.5px] leading-[1.65] text-[#C8CFD9]">
                          {project.discontinuedReason}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4 lg:col-span-5">
                    {project.lessonsLearned && project.lessonsLearned.length > 0 ? (
                      <div className="border border-white/12 bg-black/40 p-5">
                        <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#D4DAE3]">
                          Practical Takeaways
                        </h3>
                        <ul className="mt-3 space-y-2.5">
                          {project.lessonsLearned.map((lesson) => (
                            <li
                              key={lesson}
                              className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-[#C4CBD6]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#AEB6C2]"
                              />
                              <span>{lesson}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      project.highlights &&
                      project.highlights.length > 0 && (
                        <div className="border border-white/12 bg-black/40 p-5">
                          <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#D4DAE3]">
                            {project.highlightsLabel || 'Concept Scope'}
                          </h3>
                          <ul className="mt-3 space-y-2">
                            {project.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-[#C4CBD6]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#AEB6C2]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )
                    )}

                    {related && (
                      <Link
                        to={`/projects/${related.slug}`}
                        className="group flex items-center justify-between border border-[#E5A93C]/40 bg-[#E5A93C]/10 p-4 transition-colors hover:border-[#E5A93C]/70"
                      >
                        <div>
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5A93C]">
                            Active Successor in The Forge
                          </span>
                          <span className="mt-0.5 block font-[var(--font-display)] text-lg font-bold text-[#F5F5F5]">
                            {related.title}
                          </span>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[#E5A93C]" />
                      </Link>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-end border-t border-white/10 pt-4">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#F5F5F5] hover:underline"
                  >
                    <span>Project Details</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C4CAD4]" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Exit Narrative -> Chapter II: The Forge */}
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8 sm:pb-32">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-white/15 pt-14 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#B8C0CC]">
              Next Stage
            </p>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl">
              The fall was never the end.
            </h2>
            <p className="mt-3 max-w-[48ch] text-[15.5px] leading-[1.7] text-[#C0C6D0]">
              Continue to The Forge to view projects currently in active
              development.
            </p>
          </div>

          <Link
            to="/forge"
            className="inline-flex items-center gap-3 border border-[#E5A93C] bg-[#E5A93C] px-7 py-4 text-[14px] font-semibold text-[#09090B] transition-opacity hover:opacity-90"
          >
            <span>Continue to The Forge</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </WorldEnvironment>
  );
}
