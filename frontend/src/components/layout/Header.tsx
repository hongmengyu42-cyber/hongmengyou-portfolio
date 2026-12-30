import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useContent, useVisibleSections } from '../../content/ContentProvider';
import { initials } from '../../lib/format';
import { useActiveSection } from '../../lib/useActiveSection';
import { useTheme } from '../../theme/ThemeProvider';
import { Icon } from '../ui/Icon';

export function Header() {
  const { profile } = useContent();
  const sections = useVisibleSections();
  const { pathname } = useLocation();
  const activeId = useActiveSection(
    sections.map((section) => section.id),
    pathname === '/',
  );
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const name = profile.data?.fullName ?? 'Portfolio';

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="inline-flex min-h-11 min-w-11 items-center gap-3 font-semibold" aria-label={`${name}, home`}>
          <span className="grid h-9 w-9 place-items-center rounded-control bg-btn font-mono text-sm text-btn-fg" aria-hidden="true">
            {initials(name)}
          </span>
          <span className="hidden sm:inline">{name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {sections.map((section) => {
            const active = activeId === section.id;
            return (
              <Link
                key={section.id}
                to={{ pathname: '/', hash: `#${section.id}` }}
                aria-current={active ? 'location' : undefined}
                className={`inline-flex min-h-11 items-center rounded-control px-3 text-[0.9375rem] font-medium transition-colors ${
                  active ? 'bg-surface-2 text-ink' : 'text-muted hover:bg-surface-2/60 hover:text-ink'
                }`}
              >
                {section.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="grid h-11 w-11 place-items-center rounded-control text-ink transition-colors hover:bg-surface-2"
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 place-items-center rounded-control text-ink transition-colors hover:bg-surface-2 md:hidden"
          >
            <Icon name={menuOpen ? 'x' : 'menu'} />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-x-0 top-16 bottom-0 z-30 bg-black/30 md:hidden"
          />
          <nav
            id="mobile-nav"
            aria-label="Primary mobile"
            className="absolute inset-x-0 top-full z-40 border-b border-line bg-canvas shadow-lift md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-0.5 px-5 py-3 sm:px-8">
              {sections.map((section) => {
                const active = activeId === section.id;
                return (
                  <li key={section.id}>
                    <Link
                      to={{ pathname: '/', hash: `#${section.id}` }}
                      aria-current={active ? 'location' : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`block rounded-control px-3 py-3 text-lg font-medium transition-colors ${
                        active ? 'bg-surface-2 text-ink' : 'text-ink hover:bg-surface-2/60'
                      }`}
                    >
                      {section.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </>
      ) : null}
    </header>
  );
}
