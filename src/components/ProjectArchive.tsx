import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Filter, X } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy, type ProjectCategory } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';

interface ProjectArchiveProps {
  activeSkillFilter: string | null;
  onClearSkillFilter: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onSetCursor: (label: string | null) => void;
}

const CATEGORIES: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Systems' },
  { id: 'ai-systems', label: 'AI Systems' },
  { id: 'python-backend', label: 'Python & Protocols' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'devtools', label: 'DevTools' },
];

export const ProjectArchive: React.FC<ProjectArchiveProps> = ({
  activeSkillFilter,
  onClearSkillFilter,
  onSelectProject,
  onSetCursor,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProjectCategory>('all');
  const [hoveredProject, setHoveredProject] = useState<ProjectCaseStudy | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    xToRef.current = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    yToRef.current = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
  }, []);

  const handleRowPointerMove = (e: React.PointerEvent) => {
    if (!xToRef.current || !yToRef.current) return;
    xToRef.current(e.clientX + 24);
    yToRef.current(e.clientY - 110);
  };

  const filtered = PROJECTS.filter((p) => {
    const catOk = selectedCategory === 'all' || p.category === selectedCategory;
    if (!activeSkillFilter) return catOk;
    const skillLower = activeSkillFilter.toLowerCase();
    const matchesSkill = p.stack.some((s) => s.toLowerCase().includes(skillLower) || skillLower.includes(s.toLowerCase()));
    return catOk && matchesSkill;
  });

  return (
    <section id="archive" className="py-8 sm:py-10 border-b border-[var(--border-hairline)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
          <div>
            <div className="font-mono-label text-[var(--accent)]">// 02. COMPLETE SYSTEMS ARCHIVE</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] mt-1">
              Engineering <span className="font-serif-italic font-normal">Ledger</span>
            </h2>
          </div>

          <search className="flex flex-wrap items-center gap-1.5" aria-label="Filter projects">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] font-semibold accent-fill'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </search>
        </div>

        {activeSkillFilter && (
          <div className="mt-3 flex items-center justify-between px-3.5 py-2 border border-[var(--accent)] bg-[var(--accent-tint)]">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--ink-primary)]">
              <Filter className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>
                Filtered by stack token: <strong className="text-[var(--accent)]">{activeSkillFilter}</strong> ({filtered.length}{' '}
                matching)
              </span>
            </div>
            <button
              type="button"
              onClick={onClearSkillFilter}
              className="inline-flex items-center gap-1 font-mono text-xs text-[var(--ink-primary)] hover:text-[var(--accent)] cursor-pointer"
            >
              <span>Clear</span>
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Compact Table Header */}
        <div className="hidden md:grid grid-cols-12 gap-3 py-2 px-3 mt-3 border-b border-[var(--border-hairline)] font-mono text-[10px] tracking-widest uppercase text-[var(--ink-muted)]">
          <div className="col-span-1">NO.</div>
          <div className="col-span-4">SYSTEM / REPOSITORY</div>
          <div className="col-span-3">DOMAIN</div>
          <div className="col-span-3">CODEBASE SCALE</div>
          <div className="col-span-1 text-right">OPEN</div>
        </div>

        {/* Compact Density Rows */}
        <div
          className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]"
          onPointerMove={handleRowPointerMove}
          onMouseLeave={() => {
            setHoveredProject(null);
            onSetCursor(null);
          }}
        >
          {filtered.length === 0 ? (
            <div className="py-8 text-center font-mono text-xs text-[var(--ink-muted)]">
              No projects match both filters.{' '}
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  onClearSkillFilter();
                }}
                className="text-[var(--accent)] underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                onMouseEnter={() => {
                  setHoveredProject(project);
                  onSetCursor('OPEN →');
                }}
                onMouseLeave={() => {
                  setHoveredProject(null);
                  onSetCursor(null);
                }}
                className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-3 items-center py-2.5 px-3 hover:bg-[var(--bg-surface)] transition-colors group cursor-pointer"
              >
                <div className="md:col-span-1 font-mono text-xs text-[var(--accent)]">{project.index}</div>

                <div className="md:col-span-4">
                  <div className="text-base font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors leading-tight">
                    {project.title}
                  </div>
                  <div className="text-[11px] text-[var(--ink-secondary)] mt-0.5 line-clamp-1">{project.tagline}</div>
                </div>

                <div className="md:col-span-3 font-mono text-[11px] text-[var(--ink-secondary)]">
                  {project.categoryLabel}
                </div>

                <div className="md:col-span-3 font-mono text-[11px] text-[var(--ink-muted)]">{project.scaleMetric}</div>

                <div className="hidden md:flex md:col-span-1 justify-end">
                  <span className="inline-flex items-center justify-center w-7 h-7 border border-[var(--border-hairline)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Floating Cursor-Tracking Schematic Preview Card */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`hidden lg:block fixed top-0 left-0 w-76 pointer-events-none z-40 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2.5 shadow-2xl transition-opacity duration-150 ${
          hoveredProject ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {hoveredProject && (
          <div className="space-y-1.5">
            <ProjectVisual visualType={hoveredProject.visualType} compact />
            <div className="flex items-center justify-between font-mono text-[10px] text-[var(--ink-muted)]">
              <span>{hoveredProject.stack.slice(0, 3).join(' · ')}</span>
              <span className="text-[var(--accent)]">{hoveredProject.year}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
