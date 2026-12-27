import { Link } from 'react-router-dom';
import type { ProjectSpaceId } from '@/types/content';

interface WorldJourneyNavProps {
  current: ProjectSpaceId;
  lightSurface?: boolean;
}

const CHAPTERS: Array<{
  id: ProjectSpaceId;
  to: string;
  prefix?: string;
  label: string;
}> = [
  { id: 'fall', to: '/fall', prefix: 'I.', label: 'The Fall' },
  { id: 'forge', to: '/forge', prefix: 'II.', label: 'The Forge' },
  { id: 'ascension', to: '/ascension', prefix: 'III.', label: 'The Ascension' },
];

/**
 * Non-linear chapter switcher across The Three Worlds, with direct access to The Spark.
 */
export function WorldJourneyNav({
  current,
  lightSurface = false,
}: WorldJourneyNavProps) {
  const borderClass = lightSurface
    ? 'border-[#141210]/15 bg-[#F5F1E8]/72'
    : 'border-white/15 bg-black/48';

  return (
    <nav
      aria-label="The Journey and The Spark navigation"
      className={`inline-flex flex-wrap items-center gap-1 border p-1.5 backdrop-blur-md ${borderClass}`}
    >
      {CHAPTERS.map((ch) => {
        const active = ch.id === current;
        return (
          <Link
            key={ch.id}
            to={ch.to}
            aria-current={active ? 'page' : undefined}
            className={`px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
              active
                ? lightSurface
                  ? 'bg-[#141210] text-[#F5F1E8]'
                  : 'bg-[#F5F5F5] text-[#09090B]'
                : lightSurface
                  ? 'text-[#3F3B34] hover:text-[#141210]'
                  : 'text-[#C8CDD6] hover:text-white'
            }`}
          >
            {ch.prefix && <span className="mr-1.5 opacity-70">{ch.prefix}</span>}
            {ch.label}
          </Link>
        );
      })}

      <Link
        to="/spark"
        aria-current={current === 'spark' ? 'page' : undefined}
        className={`ml-1 border-l px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
          current === 'spark'
            ? lightSurface
              ? 'border-[#141210]/15 bg-[#141210] text-[#F5F1E8]'
              : 'border-white/15 bg-[#E5A93C] text-[#09090B]'
            : lightSurface
              ? 'border-[#141210]/15 text-[#5D574C] hover:text-[#141210]'
              : 'border-white/15 text-[#D8B470] hover:text-white'
        }`}
      >
        The Spark
      </Link>
    </nav>
  );
}
