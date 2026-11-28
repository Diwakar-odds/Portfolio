import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, GitBranch } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';

interface FeaturedRailProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
  onSetCursor: (label: string | null) => void;
}

export const FeaturedRail: React.FC<FeaturedRailProps> = ({ onSelectProject, onSetCursor }) => {
  const featured = PROJECTS.filter((p) => p.featured);
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const scrollToSlide = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(featured.length - 1, nextIdx));
    setActiveIndex(clamped);
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.children[clamped] as HTMLElement | undefined;
    if (card) {
      rail.scrollTo({
        left: card.offsetLeft - 16,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    }
  };

  const handleScrollSync = () => {
    const rail = railRef.current;
    if (!rail) return;
    const children = Array.from(rail.children) as HTMLElement[];
    const center = rail.scrollLeft + rail.clientWidth * 0.35;
    let closestIdx = 0;
    let minDist = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - center);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;
    const rail = railRef.current;
    if (!rail) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: rail.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !railRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) dragState.current.moved = true;
    railRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const onPointerUp = () => {
    dragState.current.active = false;
  };

  return (
    <section
      id="work"
      className="py-5 sm:py-6 border-b border-[var(--border-hairline)] lg:min-h-[calc(100dvh-3rem)] lg:flex lg:flex-col lg:justify-center"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-8">
        {/* Compact Section Header + Sliding Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3.5 border-b border-[var(--border-hairline)]">
          <div>
            <div className="font-mono-label text-[var(--accent)]">// 02. FEATURED SYSTEMS RAIL</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] mt-1 leading-tight">
              Production Builds &amp; <span className="font-serif-italic font-normal">Architecture</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs text-[var(--ink-secondary)] tabular-nums mr-1.5">
              {String(activeIndex + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous featured project"
              className="p-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent)] disabled:opacity-35 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === featured.length - 1}
              aria-label="Next featured project"
              className="p-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent)] disabled:opacity-35 transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Interactive Sliding Horizontal Deck sized to fit 100% in single laptop viewport */}
        <div
          ref={railRef}
          onScroll={handleScrollSync}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          onMouseEnter={() => onSetCursor('DRAG')}
          onMouseLeave={() => onSetCursor(null)}
          className="mt-4 flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 cursor-grab active:cursor-grabbing"
          style={{ touchAction: 'pan-x pan-y' }}
        >
          {featured.map((project, idx) => (
            <article
              key={project.id}
              className="rail-card snap-start shrink-0 w-[88vw] sm:w-[30rem] lg:w-[34rem] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] bg-[var(--bg-surface)] transition-colors flex flex-col justify-between"
            >
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
                  <span className="font-mono text-[11px] text-[var(--accent)]">
                    SYS_{project.index} // {project.categoryLabel}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">{project.year}</span>
                </div>

                <ProjectVisual visualType={project.visualType} compact />

                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)] leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] mt-1 leading-snug line-clamp-2">
                    {project.solution}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-1.5 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-void)] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)]/40 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (!dragState.current.moved) onSelectProject(project);
                  }}
                  onMouseEnter={(e) => {
                    e.stopPropagation();
                    onSetCursor('CASE STUDY →');
                  }}
                  onMouseLeave={() => onSetCursor('DRAG')}
                  aria-label={`Open case study for ${project.title}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline cursor-pointer"
                >
                  <span>Deep Dive Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2.5">
                  <span className="hidden sm:inline font-mono text-[10px] text-[var(--ink-muted)]">
                    {project.scaleMetric}
                  </span>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub repository for ${project.title}`}
                    className="p-1.5 border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="h-0.5 w-full bg-[var(--border-hairline)]">
                <div
                  className="h-full bg-[var(--accent)] transition-all duration-300"
                  style={{ width: idx === activeIndex ? '100%' : '0%' }}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Compact Slide Jump Dots */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {featured.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Jump to slide ${idx + 1}: ${p.title}`}
                className={`h-1.5 transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-9 bg-[var(--accent)]' : 'w-2.5 bg-[var(--border-strong)] hover:bg-[var(--ink-muted)]'
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[10px] text-[var(--ink-muted)]">
            DRAG OR USE ARROWS TO SLIDE
          </span>
        </div>
      </div>
    </section>
  );
};
