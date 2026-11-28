import React from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

interface SkillsMatrixProps {
  activeSkillFilter: string | null;
  onSelectSkill: (skillName: string) => void;
}

export const SkillsMatrix: React.FC<SkillsMatrixProps> = ({ activeSkillFilter, onSelectSkill }) => {
  const handlePickSkill = (skill: string) => {
    onSelectSkill(skill);
    const archiveEl = document.getElementById('archive');
    if (archiveEl) {
      archiveEl.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <section className="py-16 sm:py-24 border-b border-[var(--border-hairline)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[var(--border-hairline)]">
          <div>
            <div className="font-mono-label text-[var(--accent)]">// 06. CAPABILITY MATRIX</div>
            <h2 className="text-section-lg font-bold text-[var(--ink-primary)] mt-2">
              Stack Linked to <span className="font-serif-italic font-normal">Production Code</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-[var(--ink-muted)] max-w-sm">
            No arbitrary percentage bars. Click any technology below to filter matching shipped repositories in the archive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-x border-b border-[var(--border-hairline)] divide-y md:divide-y-0 md:divide-x divide-[var(--border-hairline)]">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="p-6 bg-[var(--bg-surface)]/40 space-y-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)] border-b border-[var(--border-hairline)] pb-3">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const isActive = activeSkillFilter === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => handlePickSkill(item.name)}
                      className={`px-3 py-1.5 font-mono text-xs border transition-colors cursor-pointer flex items-center gap-2 ${
                        isActive
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] font-semibold accent-fill'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-void)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="text-[10px] opacity-70">[{item.projectIds.length}]</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
