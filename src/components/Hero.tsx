import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Pause, Play, Terminal } from 'lucide-react';
import { MARQUEE_TOKENS, PROFILE, PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';
import { VariableProximityText } from './VariableProximityText';

interface HeroProps {
  ready: boolean;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onSetCursor: (label: string | null) => void;
}

export const Hero: React.FC<HeroProps> = ({ ready, onSelectProject, onSetCursor }) => {
  const heroRef = useRef<HTMLElement>(null);
  const nameHeadingRef = useRef<HTMLHeadingElement>(null);
  const featuredHeroSystems = PROJECTS.slice(0, 4);
  const [activeTab, setActiveTab] = useState(0);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [typedRole, setTypedRole] = useState('');

  const activeProject = featuredHeroSystems[activeTab];

  // Classic letter-by-letter role typewriter (starts typing immediately on load)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const typeDelay = reduced ? 105 : 72;
    const deleteDelay = reduced ? 55 : 38;

    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timerId = 0;

    const tick = () => {
      const current = PROFILE.typingRoles[roleIdx];
      let nextDelay = typeDelay;

      if (!deleting) {
        charIdx = Math.min(current.length, charIdx + 1);
        setTypedRole(current.slice(0, charIdx));
        if (charIdx === current.length) {
          deleting = true;
          nextDelay = 1650;
        }
      } else {
        charIdx = Math.max(0, charIdx - 1);
        setTypedRole(current.slice(0, charIdx));
        nextDelay = deleteDelay;
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % PROFILE.typingRoles.length;
          nextDelay = 280;
        }
      }

      timerId = window.setTimeout(tick, nextDelay);
    };

    timerId = window.setTimeout(tick, 180);
    return () => window.clearTimeout(timerId);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.68,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative pt-14 pb-0 sm:pt-15 border-b border-[var(--border-hairline)] swiss-grid-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Metadata Status Bar */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-hairline)]">
          <div className="inline-flex items-center gap-2.5 font-mono-label text-[var(--ink-secondary)]">
            <span className="inline-block w-2 h-2 shrink-0 rounded-full bg-[var(--status-ok)]" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <div className="flex items-center gap-3 font-mono-label text-[var(--ink-muted)]">
            <span>{PROFILE.education.college}</span>
            <span aria-hidden="true">+</span>
          </div>
        </div>

        {/* Main 12-Column Swiss Architectural Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 pt-3.5 sm:pt-4 items-center">
          {/* Left 7 Columns: Monumental Typographic Statement */}
          <div className="lg:col-span-7 space-y-2.5">
            <div className="hero-stagger font-mono-label text-[var(--accent)]">
              // 00. PYTHON BACKEND &amp; AI SYSTEMS ENGINEER
            </div>

            <h1
              ref={nameHeadingRef}
              className="hero-stagger text-hero-xl tracking-tight text-[var(--ink-primary)] uppercase cursor-default select-none"
            >
              <span className="block">
                <VariableProximityText
                  label={PROFILE.headlineLine1}
                  containerRef={nameHeadingRef}
                  fromWeight={380}
                  toWeight={700}
                  radius={140}
                  falloff="gaussian"
                  accentBlendPercent={40}
                />
              </span>
              <span className="flex items-baseline justify-between gap-3 flex-wrap sm:flex-nowrap">
                <VariableProximityText
                  label={PROFILE.headlineLine2}
                  containerRef={nameHeadingRef}
                  fromWeight={380}
                  toWeight={700}
                  radius={140}
                  falloff="gaussian"
                  accentBlendPercent={40}
                />
                <span className="font-mono text-xs sm:text-sm font-normal tracking-wider text-[var(--ink-muted)] whitespace-nowrap">
                  [B.Tech CSE ’27]
                </span>
              </span>
            </h1>

            {/* Classic Dynamic Role Typewriter directly in the freed slot under name */}
            <div
              className="hero-stagger flex items-center font-mono text-base sm:text-lg text-[var(--accent)] font-medium min-h-[1.75rem]"
              aria-label={`Roles: ${PROFILE.typingRoles.join(', ')}`}
            >
              <span>{typedRole}</span>
              <span
                className="ml-0.5 inline-block w-[2px] h-5 bg-[var(--ink-primary)] typewriter-caret"
                aria-hidden="true"
              />
            </div>

            <p className="hero-stagger text-lg sm:text-xl lg:text-[1.45rem] leading-snug text-[var(--ink-secondary)] max-w-2xl">
              {PROFILE.subStatementLead}{' '}
              <span className="font-serif-italic text-[var(--ink-primary)] text-[1.16em]">
                {PROFILE.subStatementItalic1}
              </span>{' '}
              {PROFILE.subStatementMid}{' '}
              <span className="font-serif-italic text-[var(--accent)] text-[1.16em]">
                {PROFILE.subStatementItalic2}
              </span>{' '}
              {PROFILE.subStatementEnd}
            </p>

            {/* Primary CTA Cluster comfortably above the fold */}
            <div className="hero-stagger flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#work"
                onMouseEnter={() => onSetCursor('SCROLL')}
                onMouseLeave={() => onSetCursor(null)}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--accent)] text-[var(--accent-ink)] font-mono text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity no-underline accent-fill"
              >
                <span>Explore Featured Systems</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] font-mono text-xs uppercase tracking-wider hover:border-[var(--accent)] transition-colors no-underline"
              >
                <span>GitHub (@Diwakar-odds)</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href="#cli"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 border border-[var(--border-hairline)] text-[var(--ink-secondary)] font-mono text-xs uppercase tracking-wider hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors no-underline"
              >
                <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Launch CLI</span>
              </a>
            </div>
          </div>

          {/* Right 5 Columns: Live Interactive Architecture Switcher */}
          <div className="lg:col-span-5 hero-stagger">
            <div className="swiss-card border border-[var(--border-strong)] bg-[var(--bg-surface)]">
              <div
                role="tablist"
                aria-label="Quick system inspector"
                className="grid grid-cols-4 border-b border-[var(--border-hairline)]"
              >
                {featuredHeroSystems.map((sys, idx) => {
                  const selected = idx === activeTab;
                  return (
                    <button
                      key={sys.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(idx)}
                      className={`py-2 px-2 text-left border-r last:border-r-0 border-[var(--border-hairline)] font-mono text-[11px] transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[var(--bg-elevated)] text-[var(--accent)] font-semibold'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <div>{sys.index}</div>
                      <div className="truncate text-[10px] mt-0.5">{sys.shortLabel}</div>
                    </button>
                  );
                })}
              </div>

              <div className="p-3.5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-mono text-[11px] text-[var(--accent)]">{activeProject.categoryLabel}</div>
                    <h2 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] mt-0.5">
                      {activeProject.title}
                    </h2>
                  </div>
                  <span className="font-mono text-[11px] px-2 py-0.5 border border-[var(--border-hairline)] text-[var(--ink-secondary)]">
                    {activeProject.year}
                  </span>
                </div>

                <ProjectVisual visualType={activeProject.visualType} compact />

                <p className="text-xs text-[var(--ink-secondary)] leading-snug line-clamp-2">{activeProject.tagline}</p>

                <div className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)]">
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">{activeProject.scaleMetric}</span>
                  <button
                    type="button"
                    onClick={() => onSelectProject(activeProject)}
                    onMouseEnter={() => onSetCursor('INSPECT')}
                    onMouseLeave={() => onSetCursor(null)}
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    <span>Inspect Specs</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Proof Metrics Strip */}
        <div className="hero-stagger grid grid-cols-2 lg:grid-cols-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] mt-3.5">
          {[
            { label: 'Active Internship', value: 'Spiral Infra', sub: 'Team CogniBloom · Oct ’26–Jan ’27' },
            { label: 'Core Desktop AI Suite', value: '993 Files', sub: 'PULSAR 14-Agent OS' },
            { label: 'ECSoC 2026 OSS', value: '197+ PRs', sub: '300 Total PRs Tracked' },
            { label: 'DSA & Shipped Work', value: '250+ / 10', sub: 'DSA Solved · 10 Shipped Systems' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className={`px-3.5 py-2.5 ${i < 3 ? 'border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)]' : ''} ${
                i % 2 === 0 ? 'border-r lg:border-r border-[var(--border-hairline)]' : ''
              }`}
            >
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">{stat.label}</div>
              <div className="text-lg sm:text-xl font-bold font-[var(--font-display)] text-[var(--ink-primary)] mt-0.5 tabular-nums">
                {stat.value}
              </div>
              <div className="font-mono text-[10px] text-[var(--ink-secondary)]">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Width Continuous News-Headline Skills Ticker */}
      <div className="mt-3.5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] relative overflow-hidden flex items-stretch">
        <div className="shrink-0 bg-[var(--bg-surface)] border-r border-[var(--border-hairline)] px-3 sm:px-6 py-2 flex items-center z-20">
          <button
            type="button"
            onClick={() => setMarqueePaused((p) => !p)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-void)] font-mono text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            {marqueePaused ? (
              <>
                <Play className="w-3 h-3 text-[var(--accent)]" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3 text-[var(--accent)]" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>

        <div className="flex-1 overflow-hidden py-2.5" aria-label="Core technical capabilities">
          <div className="marquee-track" data-paused={marqueePaused ? 'true' : 'false'}>
            {[0, 1].map((copyIdx) => (
              <div key={copyIdx} className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={copyIdx === 1}>
                {MARQUEE_TOKENS.map((token) => (
                  <span
                    key={`${copyIdx}-${token}`}
                    className="inline-flex items-center gap-8 font-mono text-xs text-[var(--ink-secondary)] whitespace-nowrap"
                  >
                    <span>{token}</span>
                    <span className="text-[var(--accent)]" aria-hidden="true">
                      ◆
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
