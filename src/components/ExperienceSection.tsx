import React from 'react';
import { Briefcase, Cpu, Database, Layers, ShieldCheck } from 'lucide-react';
import { INTERNSHIP_EXPERIENCE } from '../data/portfolioData';

const PILLAR_ICONS = [Cpu, Database, ShieldCheck, Layers];

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-6 sm:py-8 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 lg:min-h-[calc(100dvh-3rem)] lg:flex lg:flex-col lg:justify-center"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 space-y-5">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
          <div>
            <div className="font-mono-label text-[var(--accent)]">// 01. WORK EXPERIENCE</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] mt-1 leading-tight">
              Industry <span className="font-serif-italic font-normal">Engineering</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--bg-void)] font-mono text-xs">
            <span className="inline-block w-2 h-2 shrink-0 rounded-full bg-[var(--status-ok)]" aria-hidden="true" />
            <span className="text-[var(--ink-primary)] font-semibold">{INTERNSHIP_EXPERIENCE.period}</span>
            <span className="text-[var(--ink-muted)]">· {INTERNSHIP_EXPERIENCE.duration}</span>
          </div>
        </div>

        {/* Main Internship Card */}
        <article className="border border-[var(--border-strong)] bg-[var(--bg-void)]">
          {/* Role Top Strip */}
          <div className="p-4 sm:p-5 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="p-2.5 border border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--accent)] shrink-0">
                <Briefcase className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                  {INTERNSHIP_EXPERIENCE.company} — {INTERNSHIP_EXPERIENCE.team}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)] mt-0.5">
                  {INTERNSHIP_EXPERIENCE.role}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-1 max-w-3xl">
                  {INTERNSHIP_EXPERIENCE.summary}
                </p>
              </div>
            </div>

            <div className="font-mono text-[11px] text-[var(--ink-secondary)] lg:text-right shrink-0 space-y-0.5">
              <div className="text-[var(--ink-primary)] font-semibold">{INTERNSHIP_EXPERIENCE.mode}</div>
              <div className="text-[var(--ink-muted)]">{INTERNSHIP_EXPERIENCE.scopeTag}</div>
            </div>
          </div>

          {/* 4 Engineering Pillars (NDA-safe architectural scope) */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-[var(--border-hairline)]">
            {INTERNSHIP_EXPERIENCE.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div key={pillar.title} className="p-4 bg-[var(--bg-void)] space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{pillar.area}</span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-[var(--ink-primary)]">{pillar.title}</h4>
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>

          {/* Stack Footer */}
          <div className="px-4 sm:px-5 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/60 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {INTERNSHIP_EXPERIENCE.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[10px] px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-void)] text-[var(--ink-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <span className="font-mono text-[10px] text-[var(--ink-muted)]">
              NON-CONFIDENTIAL ARCHITECTURAL SUMMARY
            </span>
          </div>
        </article>
      </div>
    </section>
  );
};
