import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';

/**
 * Large faceless cinematic Icarus artwork integrated seamlessly into the Hero canvas.
 * - Zero enclosing rectangular card or border.
 * - Crossfades pixel-aligned Silver Wings (Night) <-> Golden Wings (Day) naturally.
 * - Lightweight cursor parallax on desktop (`pointer: fine`), disabled on touch & reduced motion.
 */
export function HeroIcarusArtwork() {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(false);

  const isDay = theme === 'day';
  const baseUrl = import.meta.env.BASE_URL;

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const onMove = (event: MouseEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      setParallax({
        x: Math.round(nx * -14 * 10) / 10,
        y: Math.round(ny * -10 * 10) / 10,
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto flex w-full max-w-[540px] items-center justify-center select-none ${
        hidden ? 'env-paused' : ''
      }`}
    >
      {/* Subtle environmental ambient backlight behind the figure */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background: isDay
            ? 'radial-gradient(circle at 52% 40%, rgba(229, 169, 60, 0.22), transparent 68%)'
            : 'radial-gradient(circle at 52% 40%, rgba(210, 220, 236, 0.11), transparent 68%)',
        }}
      />

      {/* Seamlessly masked Silver <-> Gold crossfading Icarus figure */}
      <div
        className="hero-sculpture-mask relative aspect-[3/4] w-full overflow-hidden transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
        }}
      >
        <img
          src={`${baseUrl}assets/worlds/hero-icarus-night.jpg`}
          alt="Anonymous hooded masculine Icarus figure in dark charcoal robes with metallic silver wings"
          width={825}
          height={1100}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ease-out"
          style={{ opacity: isDay ? 0 : 1 }}
        />

        <img
          src={`${baseUrl}assets/worlds/hero-icarus-day.jpg`}
          alt="Anonymous hooded masculine Icarus figure in light stone robes with radiant golden wings withstanding daylight"
          width={825}
          height={1100}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ease-out"
          style={{ opacity: isDay ? 1 : 0 }}
        />

        {/* Gentle multi-stop bottom dissolve into canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36"
          style={{
            background:
              'linear-gradient(to top, var(--bg-canvas) 0%, color-mix(in srgb, var(--bg-canvas) 65%, transparent) 45%, transparent 100%)',
          }}
        />
      </div>

      {/* Restrained drifting feathers (2 minimal vector particles) */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="animate-feather pointer-events-none absolute left-[14%] top-[62%] h-4 w-4 opacity-50"
      >
        <path
          d="M19 4 L9 14 L5 20 L11 16 L21 6 Z"
          fill={isDay ? '#C48417' : '#C8D0DC'}
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="animate-feather pointer-events-none absolute right-[12%] top-[34%] h-3.5 w-3.5 opacity-40"
        style={{ animationDelay: '3.4s' }}
      >
        <path
          d="M19 4 L9 14 L5 20 L11 16 L21 6 Z"
          fill={isDay ? '#C48417' : '#C8D0DC'}
        />
      </svg>
    </div>
  );
}
