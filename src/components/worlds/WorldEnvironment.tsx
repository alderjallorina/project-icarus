import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { useScrollDepth } from '@/hooks/useScrollDepth';
import type { ProjectSpaceId } from '@/types/content';

interface WorldEnvironmentProps {
  world: ProjectSpaceId;
  /** Reading-optimized restrained overlay for individual project detail pages */
  detailMode?: boolean;
  children: ReactNode;
}

const WORLD_ASSETS: Record<ProjectSpaceId, { src: string; alt: string }> = {
  fall: {
    src: 'assets/worlds/world-fall.jpg',
    alt: 'Subterranean basalt rocky pit with towering dark stone walls and a distant opening of pale light above',
  },
  forge: {
    src: 'assets/worlds/world-forge.jpg',
    alt: 'Ancient stone underground workshop with burning amber hearth, iron anvil, and unfinished metallic wings',
  },
  ascension: {
    src: 'assets/worlds/world-ascension.jpg',
    alt: 'Expansive celestial cloud sea under open sky with distant soaring winged silhouette',
  },
  spark: {
    src: 'assets/worlds/world-spark.jpg',
    alt: 'Dark architectural chamber with a sleek drafting table, subtle blueprint geometry, and a central floating golden spark',
  },
};

const ASH_PARTICLES = [
  { left: '14%', top: '14%', size: 2.5, delay: '0s', mobile: true },
  { left: '38%', top: '8%', size: 2, delay: '1.8s', mobile: true },
  { left: '64%', top: '18%', size: 2.5, delay: '3.4s', mobile: true },
  { left: '78%', top: '10%', size: 2, delay: '4.6s', mobile: false },
  { left: '50%', top: '24%', size: 2, delay: '2.5s', mobile: false },
];

const EMBER_PARTICLES = [
  { left: '64%', bottom: '12%', size: 3, delay: '0s', mobile: true },
  { left: '74%', bottom: '18%', size: 2.5, delay: '1.1s', mobile: true },
  { left: '82%', bottom: '10%', size: 3, delay: '2.3s', mobile: true },
  { left: '58%', bottom: '16%', size: 2, delay: '3.1s', mobile: false },
  { left: '70%', bottom: '24%', size: 2, delay: '1.8s', mobile: false },
  { left: '88%', bottom: '20%', size: 2.5, delay: '3.9s', mobile: false },
];

const SPARK_MOTES = [
  { left: '62%', bottom: '36%', size: 2.5, delay: '0s', mobile: true },
  { left: '68%', bottom: '42%', size: 2, delay: '1.9s', mobile: true },
  { left: '56%', bottom: '40%', size: 2, delay: '3.2s', mobile: false },
  { left: '74%', bottom: '34%', size: 2, delay: '2.6s', mobile: false },
];

const FEATHER_PARTICLES = [
  { left: '18%', bottom: '18%', size: 15, delay: '0s', mobile: true },
  { left: '76%', bottom: '22%', size: 17, delay: '2.1s', mobile: true },
  { left: '54%', bottom: '12%', size: 13, delay: '4.2s', mobile: true },
  { left: '86%', bottom: '36%', size: 14, delay: '1.3s', mobile: false },
];

/**
 * Shared reusable environmental backdrop engine for The Fall, The Forge,
 * The Ascension, The Spark, and World-linked Project Detail views.
 * - Tuned in Phase 2D for improved environmental visibility (especially The Fall)
 *   while maintaining strong foreground text readability.
 */
