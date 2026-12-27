import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProjectSchematic } from '@/components/projects/ProjectSchematic';
import { SpaceBadge, StatusBadge } from '@/components/projects/StatusBadge';
import { WorldEnvironment } from '@/components/worlds/WorldEnvironment';
import { useTheme } from '@/context/ThemeContext';
import { getProjectBySlug, getProjectsBySpace } from '@/data/projects';
import { SPACE_META } from '@/data/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const { theme } = useTheme();

  useDocumentMeta({
    title: project ? project.title : 'Route Not Found',
    description: project?.summary,
  });

  if (!project) {
    return <NotFoundPage />;
  }

  const spaceMeta = SPACE_META[project.space];
  const siblingProjects = getProjectsBySpace(project.space).filter(
    (item) => item.slug !== project.slug,
  );

  const isLightSurface = project.space === 'ascension' && theme === 'day';
  const cardBg = isLightSurface
    ? 'border-[#141210]/15 bg-[#FAF6EE]/85 text-[#141210]'
    : 'border-white/15 bg-[#0C0D11]/78 text-[#F5F5F5]';
  const subCardBg = isLightSurface
    ? 'border-[#141210]/12 bg-[#F2ECE0]/80'
    : 'border-white/12 bg-black/45';
  const mutedText = isLightSurface ? 'text-[#5D574C]' : 'text-[#A8B0BC]';
  const bodyText = isLightSurface ? 'text-[#2F2B25]' : 'text-[#D6DBE3]';

  const accentColor =
    project.space === 'fall'
      ? '#C2C9D4'
      : project.space === 'ascension'
        ? '#F1D48F'
        : '#E5A93C';

  return (
    <WorldEnvironment world={project.space} detailMode>
      {/* Header connected to associated World */}
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-10 sm:px-8 sm:pt-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to={spaceMeta.to}
            className={`inline-flex items-center gap-2 text-[13.5px] font-medium hover:underline ${mutedText}`}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to {spaceMeta.shortTitle}</span>
          </Link>

          <Link
            to="/projects"
            className={`text-[12.5px] hover:underline ${mutedText}`}
          >
            Project Archive
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <SpaceBadge space={project.space} />
          <StatusBadge
            status={project.status}
            note={project.provisionalNote ? 'Provisional' : undefined}
          />
          <span className={`text-[13px] ${mutedText}`}>
            {project.category}
          </span>
        </div>

        <h1 className="mt-5 font-[var(--font-display)] text-4xl font-bold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
          {project.title}
          {project.workingTitle && (
            <span
              className={`ml-3 align-middle font-sans text-lg font-normal ${mutedText}`}
            >
              (Working title)
            </span>
          )}
        </h1>

        {project.fullName && (
          <p className={`mt-2 text-lg italic ${mutedText}`}>
            {project.fullName}
          </p>
        )}

        <p className={`mt-4 max-w-[65ch] text-[16.5px] leading-[1.72] ${bodyText}`}>
          {project.summary}
        </p>

        {project.externalUrl && (
          <div className="mt-7">
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#F5F5F5] bg-[#F5F5F5] px-5 py-3 text-[13.5px] font-semibold text-[#09090B]"
            >
              <span>{project.externalLabel || 'Open External Link'}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Primary Overview Column */}
          <div className={`space-y-8 border p-7 backdrop-blur-md sm:p-10 lg:col-span-8 ${cardBg}`}>
            {project.schematic && (
              <ProjectSchematic
                kind={project.schematic}
                code={project.schematicCode}
                space={project.space}
                aspect="wide"
              />
            )}

            <div className="space-y-4">
              <h2
                className="text-[12px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: accentColor }}
              >
                Overview
              </h2>
              {project.overview.map((paragraph, index) => (
                <p
                  key={index}
                  className={`max-w-[65ch] text-[15.5px] leading-[1.78] ${bodyText}`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {project.discontinuedReason && (
              <div className={`border-l-2 p-5 ${subCardBg}`} style={{ borderColor: accentColor }}>
                <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em]">
                  Discontinuation Note
                </h2>
                <p className={`mt-2 text-[14.5px] leading-[1.7] ${bodyText}`}>
                  {project.discontinuedReason}
                </p>
              </div>
            )}

            {project.highlights && project.highlights.length > 0 && (
              <div className="border-t border-white/10 pt-7">
                <h2
                  className="text-[12px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: accentColor }}
                >
                  {project.highlightsLabel || 'Project Scope'}
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-3 border p-4 text-[14px] leading-[1.58] ${subCardBg} ${bodyText}`}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0"
                        style={{ backgroundColor: accentColor }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.lessonsLearned && project.lessonsLearned.length > 0 && (
              <div className="border-t border-white/10 pt-7">
                <h2
                  className="text-[12px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: accentColor }}
                >
                  Relevant Lessons
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.lessonsLearned.map((lesson) => (
                    <li
                      key={lesson}
                      className={`flex items-start gap-3 text-[14.5px] leading-[1.68] ${bodyText}`}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0"
                        style={{ backgroundColor: accentColor }}
                      />
                      <span>{lesson}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.considerations && project.considerations.length > 0 && (
              <div className="border-t border-white/10 pt-7">
                <h2
                  className="text-[12px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: accentColor }}
                >
                  Considerations
                </h2>
                <ul className="mt-3 space-y-2">
                  {project.considerations.map((note) => (
                    <li
                      key={note}
                      className={`text-[14px] leading-[1.65] ${mutedText}`}
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Metadata, Milestones & Related Projects Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className={`border p-6 backdrop-blur-md ${cardBg}`}>
              <h2
                className="text-[12px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: accentColor }}
              >
                Summary
              </h2>
              <dl className="mt-4 divide-y divide-white/10 text-[13.5px]">
                <div className="flex items-center justify-between py-3">
                  <dt className={mutedText}>Space</dt>
                  <dd className="font-semibold">
                    <Link to={spaceMeta.to} className="hover:underline">
                      {spaceMeta.shortTitle}
                    </Link>
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className={mutedText}>Status</dt>
                  <dd>{project.status}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-3">
                  <dt className={mutedText}>Category</dt>
                  <dd className="text-right">{project.category}</dd>
                </div>
                {project.platform && (
                  <div className="flex items-center justify-between py-3">
                    <dt className={mutedText}>Platform</dt>
                    <dd>{project.platform}</dd>
                  </div>
                )}
                {project.period && (
                  <div className="flex items-center justify-between py-3">
                    <dt className={mutedText}>Recorded</dt>
                    <dd>{project.period}</dd>
                  </div>
                )}
              </dl>

              {project.provisionalNote && (
                <p className={`mt-4 border-t border-white/10 pt-3 text-[12.5px] ${mutedText}`}>
                  Note: {project.provisionalNote}.
                </p>
              )}
            </div>

            {project.milestones && project.milestones.length > 0 && (
              <div className={`border p-6 backdrop-blur-md ${cardBg}`}>
                <h2
                  className="text-[12px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: accentColor }}
                >
                  Development Focus
                </h2>
                <ol className="mt-4 space-y-3.5">
                  {project.milestones.map((milestone) => (
                    <li
                      key={milestone.phase}
                      className="flex items-start gap-3 border-l border-white/20 pl-3.5"
                    >
                      <span
                        className="mt-0.5 font-mono text-[11px] font-semibold"
                        style={{
                          color:
                            milestone.state === 'active'
                              ? accentColor
                              : undefined,
                        }}
                      >
                        {milestone.phase}
                      </span>
                      <span className={`text-[13.5px] leading-[1.5] ${bodyText}`}>
                        {milestone.label}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {project.relations && project.relations.length > 0 && (
              <div className={`border p-6 backdrop-blur-md ${cardBg}`}>
                <h2
                  className="text-[12px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: accentColor }}
                >
                  Related Project
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.relations.map((rel) => {
                    const target = getProjectBySlug(rel.targetSlug);
                    if (!target) return null;
                    return (
                      <li key={rel.targetSlug}>
                        <Link
                          to={`/projects/${target.slug}`}
                          className={`group block border p-4 transition-colors hover:border-[#E5A93C]/55 ${subCardBg}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-[var(--font-display)] text-base font-bold">
                              {target.title}
                            </span>
                            <ArrowUpRight
                              className="h-4 w-4"
                              style={{ color: accentColor }}
                            />
                          </div>
                          <p className={`mt-1.5 text-[13px] ${mutedText}`}>
                            {rel.label}
                          </p>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {/* More in the same World */}
        {siblingProjects.length > 0 && (
          <div className="mt-12 border-t border-white/15 pt-10">
            <div className="flex items-center justify-between">
              <p className={`text-[12.5px] font-semibold uppercase tracking-[0.14em] ${mutedText}`}>
                More in {spaceMeta.shortTitle}
              </p>
              <Link
                to={spaceMeta.to}
                className="text-[13px] font-medium hover:underline"
              >
                Open {spaceMeta.shortTitle} →
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {siblingProjects.slice(0, 3).map((item) => (
                <Link
                  key={item.id}
                  to={`/projects/${item.slug}`}
                  className={`group flex items-center justify-between border p-5 backdrop-blur-md transition-colors hover:border-white/35 ${cardBg}`}
                >
                  <div>
                    <span className={`text-[11.5px] ${mutedText}`}>
                      {item.category}
                    </span>
                    <p className="mt-1 font-[var(--font-display)] text-lg font-bold">
                      {item.title}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0"
                    style={{ color: accentColor }}
                  />
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </WorldEnvironment>
  );
}
