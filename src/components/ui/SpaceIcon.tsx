import { Feather, Flame, Sparkles, Sun } from 'lucide-react';
import type { ProjectSpaceId } from '@/types/content';
import { cn } from '@/utils/cn';

interface SpaceIconProps {
  space: ProjectSpaceId;
  className?: string;
}

/**
 * Consistent stage-specific icon system across worlds, navigation, and metadata:
 * - The Fall: Feather
 * - The Forge: Flame
 * - The Ascension: Sun
 * - The Spark: Sparkles
 */
export function SpaceIcon({ space, className }: SpaceIconProps) {
  const baseClass = cn('h-4 w-4 shrink-0', className);

  switch (space) {
    case 'fall':
      return <Feather aria-hidden="true" strokeWidth={1.85} className={baseClass} />;
    case 'forge':
      return <Flame aria-hidden="true" strokeWidth={1.85} className={baseClass} />;
    case 'ascension':
      return <Sun aria-hidden="true" strokeWidth={1.85} className={baseClass} />;
    case 'spark':
      return <Sparkles aria-hidden="true" strokeWidth={1.85} className={baseClass} />;
  }
}