export function WorldEnvironment({
  world,
  detailMode = false,
  children,
}: WorldEnvironmentProps) {
  const { theme } = useTheme();
  const depth = useScrollDepth();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [docHidden, setDocHidden] = useState(false);

  const isDay = theme === 'day';
  const asset = WORLD_ASSETS[world];
  const baseUrl = import.meta.env.BASE_URL;

  useEffect(() => {
    const onVis = () => setDocHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const paused = docHidden || !isVisible;

  const bgTranslateY = detailMode
    ? Math.round(depth * 10)
    : world === 'fall'
      ? Math.round(depth * 24)
      : world === 'ascension'
        ? Math.round(-depth * 26)
        : Math.round(depth * 14);

  // Improved visibility grading: The Fall rock walls & light shaft stay clearly recognizable
  const imageFilter =
    world === 'fall'
      ? isDay
        ? 'grayscale(100%) brightness(1.06) contrast(1.06)'
        : 'grayscale(100%) brightness(0.95) contrast(1.08)'
      : world === 'forge'
        ? isDay
          ? 'brightness(1.02) saturate(1.14)'
          : 'brightness(0.88) saturate(1.18)'
        : world === 'spark'
          ? isDay
            ? 'brightness(1.05) contrast(1.03)'
            : 'brightness(0.92) contrast(1.05)'
          : isDay
            ? 'brightness(1.02) saturate(1.04)'
            : 'brightness(0.5) saturate(0.58) hue-rotate(175deg) contrast(1.14)';

  // Directional contrast scrims: protect left-column typography while keeping right/upper artwork clearly visible
  const scrimGradient = detailMode
    ? world === 'ascension' && isDay
      ? 'linear-gradient(to bottom, rgba(245, 241, 232, 0.78) 0%, rgba(245, 241, 232, 0.9) 45%, rgba(245, 241, 232, 0.95) 100%)'
      : 'linear-gradient(to bottom, rgba(9, 10, 13, 0.7) 0%, rgba(9, 10, 13, 0.86) 45%, rgba(9, 10, 13, 0.94) 100%)'
    : world === 'fall'
      ? isDay
        ? `linear-gradient(104deg, rgba(20, 23, 28, 0.74) 0%, rgba(20, 23, 28, 0.36) 50%, rgba(18, 20, 24, 0.16) 100%), linear-gradient(to bottom, rgba(16, 18, 22, 0.12) 0%, rgba(14, 16, 20, ${0.52 + depth * 0.22}) 72%, rgba(12, 13, 16, 0.88) 100%)`
        : `linear-gradient(104deg, rgba(8, 9, 12, 0.78) 0%, rgba(8, 9, 12, 0.38) 50%, rgba(8, 9, 12, 0.18) 100%), linear-gradient(to bottom, rgba(7, 8, 10, 0.14) 0%, rgba(7, 8, 10, ${0.56 + depth * 0.22}) 72%, rgba(6, 7, 9, 0.9) 100%)`
      : world === 'forge'
        ? isDay
          ? 'linear-gradient(108deg, rgba(22, 17, 12, 0.76) 0%, rgba(18, 13, 9, 0.4) 48%, rgba(16, 12, 8, 0.16) 100%), linear-gradient(to bottom, rgba(16, 12, 8, 0.18) 0%, rgba(12, 9, 6, 0.78) 90%)'
          : 'linear-gradient(108deg, rgba(11, 8, 6, 0.8) 0%, rgba(10, 7, 5, 0.44) 48%, rgba(10, 7, 5, 0.16) 100%), linear-gradient(to bottom, rgba(10, 7, 5, 0.2) 0%, rgba(8, 6, 4, 0.82) 90%)'
        : world === 'spark'
          ? isDay
            ? 'linear-gradient(106deg, rgba(22, 20, 18, 0.76) 0%, rgba(20, 18, 16, 0.38) 52%, rgba(18, 16, 14, 0.16) 100%), linear-gradient(to bottom, rgba(16, 15, 14, 0.16) 0%, rgba(14, 13, 12, 0.82) 92%)'
            : 'linear-gradient(106deg, rgba(9, 9, 12, 0.8) 0%, rgba(9, 9, 12, 0.4) 52%, rgba(9, 9, 12, 0.16) 100%), linear-gradient(to bottom, rgba(8, 8, 10, 0.18) 0%, rgba(8, 8, 10, 0.86) 92%)'
          : isDay
            ? `linear-gradient(to bottom, rgba(245, 241, 232, ${0.46 - depth * 0.12}) 0%, rgba(245, 241, 232, 0.7) 52%, rgba(245, 241, 232, 0.88) 100%)`
            : `linear-gradient(to bottom, rgba(10, 14, 24, ${0.52 - depth * 0.1}) 0%, rgba(9, 12, 20, 0.72) 52%, rgba(8, 10, 16, 0.9) 100%)`;

  const isLightSurface = world === 'ascension' && isDay;

  return (
    <div
      ref={containerRef}
      className={`animate-world-enter relative min-h-[calc(100vh-4rem)] overflow-x-clip ${
        paused ? 'env-paused' : ''
      }`}
      style={{
        color: isLightSurface ? '#141210' : '#F5F5F5',
        backgroundColor:
          world === 'ascension' && isDay
            ? '#F3ECE0'
            : world === 'forge'
              ? '#0C0907'
              : '#090A0D',
      }}
    >
      {/* Fixed full-bleed viewport environmental canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-0 h-[100dvh] w-full overflow-hidden"
      >
        <img
          src={`${baseUrl}${asset.src}`}
          alt={asset.alt}
          decoding="async"
          className={`h-[112%] w-full object-cover object-center transition-[filter] duration-700 ${
            world === 'ascension' && !detailMode ? 'animate-cloud-drift' : ''
          }`}
          style={{
            filter: imageFilter,
            transform: `translate3d(0, ${bgTranslateY - 22}px, 0) scale(1.05)`,
            willChange: 'transform',
          }}
        />

        {/* Directional contrast scrim */}
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{ background: scrimGradient }}
        />

        {/* The Fall: distant shaft of light from the abyss opening */}
        {world === 'fall' && !detailMode && (
          <div
            className="absolute inset-x-0 top-0 h-[62vh] transition-opacity duration-700"
            style={{
              opacity: Math.max(0.28, 0.9 - depth * 0.5),
              background: isDay
                ? 'radial-gradient(ellipse 38% 72% at 52% 0%, rgba(226, 232, 240, 0.28), transparent 72%)'
                : 'radial-gradient(ellipse 34% 68% at 52% 0%, rgba(190, 202, 220, 0.22), transparent 70%)',
            }}
          />
        )}

        {/* The Forge: living animated furnace glow */}
        {world === 'forge' && !detailMode && (
          <div
            className="animate-furnace absolute -bottom-12 right-0 h-[70vh] w-[75vw]"
            style={{
              background: isDay
                ? 'radial-gradient(ellipse 60% 60% at 78% 72%, rgba(235, 152, 42, 0.32), rgba(186, 94, 18, 0.12) 52%, transparent 75%)'
                : 'radial-gradient(ellipse 62% 62% at 78% 72%, rgba(229, 146, 36, 0.36), rgba(170, 72, 14, 0.14) 50%, transparent 75%)',
            }}
          />
        )}

        {/* The Spark: restrained warm focal glow over the drafting chamber */}
        {world === 'spark' && !detailMode && (
          <div
            className="animate-furnace absolute inset-0"
            style={{
              background:
                'radial-gradient(circle 340px at 66% 52%, rgba(229, 169, 60, 0.18), transparent 72%)',
            }}
          />
        )}

        {/* The Ascension: celestial zenith illumination */}
        {world === 'ascension' && !detailMode && (
          <div
            className="absolute inset-x-0 top-0 h-[68vh] transition-opacity duration-700"
            style={{
              opacity: Math.min(1, 0.65 + depth * 0.35),
              background: isDay
                ? 'radial-gradient(ellipse 65% 58% at 68% 8%, rgba(244, 198, 100, 0.34), transparent 70%)'
                : 'radial-gradient(ellipse 62% 55% at 68% 8%, rgba(210, 224, 245, 0.24), transparent 70%)',
            }}
          />
        )}

        {/* Restrained Particles (World views only) */}
        {!detailMode &&
          world === 'fall' &&
          ASH_PARTICLES.map((p, i) => (
            <span
              key={i}
              className={`animate-ash absolute bg-[#C2C9D4] ${
                p.mobile ? 'block' : 'hidden sm:block'
              }`}
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: p.delay,
              }}
            />
          ))}

        {!detailMode &&
          world === 'forge' &&
          EMBER_PARTICLES.map((p, i) => (
            <span
              key={i}
              className={`animate-ember absolute bg-[#F3B44C] ${
                p.mobile ? 'block' : 'hidden sm:block'
              }`}
              style={{
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                boxShadow: '0 0 8px rgba(243, 180, 76, 0.65)',
                animationDelay: p.delay,
              }}
            />
          ))}

        {!detailMode &&
          world === 'spark' &&
          SPARK_MOTES.map((p, i) => (
            <span
              key={i}
              className={`animate-ember absolute rounded-full bg-[#E5A93C] ${
                p.mobile ? 'block' : 'hidden sm:block'
              }`}
              style={{
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                boxShadow: '0 0 6px rgba(229, 169, 60, 0.6)',
                animationDelay: p.delay,
              }}
            />
          ))}

        {!detailMode &&
          world === 'ascension' &&
          FEATHER_PARTICLES.map((p, i) => (
            <svg
              key={i}
              viewBox="0 0 24 24"
              fill="none"
              className={`animate-feather absolute ${
                p.mobile ? 'block' : 'hidden sm:block'
              }`}
              style={{
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: p.delay,
              }}
            >
              <path
                d="M19 4 L9 14 L5 20 L11 16 L21 6 Z"
                fill={isDay ? '#C8891B' : '#DCE4F0'}
              />
            </svg>
          ))}
      </div>

      {/* Foreground Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
