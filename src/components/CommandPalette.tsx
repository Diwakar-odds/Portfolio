import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Copy, FileText, Moon, Search, Sun, Terminal, X } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  theme: 'dark' | 'light';
  onClose: () => void;
  onToggleTheme: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

interface PaletteCommand {
  id: string;
  label: string;
  group: string;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  theme,
  onClose,
  onToggleTheme,
  onSelectProject,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setQuery('');
      setSelectedIdx(0);
      if (!dialog.open) dialog.showModal();
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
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
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  const commands: PaletteCommand[] = useMemo(() => {
    const jump = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    };

    const base: PaletteCommand[] = [
      { id: 'nav-exp', label: 'Go to Work Experience (Spiral Infra)', group: 'Navigate', action: () => jump('experience') },
      { id: 'nav-work', label: 'Go to Featured Systems Rail', group: 'Navigate', action: () => jump('work') },
      { id: 'nav-archive', label: 'Go to Engineering Archive', group: 'Navigate', action: () => jump('archive') },
      { id: 'nav-cli', label: 'Jump to Interactive Shell CLI', group: 'Navigate', action: () => jump('cli') },
      { id: 'nav-oss', label: 'Go to ECSoC26 Open Source Proof', group: 'Navigate', action: () => jump('oss') },
      { id: 'nav-about', label: 'Go to Dossier & Timeline', group: 'Navigate', action: () => jump('about') },
      { id: 'nav-contact', label: 'Go to Contact', group: 'Navigate', action: () => jump('contact') },
      {
        id: 'act-theme',
        label: `Switch Theme to ${theme === 'dark' ? 'Archival Paper (Light)' : 'Obsidian Carbon (Dark)'}`,
        group: 'Actions',
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-email',
        label: `Copy Email (${PROFILE.email})`,
        group: 'Actions',
        action: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
          } catch {
            /* ignore */
          }
          onClose();
        },
      },
      {
        id: 'act-resume',
        label: 'Open Resume PDF',
        group: 'Actions',
        action: () => {
          window.open(PROFILE.resumePdf, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    const projectCmds: PaletteCommand[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `Inspect ${p.index} // ${p.title} (${p.categoryLabel})`,
      group: 'Case Studies',
      action: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    return [...base, ...projectCmds];
  }, [onClose, onSelectProject, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      e.preventDefault();
      filtered[selectedIdx].action();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="cmd-palette-title"
      className="w-[min(92vw,38rem)] bg-[var(--bg-surface)] text-[var(--ink-primary)] border border-[var(--border-strong)]"
    >
      <div className="flex flex-col max-h-[75dvh]" onKeyDown={handleKeyDown}>
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-hairline)] bg-[var(--bg-void)]">
          <h2 id="cmd-palette-title" className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
            Command Palette // Quick Jump
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close command palette"
            className="p-1.5 border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <search className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-hairline)]">
          <Search className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
          <label htmlFor="cmd-search-input" className="visually-hidden">
            Search commands and projects
          </label>
          <input
            id="cmd-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            placeholder="Search projects, sections, or actions..."
            className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
        </search>

        <div className="overflow-y-auto divide-y divide-[var(--border-hairline)]">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--ink-muted)]">
              No commands match &quot;{query}&quot;
            </div>
          ) : (
            filtered.map((cmd, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={cmd.action}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    active ? 'bg-[var(--accent-tint)] text-[var(--ink-primary)]' : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {cmd.id === 'act-theme' ? (
                      theme === 'dark' ? (
                        <Sun className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                      ) : (
                        <Moon className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                      )
                    ) : cmd.id === 'act-email' ? (
                      <Copy className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    ) : cmd.id === 'act-resume' ? (
                      <FileText className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    ) : cmd.id === 'nav-cli' ? (
                      <Terminal className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    )}
                    <span className="text-sm truncate">{cmd.label}</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase text-[var(--ink-muted)] shrink-0">{cmd.group}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </dialog>
  );
};
