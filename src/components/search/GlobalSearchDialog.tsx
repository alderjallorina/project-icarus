import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  buildSearchIndex,
  querySearchIndex,
  type SearchGroup,
} from '@/utils/search';

interface GlobalSearchDialogProps {
  open: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

const GROUPS: SearchGroup[] = [
  'Projects & Concepts',
  'Journal',
  'Lab Experiments',
  'Pages',
];

const QUICK_DESTINATIONS = [
  { label: 'The Forge — Active Development', to: '/forge' },
  { label: 'The Spark — Ideas & Concepts', to: '/spark' },
  { label: 'The Fall — Discontinued Projects', to: '/fall' },
  { label: 'Studio Journal', to: '/journal' },
  { label: 'The Lab Workspace', to: '/lab' },
  { label: 'About PROJECT ICARUS', to: '/about' },
];

export function GlobalSearchDialog({
  open,
  onClose,
  triggerRef,
}: GlobalSearchDialogProps) {
  const [query, setQuery] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const searchIndex = useMemo(() => buildSearchIndex(), []);
  const groupedResults = useMemo(
    () => querySearchIndex(searchIndex, query),
    [query, searchIndex],
  );

  const totalMatches = GROUPS.reduce(
    (sum, g) => sum + groupedResults[g].length,
    0,
  );

  // Focus management, Tab trap, Escape handling, body scroll lock, and focus restoration
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    const triggerEl = triggerRef.current;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'input, button, a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      triggerEl?.focus();
    };
  }, [onClose, open, triggerRef]);

  if (!open) return null;

  const handleSelect = (to: string) => {
    setQuery('');
    onClose();
    navigate(to);
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-16 pb-6 sm:pt-24"
      role="presentation"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/72 backdrop-blur-sm"
      />

      {/* Accessible Modal Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="global-search-title"
        className="relative z-10 flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden border shadow-2xl"
        style={{
          borderColor: 'var(--border-default)',
          backgroundColor: 'var(--bg-surface)',
          color: 'var(--ink-primary)',
        }}
      >
        <h2 id="global-search-title" className="sr-only">
          Search PROJECT ICARUS
        </h2>

        {/* Search Input Header */}
        <div
          className="flex items-center gap-3 border-b px-4 py-3.5 sm:px-5"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-canvas)',
          }}
        >
          <Search
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
            style={{ color: 'var(--accent-solar)' }}
          />
          <input
            ref={inputRef}
            type="text"
            inputMode="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, concepts, journal articles, lab..."
            aria-label="Search projects, concepts, journal articles, lab experiments, and pages"
            className="w-full bg-transparent py-1 text-[15px] outline-none"
            style={{ color: 'var(--ink-primary)' }}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="shrink-0 px-2 py-1 text-[12px] cursor-pointer"
              style={{ color: 'var(--ink-muted)' }}
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center border cursor-pointer"
            style={{
              borderColor: 'var(--border-default)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-4 sm:p-5">
          {query.trim().length === 0 ? (
            <div>
              <p
                className="text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--ink-muted)' }}
              >
                Quick Destinations
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {QUICK_DESTINATIONS.map((dest) => (
                  <li key={dest.to}>
                    <button
                      type="button"
                      onClick={() => handleSelect(dest.to)}
                      className="flex w-full items-center justify-between border px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-colors cursor-pointer"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--bg-canvas)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <span>{dest.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: 'var(--accent-solar)' }}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : totalMatches === 0 ? (
            <div className="py-10 text-center">
              <p
                className="font-[var(--font-display)] text-lg font-bold"
                style={{ color: 'var(--ink-primary)' }}
              >
                No results found for &ldquo;{query.trim()}&rdquo;
              </p>
              <p
                className="mt-1.5 text-[14px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                Try searching by project name, category, status (Concept, In
                Development, Discontinued), or topic.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {GROUPS.map((group) => {
                const items = groupedResults[group];
                if (items.length === 0) return null;

                return (
                  <div key={group}>
                    <p
                      className="mb-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: 'var(--accent-solar)' }}
                    >
                      {group} ({items.length})
                    </p>
                    <ul className="space-y-2">
                      {items.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => handleSelect(item.to)}
                            className="group flex w-full items-start justify-between gap-3 border p-3.5 text-left transition-colors cursor-pointer"
                            style={{
                              borderColor: 'var(--border-subtle)',
                              backgroundColor: 'var(--bg-canvas)',
                            }}
                          >
                            <div className="min-w-0">
                              <span
                                className="block font-[var(--font-display)] text-[15.5px] font-bold group-hover:underline"
                                style={{ color: 'var(--ink-primary)' }}
                              >
                                {item.title}
                              </span>
                              <span
                                className="mt-0.5 block text-[12px]"
                                style={{ color: 'var(--ink-muted)' }}
                              >
                                {item.meta}
                              </span>
                              <span
                                className="mt-1.5 line-clamp-2 block text-[13.5px] leading-[1.55]"
                                style={{ color: 'var(--ink-secondary)' }}
                              >
                                {item.subtitle}
                              </span>
                            </div>
                            <ArrowUpRight
                              className="mt-1 h-4 w-4 shrink-0"
                              style={{ color: 'var(--accent-solar)' }}
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
