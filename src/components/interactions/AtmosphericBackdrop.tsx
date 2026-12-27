import { useTheme } from '@/context/ThemeContext';

const NIGHT_STARS = [
  { x: 11, y: 14, size: 1.5, delay: '0s' },
  { x: 28, y: 26, size: 1.2, delay: '1.1s' },
  { x: 47, y: 12, size: 1.5, delay: '2.2s' },
  { x: 64, y: 22, size: 1.2, delay: '0.7s' },
  { x: 82, y: 16, size: 1.6, delay: '1.8s' },
  { x: 91, y: 34, size: 1.2, delay: '3.1s' },
  { x: 19, y: 42, size: 1.1, delay: '2.6s' },
  { x: 74, y: 44, size: 1.3, delay: '0.4s' },
];

/**
 * Restrained atmospheric layer:
 * - Night: sparse celestial stars + muted lunar zenith.
 * - Day: subtle warm solar zenith illumination + delicate rising feather accents.
 * Strictly pointer-events-none and disabled cleanly under prefers-reduced-motion.
 */
export function AtmosphericBackdrop() {
  const { theme } = useTheme();
  const isDay = theme === 'day';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle zenith light wash */}
      <div
        className="absolute inset-x-0 top-0 h-[420px] transition-opacity duration-700"
        style={{
          background: isDay
            ? 'radial-gradient(ellipse 65% 55% at 72% 0%, rgba(229, 169, 60, 0.14), transparent 72%)'
            : 'radial-gradient(ellipse 60% 50% at 72% 0%, rgba(216, 224, 236, 0.055), transparent 70%)',
        }}
      />

      {/* Restrained Night stars */}
      {!isDay && (
        <div className="absolute inset-0">
          {NIGHT_STARS.map((star, idx) => (
            <span
              key={idx}
              className="animate-star absolute block bg-[#DCE1E8]"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Subtle drifting geometric feather silhouettes (2 restrained particles max) */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="animate-feather absolute right-[12%] top-[24%] h-4 w-4 opacity-30"
        style={{ animationDelay: '0.6s' }}
      >
        <path
          d="M19 4 L9 14 L5 20 L11 16 L21 6 Z"
          fill={isDay ? '#B87B12' : '#9AA3B2'}
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="animate-feather absolute left-[8%] top-[58%] h-3.5 w-3.5 opacity-25"
        style={{ animationDelay: '3.2s' }}
      >
        <path
          d="M19 4 L9 14 L5 20 L11 16 L21 6 Z"
          fill={isDay ? '#B87B12' : '#9AA3B2'}
        />
      </svg>
    </div>
  );
}
