import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5 border-b pb-8 md:flex-row md:items-end md:justify-between',
        className,
      )}
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-2xl">
        <p
          className="font-mono text-[11px] font-medium uppercase tracking-[0.18em]"
          style={{ color: 'var(--ink-muted)' }}
        >
          <span style={{ color: 'var(--accent-solar)' }}>{index}</span>
          <span className="mx-2" style={{ color: 'var(--border-strong)' }}>
            /
          </span>
          {eyebrow}
        </p>
        <h2
          className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.035em] sm:text-4xl md:text-[42px] md:leading-[1.05]"
          style={{ color: 'var(--ink-primary)' }}
        >
          {title}
        </h2>
        {description && (
          <p
            className="mt-3.5 max-w-[60ch] text-[15px] leading-[1.65]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {description}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
