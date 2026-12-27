import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { IcarusMark } from '@/components/brand/IcarusMark';
import { GlobalSearchDialog } from '@/components/search/GlobalSearchDialog';
import { SpaceIcon } from '@/components/ui/SpaceIcon';
import { useTheme } from '@/context/ThemeContext';
import { PRIMARY_NAV_ITEMS } from '@/data/site';
import type { ProjectSpaceId } from '@/types/content';

const JOURNEY_ITEMS: Array<{
  space: ProjectSpaceId;
  to: string;
  title: string;
  subtitle: string;
}> = [
  {
    space: 'fall',
    to: '/fall',
    title: 'The Fall',
    subtitle: 'Discontinued projects & takeaways',
  },
  {
    space: 'forge',
    to: '/forge',
    title: 'The Forge',
    subtitle: 'Active engineering & development',
  },
  {
    space: 'ascension',
    to: '/ascension',
    title: 'The Ascension',
    subtitle: 'Completed & released products',
  },
];

export function SiteHeader() {
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const [journeyPath, setJourneyPath] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const desktopSearchBtnRef = useRef<HTMLButtonElement>(null);
  const mobileSearchBtnRef = useRef<HTMLButtonElement>(null);
  const activeSearchTriggerRef = useRef<HTMLButtonElement | null>(null);

  const location = useLocation();
  const cleanPath =
    location.pathname === '/'
      ? '/'
      : location.pathname.replace(/\/+$/, '');
  const { theme, toggleTheme } = useTheme();
  const menuOpen = openedPath === cleanPath;
  const journeyOpen = journeyPath === cleanPath;

  const isJourneyActive =
    cleanPath === '/fall' ||
    cleanPath === '/forge' ||
    cleanPath === '/ascension';

  useEffect(() => {
    if (!menuOpen && !journeyOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenedPath(null);
        setJourneyPath(null);
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setJourneyPath(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, [menuOpen, journeyOpen]);

  const toggleMenu = () => {
    setOpenedPath((prev) => (prev === cleanPath ? null : cleanPath));
  };

  const toggleJourney = () => {
    setJourneyPath((prev) => (prev === cleanPath ? null : cleanPath));
  };

  const openSearch = (trigger: HTMLButtonElement | null) => {
    activeSearchTriggerRef.current = trigger;
    setOpenedPath(null);
    setJourneyPath(null);
    setSearchOpen(true);
  };

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b transition-colors duration-300"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-header)',
        }}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:border focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
          style={{
            borderColor: 'var(--accent-solar)',
            backgroundColor: 'var(--bg-canvas)',
            color: 'var(--ink-primary)',
          }}
        >
          Skip to content
        </a>

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="inline-flex items-center transition-opacity hover:opacity-90"
            aria-label="PROJECT ICARUS Home"
          >
            <IcarusMark />
          </Link>

          {/* Desktop Navigation + Search Icon + Theme Toggle */}
          <div className="hidden items-center gap-3 md:flex">
            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-0.5"
            >
              {/* The Journey -> Direct environmental world access */}
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={toggleJourney}
                  aria-expanded={journeyOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[14px] font-medium tracking-[0.01em] transition-colors cursor-pointer"
                  style={{
                    color:
                      isJourneyActive || journeyOpen
                        ? 'var(--ink-primary)'
                        : 'var(--ink-secondary)',
                  }}
                >
                  <span
                    className={isJourneyActive ? 'border-b-2 pb-1' : ''}
                    style={{
                      borderColor: isJourneyActive
                        ? 'var(--accent-solar)'
                        : undefined,
                    }}
                  >
                    The Journey
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      journeyOpen ? 'rotate-180' : ''
                    }`}
                    style={{
                      color: journeyOpen
                        ? 'var(--accent-solar)'
                        : 'var(--ink-muted)',
                    }}
                  />
                </button>

                {journeyOpen && (
                  <div
                    role="menu"
                    aria-label="The Journey — Three Worlds"
                    className="absolute left-0 top-full mt-2 w-72 border p-2 shadow-2xl backdrop-blur-xl"
                    style={{
                      borderColor: 'var(--border-default)',
                      backgroundColor: 'var(--bg-surface)',
                    }}
                  >
                    {JOURNEY_ITEMS.map((entry) => {
                      const active = cleanPath === entry.to;
                      return (
                        <Link
                          key={entry.to}
                          role="menuitem"
                          to={entry.to}
                          onClick={() => setJourneyPath(null)}
                          className="block px-3.5 py-2.5 transition-colors hover:bg-black/10"
                          style={{
                            backgroundColor: active
                              ? 'var(--bg-elevated)'
                              : undefined,
                          }}
                        >
                          <span
                            className="inline-flex items-center gap-2 text-[14px] font-semibold"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            <SpaceIcon
                              space={entry.space}
                              className="h-3.5 w-3.5"
                            />
                            <span>{entry.title}</span>
                          </span>
                          <span
                            className="mt-0.5 block text-[12px]"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            {entry.subtitle}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {PRIMARY_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setJourneyPath(null)}
                  className="px-3 py-2 text-[14px] font-medium tracking-[0.01em] transition-colors"
                  style={({ isActive }) => ({
                    color: isActive
                      ? 'var(--ink-primary)'
                      : 'var(--ink-secondary)',
                  })}
                >
                  {({ isActive }) => (
                    <span
                      className={
                        isActive ? 'border-b-2 pb-1' : 'hover:opacity-80'
                      }
                      style={{
                        borderColor: isActive
                          ? 'var(--accent-solar)'
                          : undefined,
                      }}
                    >
                      {item.label}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Search Icon Button */}
            <button
              ref={desktopSearchBtnRef}
              type="button"
              onClick={() => openSearch(desktopSearchBtnRef.current)}
              aria-label="Open site search"
              title="Search site"
              className="inline-flex h-9 w-9 items-center justify-center border transition-colors cursor-pointer"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Exclusive Global Day / Night Theme Switch */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'night'
                  ? 'Switch to Day theme (Gold Monogram)'
                  : 'Switch to Night theme (Silver Monogram)'
              }
              title={
                theme === 'night'
                  ? 'Switch to Day theme'
                  : 'Switch to Night theme'
              }
              className="inline-flex h-9 items-center gap-2 border px-3 text-[13px] font-medium transition-colors cursor-pointer"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              {theme === 'night' ? (
                <>
                  <Sun
                    className="h-4 w-4"
                    style={{ color: 'var(--accent-solar)' }}
                  />
                  <span>Day</span>
                </>
              ) : (
                <>
                  <Moon
                    className="h-4 w-4"
                    style={{ color: 'var(--accent-solar)' }}
                  />
                  <span>Night</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile Controls: Search + Theme + Menu */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              ref={mobileSearchBtnRef}
              type="button"
              onClick={() => openSearch(mobileSearchBtnRef.current)}
              aria-label="Open site search"
              className="inline-flex h-10 w-10 items-center justify-center border transition-colors"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'night'
                  ? 'Switch to Day theme'
                  : 'Switch to Night theme'
              }
              className="inline-flex h-10 w-10 items-center justify-center border transition-colors"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              {theme === 'night' ? (
                <Sun
                  className="h-4 w-4"
                  style={{ color: 'var(--accent-solar)' }}
                />
              ) : (
                <Moon
                  className="h-4 w-4"
                  style={{ color: 'var(--accent-solar)' }}
                />
              )}
            </button>

            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                menuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="inline-flex h-10 w-10 items-center justify-center border transition-colors"
              style={{
                borderColor: 'var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              {menuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <>
            <div
              aria-hidden="true"
              onClick={() => setOpenedPath(null)}
              className="fixed inset-x-0 top-16 bottom-0 z-40 bg-black/65 backdrop-blur-[2px] md:hidden"
            />
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="relative z-50 border-t md:hidden"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-canvas)',
              }}
            >
              <div className="px-5 py-4 sm:px-8">
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                  style={{ color: 'var(--accent-solar)' }}
                >
                  The Journey
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {JOURNEY_ITEMS.map((world) => (
                    <Link
                      key={world.to}
                      to={world.to}
                      className="inline-flex items-center justify-center gap-1.5 border px-2 py-2.5 text-center text-[12.5px] font-semibold"
                      style={{
                        borderColor: 'var(--border-default)',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <SpaceIcon space={world.space} className="h-3.5 w-3.5" />
                      <span>{world.title}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <ul
                className="divide-y border-t px-5 py-1 sm:px-8"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <li
                    key={item.to}
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <NavLink
                      to={item.to}
                      className="flex items-center justify-between py-3.5 text-[15px] font-medium"
                      style={({ isActive }) => ({
                        color: isActive
                          ? 'var(--ink-primary)'
                          : 'var(--ink-secondary)',
                      })}
                    >
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </>
        )}
      </header>

      <GlobalSearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        triggerRef={activeSearchTriggerRef}
      />
    </>
  );
}
