import { cn } from '@/utils/cn';

export type IcarusWingStyle = 'theme' | 'silver' | 'gold';

interface IcarusFigureProps {
  wingStyle?: IcarusWingStyle;
  showHalo?: boolean;
  className?: string;
}

/**
 * Secondary Visual Identity: Faceless Winged Icarus Silhouette.
 * Mysterious, editorial, sculptural—no visible facial identity, suitable for
 * theme transitions, reading flight indicator, 404, and upcoming Icarus Flight.
 */
export function IcarusFigure({
  wingStyle = 'theme',
  showHalo = true,
  className,
}: IcarusFigureProps) {
  const palette =
    wingStyle === 'gold'
      ? {
          wingOuter: '#E5A93C',
          wingMid: '#C8891B',
          wingInner: '#8F6012',
          body: '#181612',
          mantle: '#2C271F',
          halo: '#E5A93C',
          coreGlow: 'rgba(229, 169, 60, 0.24)',
        }
      : wingStyle === 'silver'
        ? {
            wingOuter: '#E2E7EE',
            wingMid: '#A6AFBC',
            wingInner: '#636B78',
            body: '#16171C',
            mantle: '#272A33',
            halo: '#B9C2CF',
            coreGlow: 'rgba(216, 224, 236, 0.16)',
          }
        : {
            wingOuter: 'var(--wing-primary)',
            wingMid: 'var(--wing-secondary)',
            wingInner: 'var(--border-strong)',
            body: 'var(--ink-primary)',
            mantle: 'var(--bg-elevated)',
            halo: 'var(--accent-solar)',
            coreGlow: 'var(--wing-glow)',
          };

  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      role="img"
      aria-label="Faceless winged silhouette of Icarus"
      className={cn('select-none', className)}
    >
      {/* Subtle solar/lunar meridian halo behind the figure */}
      {showHalo && (
        <g>
          <circle
            cx="140"
            cy="74"
            r="52"
            stroke={palette.halo}
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle
            cx="140"
            cy="74"
            r="34"
            fill={palette.coreGlow}
          />
          <path
            d="M84 122 A 64 64 0 0 1 196 122"
            stroke={palette.halo}
            strokeOpacity="0.4"
            strokeWidth="1"
          />
        </g>
      )}

      {/* Left Architectural Wing — 3 layered geometric pinions */}
      <g
        style={{
          transition: 'fill 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <path
          d="M126 96 L22 36 L44 59 L121 106 Z"
          fill={palette.wingOuter}
        />
        <path
          d="M123 108 L40 68 L62 88 L119 117 Z"
          fill={palette.wingMid}
        />
        <path
          d="M121 119 L66 98 L84 114 L118 128 Z"
          fill={palette.wingInner}
        />
        <path
          d="M119 130 L88 122 L100 135 L117 139 Z"
          fill={palette.wingInner}
          fillOpacity="0.65"
        />
      </g>

      {/* Right Architectural Wing — 3 layered geometric pinions */}
      <g
        style={{
          transition: 'fill 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <path
          d="M154 96 L258 36 L236 59 L159 106 Z"
          fill={palette.wingOuter}
        />
        <path
          d="M157 108 L240 68 L218 88 L161 117 Z"
          fill={palette.wingMid}
        />
        <path
          d="M159 119 L214 98 L196 114 L162 128 Z"
          fill={palette.wingInner}
        />
        <path
          d="M161 130 L192 122 L180 135 L163 139 Z"
          fill={palette.wingInner}
          fillOpacity="0.65"
        />
      </g>

      {/* Faceless Contemporary Mythological Figure */}
      {/* Hooded / faceless head */}
      <path
        d="M140 52 L149 62 L146 77 L140 81 L134 77 L131 62 Z"
        fill={palette.body}
      />
      {/* Subtle geometric collar & draped angular cloak */}
      <path
        d="M124 88 L140 82 L156 88 L162 104 L149 148 L153 196 L140 184 L127 196 L131 148 L118 104 Z"
        fill={palette.body}
      />
      {/* Inner draped shadow line for editorial depth */}
      <path
        d="M140 83 L147 108 L140 166 L133 108 Z"
        fill={palette.mantle}
        fillOpacity="0.5"
      />
      {/* Solar chest crest */}
      <path d="M140 96 L143 102 L140 108 L137 102 Z" fill={palette.halo} />
    </svg>
  );
}
