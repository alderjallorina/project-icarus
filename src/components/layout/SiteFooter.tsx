import { Link } from 'react-router-dom';
import { IcarusMark } from '@/components/brand/IcarusMark';
import { PRIMARY_NAV_ITEMS, SITE_CONFIG } from '@/data/site';

const JOURNEY_LINKS = [
  { to: '/fall', label: 'The Fall' },
  { to: '/forge', label: 'The Forge' },
  { to: '/ascension', label: 'The Ascension' },
  { to: '/spark', label: 'The Spark' },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative z-10 border-t"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-canvas)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-12 md:gap-8">
          {/* Identity column + restrained secondary motto */}
          <div className="md:col-span-5">
            <Link to="/" aria-label="PROJECT ICARUS Home">
              <IcarusMark size="sm" />
            </Link>
            <p
              className="mt-4 max-w-[42ch] text-[14px] leading-[1.7]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {SITE_CONFIG.classification}.{' '}
              {SITE_CONFIG.heroSupportingDescription}
            </p>
            <p
              className="mt-3 text-[12px] font-medium tracking-[0.08em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {SITE_CONFIG.motto}
            </p>
          </div>

          {/* The Journey & The Spark */}
          <div className="md:col-span-2">
            <p
              className="text-[12px] font-semibold uppercase tracking-[0.12em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              The Journey
            </p>
            <ul className="mt-4 space-y-2.5">
              {JOURNEY_LINKS.map((world) => (
                <li key={world.to}>
                  <Link
                    to={world.to}
                    className="text-[14px] transition-colors hover:underline"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {world.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Directory + Discreet Secondary Project Archive */}
          <div className="md:col-span-2">
            <p
              className="text-[12px] font-semibold uppercase tracking-[0.12em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Studio
            </p>
            <ul className="mt-4 space-y-2.5">
              {PRIMARY_NAV_ITEMS.filter((i) => i.to !== '/spark').map(
                (item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[14px] transition-colors hover:underline"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
              <li className="pt-1">
                <Link
                  to="/projects"
                  className="text-[13px] transition-colors hover:underline"
                  style={{ color: 'var(--ink-faint)' }}
                >
                  Project Archive
                </Link>
              </li>
            </ul>
          </div>

          {/* Inquiries column — Official Studio Email */}
          <div className="md:col-span-3">
            <p
              className="text-[12px] font-semibold uppercase tracking-[0.12em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Inquiries
            </p>
            <p
              className="mt-4 text-[13.5px] leading-[1.65]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Official correspondence for {SITE_CONFIG.contact.publicIdentity}:
            </p>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="mt-3 inline-block break-all text-[13.5px] font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
              style={{ color: 'var(--ink-primary)' }}
            >
              {SITE_CONFIG.contact.email}
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col gap-3 border-t py-6 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <span className="text-[12px]" style={{ color: 'var(--ink-faint)' }}>
            &copy; {year} {SITE_CONFIG.brandName}
          </span>
          <span className="text-[12px]" style={{ color: 'var(--ink-faint)' }}>
            Founder-led studio by {SITE_CONFIG.founderAlias}
          </span>
        </div>
      </div>
    </footer>
  );
}
