import React, { useEffect, useRef, useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Systems' },
  { href: '#archive', label: 'Archive' },
  { href: '#cli', label: 'CLI' },
  { href: '#oss', label: 'Open Source' },
  { href: '#about', label: 'Dossier' },
  { href: '#contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme, onOpenPalette }) => {
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Light-dismiss fallback for browsers without closedBy in HTMLDialogElement
  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const openMobileDrawer = () => {
    drawerRef.current?.showModal();
  };

  const closeMobileDrawer = () => {
    drawerRef.current?.close();
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-[var(--bg-glass)] backdrop-blur-md border-[var(--border-hairline)]'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-12 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="font-mono text-sm font-semibold tracking-tight text-[var(--ink-primary)] hover:text-[var(--accent)] transition-colors flex items-center gap-2 no-underline"
          >
            <span className="inline-block w-2 h-2 bg-[var(--accent)]" aria-hidden="true" />
            <span>DIWAKAR.DEV</span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface)] transition-colors no-underline whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              <Command className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">CMD+K</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'Archival Light' : 'Obsidian Dark'} theme`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span className="hidden sm:inline">PAPER</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span className="hidden sm:inline">OBSIDIAN</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center px-3 py-1.5 bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity no-underline accent-fill"
            >
              Resume ↗
            </a>

            <button
              type="button"
              onClick={openMobileDrawer}
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center justify-center p-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] cursor-pointer"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Native <dialog> Mobile Navigation Drawer */}
      <dialog
        ref={drawerRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="mobile-nav-title"
        className="w-[min(90vw,24rem)] h-full max-h-none m-0 ml-auto border-l border-[var(--border-strong)] bg-[var(--bg-void)] text-[var(--ink-primary)]"
      >
        <div className="p-6 flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-hairline)]">
              <h2 id="mobile-nav-title" className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                Navigation // {PROFILE.monogram}
              </h2>
              <button
                type="button"
                onClick={closeMobileDrawer}
                aria-label="Close navigation menu"
                className="p-2 border border-[var(--border-hairline)] text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-6 flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileDrawer}
                  className="flex items-center justify-between py-3 px-2 border-b border-[var(--border-hairline)] text-lg font-medium text-[var(--ink-primary)] hover:text-[var(--accent)] no-underline"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[var(--ink-muted)]">0{idx + 1}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-[var(--border-hairline)] space-y-3">
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-3 bg-[var(--accent)] text-[var(--accent-ink)] font-mono text-xs font-semibold uppercase tracking-wider no-underline accent-fill"
            >
              Download Resume (PDF) ↗
            </a>
            <div className="text-xs font-mono text-[var(--ink-muted)] text-center">{PROFILE.email}</div>
          </div>
        </div>
      </dialog>
    </>
  );
};
