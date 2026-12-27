import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroIcarusArtwork } from '@/components/brand/HeroIcarusArtwork';
import { IcarusFlightPreview } from '@/components/home/IcarusFlightPreview';
import { LifecycleJourney } from '@/components/home/LifecycleJourney';
import { ProjectEcosystem } from '@/components/home/ProjectEcosystem';
import { StudioDashboard } from '@/components/home/StudioDashboard';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { getFeaturedProjects } from '@/data/projects';
import { SITE_CONFIG } from '@/data/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { getJournalArticles } from '@/utils/journal';

export function HomePage() {
  useDocumentMeta({
    description: SITE_CONFIG.metadata.defaultDescription,
  });

  const featuredProjects = getFeaturedProjects();
  const flagshipProject = featuredProjects.find((p) => p.flagship);
  const secondaryProjects = featuredProjects.filter((p) => !p.flagship);
  const journalArticles = getJournalArticles();

  return (
    <div>
      {/* 1. CINEMATIC HERO — Approved Composition + Concise Studio Positioning */}
      <section
        className="relative overflow-hidden border-b"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
            <div className="relative z-10 lg:col-span-7">
              <p
                className="text-[13px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {SITE_CONFIG.classification}
              </p>

              <h1
                className="mt-6 font-[var(--font-display)] text-[clamp(2.9rem,7.2vw,6.1rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em]"
                style={{ color: 'var(--ink-primary)' }}
              >
                MY WINGS
                <br />
                DON&apos;T BURN
                <br />
                <span style={{ color: 'var(--accent-solar)' }}>ANYMORE.</span>
              </h1>

              <p
                className="mt-7 max-w-[52ch] text-[17px] leading-[1.72] sm:text-[18px]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {SITE_CONFIG.heroSupportingDescription}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#journey"
                  className="inline-flex items-center gap-3 border px-7 py-4 text-[14px] font-semibold transition-opacity hover:opacity-90"
                  style={{
                    borderColor: 'var(--ink-primary)',
                    backgroundColor: 'var(--ink-primary)',
                    color: 'var(--ink-inverse)',
                  }}
                >
                  <span>Explore the Journey</span>
                  <ArrowDown className="h-4 w-4" />
                </a>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 border px-6 py-4 text-[14px] font-medium transition-colors"
                  style={{
                    borderColor: 'var(--border-default)',
                    backgroundColor: 'transparent',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <span>About the Studio</span>
                  <ArrowRight
                    className="h-4 w-4"
                    style={{ color: 'var(--accent-solar)' }}
                  />
                </Link>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <HeroIcarusArtwork />
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE THREE WORLDS + THE SPARK GATEWAY */}
      <LifecycleJourney />

      {/* 2B. COMPACT STUDIO OVERVIEW DASHBOARD */}
      <StudioDashboard />

      {/* 3. ACTIVE & DOCUMENTED WORK */}
      <section
        className="scroll-mt-20 border-b"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-canvas)',
        }}
      >
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p
                className="text-[13px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent-solar)' }}
              >
                Selected Work
              </p>
              <h2
                className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.035em] sm:text-4xl md:text-[42px]"
                style={{ color: 'var(--ink-primary)' }}
              >
                Featured Projects
              </h2>
              <p
                className="mt-3.5 max-w-[56ch] text-[15.5px] leading-[1.7]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Active projects currently in development alongside documented
                earlier work.
              </p>
            </div>

            <Link
              to="/forge"
              className="inline-flex items-center gap-2 text-[14px] font-medium transition-opacity hover:opacity-80"
              style={{ color: 'var(--ink-primary)' }}
            >
              <span>Enter The Forge</span>
              <ArrowUpRight
                className="h-4 w-4"
                style={{ color: 'var(--accent-solar)' }}
              />
            </Link>
          </div>

          <div className="mt-12 space-y-6">
            {flagshipProject && (
              <ProjectCard project={flagshipProject} variant="flagship" />
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {secondaryProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="standard"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. VERIFIED PROJECT ECOSYSTEM */}
      <ProjectEcosystem />

      {/* 5. STUDIO JOURNAL */}
      <section
        className="scroll-mt-20 border-b"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-canvas)',
        }}
      >
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p
                className="text-[13px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent-solar)' }}
              >
                Studio Publication
              </p>
              <h2
                className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.035em] sm:text-4xl md:text-[42px]"
                style={{ color: 'var(--ink-primary)' }}
              >
                Studio Journal
              </h2>
              <p
                className="mt-3.5 max-w-[56ch] text-[15.5px] leading-[1.7]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Editorial notes, development articles, and technical
                explorations from PROJECT ICARUS.
              </p>
            </div>

            <Link
              to="/journal"
              className="inline-flex items-center gap-2 text-[14px] font-medium transition-opacity hover:opacity-80"
              style={{ color: 'var(--ink-primary)' }}
            >
              <span>{journalArticles.length > 0 ? 'View All Articles' : 'Open Studio Journal'}</span>
              <ArrowUpRight
                className="h-4 w-4"
                style={{ color: 'var(--accent-solar)' }}
              />
            </Link>
          </div>

          {journalArticles.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {journalArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col justify-between border p-7"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="text-[12px] font-semibold uppercase tracking-[0.12em]"
                        style={{ color: 'var(--accent-solar)' }}
                      >
                        {article.category}
                      </span>
                      {article.draft && (
                        <span
                          className="border px-2 py-0.5 font-mono text-[10px] uppercase"
                          style={{
                            borderColor: 'var(--border-default)',
                            color: 'var(--ink-muted)',
                          }}
                        >
                          Draft
                        </span>
                      )}
                    </div>

                    <h3
                      className="mt-4 font-[var(--font-display)] text-xl font-bold tracking-[-0.025em]"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      <Link
                        to={`/journal/${article.slug}`}
                        className="hover:underline"
                      >
                        {article.title}
                      </Link>
                    </h3>

                    <p
                      className="mt-3 text-[14.5px] leading-[1.68]"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {article.summary}
                    </p>
                  </div>

                  <div
                    className="mt-6 flex items-center justify-end border-t pt-4 text-[13px]"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <Link
                      to={`/journal/${article.slug}`}
                      className="inline-flex items-center gap-1.5 font-semibold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      <span>Read Article</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        style={{ color: 'var(--accent-solar)' }}
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div
              className="mt-12 flex flex-col justify-between gap-6 border p-7 sm:flex-row sm:items-center sm:p-9"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div className="max-w-2xl">
                <p
                  className="font-mono text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: 'var(--accent-solar)' }}
                >
                  PUBLICATION STATUS
                </p>
                <h3
                  className="mt-2 font-[var(--font-display)] text-xl font-bold tracking-[-0.025em] sm:text-2xl"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Initial articles in preparation.
                </h3>
                <p
                  className="mt-2 text-[14.5px] leading-[1.7]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  Introductory studio notes, development updates, and technical
                  articles will appear here as they are approved for public
                  release.
                </p>
              </div>

              <Link
                to="/journal"
                className="inline-flex shrink-0 items-center gap-2 border px-5 py-3 text-[13.5px] font-semibold transition-colors"
                style={{
                  borderColor: 'var(--border-default)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--ink-primary)',
                }}
              >
                <span>Visit Journal</span>
                <ArrowRight
                  className="h-4 w-4"
                  style={{ color: 'var(--accent-solar)' }}
                />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 6. ICARUS FLIGHT ROADMAP PREVIEW */}
      <IcarusFlightPreview />
    </div>
  );
}
