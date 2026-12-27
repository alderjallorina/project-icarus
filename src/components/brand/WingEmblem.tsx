import { cn } from '@/utils/cn';

export type MonogramTreatment = 'theme' | 'silver' | 'gold' | 'monochrome';

interface IcarusMonogramProps {
  treatment?: MonogramTreatment;
  size?: number;
  className?: string;
}

function getColors(treatment: MonogramTreatment) {
  switch (treatment) {
    case 'silver':
      return {
        primary: '#E4E9F0',
        secondary: '#949FB0',
        solar: '#E5A93C',
      };
    case 'gold':
      return {
        primary: '#C48417',
        secondary: '#875A12',
        solar: '#D4941F',
      };
    case 'monochrome':
      return {
        primary: 'currentColor',
        secondary: 'currentColor',
        solar: 'currentColor',
      };
    case 'theme':
    default:
      return {
        primary: 'var(--wing-primary)',
        secondary: 'var(--wing-secondary)',
        solar: 'var(--accent-solar)',
      };
  }
}

/**
 * Official PROJECT ICARUS Logo — Direction B: Icarus Monogram.
 * Architectural 'I' pillar integrated with a single poised wing facet and minimal solar point.
 * No enclosing decorative square frame.
 */
export function WingEmblem({
  treatment = 'theme',
  size = 28,
  className,
}: IcarusMonogramProps) {
  const c = getColors(treatment);
  const secondaryOpacity = treatment === 'monochrome' ? 0.6 : 1;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn('shrink-0', className)}
    >
      {/* Architectural 'I' vertical stem with diagonal top bevel */}
      <path d="M16 17 L24 12 V52 H16 Z" fill={c.primary} />
      {/* Primary sweeping wing facet */}
      <path
        d="M28 29 C35 20 44 15 54 13 C49 24 41 32 28 38 Z"
        fill={c.primary}
      />
      {/* Secondary lower wing facet */}
      <path
        d="M28 42 C35 37 42 34 49 33 C44 40 37 45 28 48 Z"
        fill={c.secondary}
        fillOpacity={secondaryOpacity}
      />
      {/* Minimal solar point */}
      <circle cx="20" cy="7.5" r="2.5" fill={c.solar} />
    </svg>
  );
}
