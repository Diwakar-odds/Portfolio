import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, FileText } from 'lucide-react';
import { PROFILE, TIMELINE } from '../data/portfolioData';

export const AboutTimeline: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !lineRef.current || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 80%',
            end: 'bottom 75%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-5 sm:py-6 border-b border-[var(--border-hairline)] lg:min-h-[calc(100dvh-3rem)] lg:flex lg:items-center"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Full Profile Photo + Balanced Metadata & Links Dossier */}
          <aside className="lg:col-span-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] flex flex-col justify-between">
            <div>
              <div className="px-3.5 py-2 border-b border-[var(--border-hairline)] flex items-center justify-between font-mono text-[10px] text-[var(--ink-muted)]">
                <span>FIG. 01 // ENGINEER DOSSIER</span>
                <span className="text-[var(--accent)]">KIT KANPUR</span>
              </div>

              <div className="p-3.5">
                {/* Full 4:3 original profile photo frame */}
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-void)] overflow-hidden aspect-[4/3]">
                  <picture>
                    <source srcSet={PROFILE.portraitWebp} type="image/webp" />
                    <img
                      src={PROFILE.portraitJpg}
                      alt="Full profile portrait of Diwakar Chaurasia"
                      width={1280}
                      height={959}
                      loading="lazy"
                      className="w-full h-full object-cover object-center contrast-105"
                    />
                  </picture>
                </div>

                <dl className="mt-3 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] font-mono text-[11px]">
                  <div className="py-1.5 flex justify-between gap-3">
                    <dt className="text-[var(--ink-muted)]">DEGREE</dt>
                    <dd className="text-[var(--ink-primary)] text-right">B.Tech CSE (2023–27)</dd>
                  </div>
                  <div className="py-1.5 flex justify-between gap-3">
                    <dt className="text-[var(--ink-muted)]">INSTITUTE</dt>
                    <dd className="text-[var(--ink-primary)] text-right">Kanpur Institute of Tech</dd>
                  </div>
                  <div className="py-1.5 flex justify-between gap-3">
                    <dt className="text-[var(--ink-muted)]">CGPA</dt>
                    <dd className="text-[var(--ink-primary)] text-right">{PROFILE.education.cgpa}</dd>
                  </div>
                  <div className="py-1.5 flex justify-between gap-3">
                    <dt className="text-[var(--ink-muted)]">LOCATION</dt>
                    <dd className="text-[var(--ink-primary)] text-right">Kanpur / Deoria, IN</dd>
                  </div>
                  <div className="py-1.5 flex justify-between gap-3">
                    <dt className="text-[var(--ink-muted)]">PRIMARY FOCUS</dt>
                    <dd className="text-[var(--accent)] text-right">Python · AI · Systems</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Bottom Verification Strip filling lower left space cleanly */}
            <div className="px-3.5 pb-3.5 pt-1 space-y-2">
              <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-void)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] no-underline"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-2.5 h-2.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-void)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] no-underline"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-2.5 h-2.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-void)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] no-underline"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight className="w-2.5 h-2.5" aria-hidden="true" />
                </a>
              </div>

              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2 border border-[var(--border-strong)] bg-[var(--bg-elevated)]/60 font-mono text-[11px] font-semibold text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors no-underline"
              >
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Full CV / Resume PDF</span>
                </span>
                <span>↗</span>
              </a>
            </div>
          </aside>

          {/* Right Column: Concise Narrative + Compact Single-Viewport Timeline */}
          <div className="lg:col-span-8 space-y-4">
            <div>
              <div className="font-mono-label text-[var(--accent)]">// 06. BACKGROUND &amp; TRAJECTORY</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] mt-1 leading-tight">
                From Console Scripts to <span className="font-serif-italic font-normal">Autonomous Systems</span>
              </h2>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed max-w-3xl">
                Computer Science undergraduate at Kanpur Institute of Technology (AKTU) building Python backends, local
                LLM/agent pipelines, cross-IDE TypeScript extensions, and database-backed software.
              </p>
            </div>

            <div className="timeline-container relative pl-6 space-y-2.5">
              <div
                className="absolute left-[6px] top-2 bottom-2 w-px bg-[var(--border-hairline)]"
                aria-hidden="true"
              />
              <div
                ref={lineRef}
                className="absolute left-[6px] top-2 bottom-2 w-px bg-[var(--accent)] origin-top"
                aria-hidden="true"
              />

              {TIMELINE.map((item) => (
                <article
                  key={item.year}
                  className="relative border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 sm:p-3.5"
                >
                  <span
                    className="absolute -left-[22px] top-4 w-2.5 h-2.5 border-2 border-[var(--accent)] bg-[var(--bg-void)]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">{item.year}</span>
                    <span className="font-mono text-[10px] text-[var(--ink-muted)]">{item.location}</span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-[var(--ink-primary)] mt-0.5 leading-snug">
                    {item.phase}
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-1 leading-snug">{item.summary}</p>

                  <div className="flex flex-wrap gap-1 mt-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-1.5 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-void)] text-[var(--ink-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
