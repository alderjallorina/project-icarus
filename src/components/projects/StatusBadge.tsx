import { SpaceIcon } from '@/components/ui/SpaceIcon';
import type { ProjectSpaceId, ProjectStatus } from '@/types/content';
import { cn } from '@/utils/cn';

interface StatusBadgeProps {
  status: ProjectStatus;
  note?: string;
  className?: string;
}

export function StatusBadge({ status, note, className }: StatusBadgeProps) {
  const dotColor =
    status === 'In Development'
      ? 'var(--accent-solar)'
      : status === 'Released'
        ? 'var(--accent-solar-strong)'
        : status === 'Concept'
          ? 'var(--ink-primary)'
          : 'var(--ink-muted)';

  const pulse = status === 'In Development';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em]',
        className,
      )}
      style={{
        borderColor: 'var(--border-default)',
        backgroundColor: 'var(--bg-inset)',
        color: 'var(--ink-secondary)',
      }}
    >
      <span
        aria-hidden="true"
        className={cn(
          'inline-block h-1.5 w-1.5 shrink-0',
          pulse && 'animate-status-pulse',
        )}
        style={{ backgroundColor: dotColor }}
      />
      <span>{note ? `${status} · ${note}` : status}</span>
    </span>
  );
}

interface SpaceBadgeProps {
  space: ProjectSpaceId;
  className?: string;
}

const SPACE_LABELS: Record<ProjectSpaceId, string> = {
  fall: 'The Fall',
  forge: 'The Forge',
  ascension: 'The Ascension',
  spark: 'The Spark',
};

export function SpaceBadge({ space, className }: SpaceBadgeProps) {
  const accent =
    space === 'fall'
      ? 'var(--stage-fall-accent)'
      : space === 'forge' || space === 'spark'
        ? 'var(--stage-forge-accent)'
        : 'var(--stage-ascension-accent)';

  const border =
    space === 'fall'
      ? 'var(--stage-fall-border)'
      : space === 'forge' || space === 'spark'
        ? 'var(--stage-forge-border)'
        : 'var(--stage-ascension-border)';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em]',
        className,
      )}
      style={{
        borderColor: border,
        color: accent,
        backgroundColor: 'var(--bg-canvas)',
      }}
    >
      <SpaceIcon space={space} className="h-3 w-3" />
      <span>{SPACE_LABELS[space]}</span>
    </span>
  );
}
