import React from 'react';
import { ArrowUpRight, Award, GitPullRequest } from 'lucide-react';
import { OPEN_SOURCE_DATA } from '../data/portfolioData';

export const OpenSourceProof: React.FC = () => {
  return (
    <section id="oss" className="py-8 sm:py-10 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
          <div>
            <div className="font-mono-label text-[var(--accent)]">// 05. OPEN SOURCE &amp; VERIFIED CREDENTIALS</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] mt-1">
              Community PRs &amp; <span className="font-serif-italic font-normal">Engineering Proof</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 border border-[var(--border-strong)] bg-[var(--bg-void)] px-3.5 py-2">
            <GitPullRequest className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
            <div>
              <div className="font-mono text-[11px] font-semibold text-[var(--ink-primary)]">
                {OPEN_SOURCE_DATA.program}
              </div>
              <div className="font-mono text-[10px] text-[var(--ink-secondary)]">
                {OPEN_SOURCE_DATA.ecsocPrCount} ECSoC26 PRs · {OPEN_SOURCE_DATA.totalTrackedPrs} Total PRs Tracked
              </div>
            </div>
          </div>
        </div>

        {/* Compact Repo Matrix + Credentials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-void)] p-4">
            <div className="flex items-center justify-between pb-2.5 border-b border-[var(--border-hairline)]">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-primary)]">
                Top Repositories Contributed To (Verified Export)
              </h3>
              <span className="font-mono text-[10px] text-[var(--accent)]">PR VOLUME</span>
            </div>

            <div className="divide-y divide-[var(--border-hairline)] mt-1">
              {OPEN_SOURCE_DATA.topRepos.map((repo) => (
                <div key={repo.name} className="py-1.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <a
                      href={`https://github.com/${repo.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[var(--ink-primary)] hover:text-[var(--accent)] no-underline inline-flex items-center gap-1"
                    >
                      <span className="truncate">{repo.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60 shrink-0" aria-hidden="true" />
                    </a>
                    <div className="text-[10px] text-[var(--ink-muted)] leading-tight">{repo.focus}</div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] tabular-nums">
                    {repo.prs} PRs
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            {/* Compact Credentials */}
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-void)] p-4 space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-primary)] pb-2 border-b border-[var(--border-hairline)]">
                <Award className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Assessments &amp; Certifications</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {OPEN_SOURCE_DATA.credentials.map((cred) => (
                  <div
                    key={cred.label}
                    className="p-2.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-start justify-between gap-2"
                  >
                    <div>
                      <div className="font-mono text-[10px] text-[var(--ink-muted)]">{cred.label}</div>
                      <div className="text-xs font-semibold text-[var(--ink-primary)] mt-0.5">{cred.value}</div>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--accent)] text-right shrink-0">{cred.note}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Compact SIH 2026 Prototypes */}
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-void)] p-4 space-y-2.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)] pb-2 border-b border-[var(--border-hairline)]">
                Hackathon System Blueprints (SIH 2026 Prototypes)
              </div>
              <div className="space-y-2">
                {OPEN_SOURCE_DATA.sihBlueprints.map((bp) => (
                  <a
                    key={bp.name}
                    href={bp.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-2.5 border border-[var(--border-hairline)] hover:border-[var(--accent)] bg-[var(--bg-surface)] transition-colors no-underline"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-xs text-[var(--ink-primary)]">{bp.name}</span>
                      <ArrowUpRight className="w-3 h-3 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    </div>
                    <div className="font-mono text-[10px] text-[var(--accent)]">{bp.ministry}</div>
                    <p className="text-[11px] text-[var(--ink-secondary)] mt-1 leading-snug">{bp.note}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
