import { WingEmblem } from '@/components/brand/WingEmblem';
import { cn } from '@/utils/cn';

interface IcarusMarkProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Official PROJECT ICARUS Brand Lockup (Icarus Monogram + Wordmark).
 * Clean standalone symbol without decorative box borders.
 */
export function IcarusMark({
  showWordmark = true,
  size = 'md',
  className,
}: IcarusMarkProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <WingEmblem size={size === 'sm' ? 24 : 28} />

      {showWordmark && (
        <span
          className={cn(
            'font-[var(--font-display)] font-bold uppercase leading-none',
            size === 'sm'
              ? 'text-[12px] tracking-[0.22em]'
              : 'text-[13px] tracking-[0.24em]',
          )}
          style={{ color: 'var(--ink-primary)' }}
        >
          PROJECT ICARUS
        </span>
      )}
    </span>
  );
}
