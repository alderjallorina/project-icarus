import { useEffect, useState } from 'react';

/**
 * Lightweight passive scroll progress tracker (0..1) for subtle environmental depth.
 * Automatically inert under prefers-reduced-motion: reduce and pauses when hidden.
 */
export function useScrollDepth(): number {
  const [depth, setDepth] = useState(0);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (document.hidden) return;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setDepth(0);
        return;
      }
      const next = Math.min(1, Math.max(0, window.scrollY / scrollable));
      setDepth(next);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return depth;
}
