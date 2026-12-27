import { useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AtmosphericBackdrop } from '@/components/interactions/AtmosphericBackdrop';
import { IcarusFeatherCursor } from '@/components/interactions/IcarusFeatherCursor';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';

const ENVIRONMENTAL_ROUTES = new Set([
  '/fall',
  '/forge',
  '/ascension',
  '/spark',
]);

export function RootLayout() {
  const { pathname } = useLocation();
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const hasOwnEnvironment =
    ENVIRONMENTAL_ROUTES.has(cleanPath) || cleanPath.startsWith('/projects/');

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return (
    <div
      className="relative flex min-h-screen flex-col transition-colors duration-500"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--ink-primary)',
      }}
    >
      {!hasOwnEnvironment && <AtmosphericBackdrop />}
      <IcarusFeatherCursor />

      <SiteHeader />
      <main id="main-content" className="relative z-10 flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
