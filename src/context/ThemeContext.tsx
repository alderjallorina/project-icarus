import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { ThemeMode } from '@/types/content';

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (next: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = 'icarus-theme';

/**
 * Night is retained as the intentional default studio theme unless the visitor
 * explicitly saved Day mode in localStorage.
 */
function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'night';
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'day' || stored === 'night') return stored;
  } catch {
    // ignore storage errors
  }
  return 'night';
}

function buildFaviconDataUri(theme: ThemeMode): string {
  const bg = theme === 'day' ? '%23F5F1E8' : '%2309090B';
  const primary = theme === 'day' ? '%23C48417' : '%23E4E9F0';
  const secondary = theme === 'day' ? '%23875A12' : '%23949FB0';
  const solar = theme === 'day' ? '%23B87A10' : '%23E5A93C';

  return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="8" fill="${bg}"/><path d="M16 17 L24 12 V52 H16 Z" fill="${primary}"/><path d="M28 29 C35 20 44 15 54 13 C49 24 41 32 28 38 Z" fill="${primary}"/><path d="M28 42 C35 37 42 34 49 33 C44 40 37 45 28 48 Z" fill="${secondary}"/><circle cx="20" cy="7.5" r="2.6" fill="${solar}"/></svg>`;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'day' ? '#F5F1E8' : '#09090B');
    }

    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.type = 'image/svg+xml';
    link.href = buildFaviconDataUri(theme);

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'night' ? 'day' : 'night'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
