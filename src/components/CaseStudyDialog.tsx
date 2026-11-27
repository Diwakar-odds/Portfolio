import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, GitBranch, Layers, Terminal, X } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';

interface CaseStudyDialogProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

type ModalTab = 'overview' | 'architecture' | 'code';

export const CaseStudyDialog: React.FC<CaseStudyDialogProps> = ({ project, onClose, onSelectProject }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [selectedNodeIdx, setSelectedNodeIdx] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      setActiveTab('overview');
      setSelectedNodeIdx(0);
      setCopiedCode(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    // Fallback for browsers lacking closedBy="any"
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

    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, [onClose]);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject = currentIdx >= 0 && currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : PROJECTS[0];

  const handleCopyCode = async () => {
    if (!project) return;
    try {
      await navigator.clipboard.writeText(project.codeSnippet.code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="case-study-dialog-title"
      className="w-[min(94vw,64rem)] bg-[var(--bg-surface)] text-[var(--ink-primary)] border border-[var(--border-strong)]"
    >
      {project && (
        <div className="flex flex-col max-h-[88dvh]">
          {/* Sticky Header Bar */}
          <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-[var(--border-hairline)] bg-[var(--bg-void)]">
            <div>
              <div className="font-mono text-xs text-[var(--accent)]">
                CASE STUDY {project.index} // {project.categoryLabel} · {project.year}
              </div>
              <h1 id="case-study-dialog-title" className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] mt-1">
                {project.title}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-1">{project.tagline}</p>
            </div>

            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close case study"
              className="p-2.5 border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Interactive Tab Switcher */}
          <div role="tablist" aria-label="Case study sections" className="flex border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 sm:px-6 gap-2 overflow-x-auto">
            {[
              { id: 'overview', label: '01. Overview & Impact' },
              { id: 'architecture', label: '02. System Architecture' },
              { id: 'code', label: '03. Source Snippet' },
            ].map((t) => {
              const selected = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(t.id as ModalTab)}
                  className={`py-3 px-3 font-mono text-xs uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'border-[var(--accent)] text-[var(--accent)] font-semibold'
                      : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Scrollable Body */}
          <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 space-y-4">
                  <ProjectVisual visualType={project.visualType} />
                  <div className="border border-[var(--border-hairline)] bg-[var(--bg-void)] p-4">
                    <div className="font-mono text-[11px] uppercase text-[var(--ink-muted)]">Verified Codebase Scale</div>
                    <div className="font-mono text-sm font-semibold text-[var(--ink-primary)] mt-1">
                      {project.scaleMetric}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase text-[var(--ink-muted)] mb-2">Technology Stack</div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-xs px-2.5 py-1 border border-[var(--border-hairline)] bg-[var(--bg-void)] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div className="border-l-2 border-[var(--border-strong)] pl-4">
                    <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">Problem Statement</h2>
                    <p className="text-sm sm:text-base text-[var(--ink-secondary)] mt-1 leading-relaxed">{project.problem}</p>
                  </div>

                  <div className="border-l-2 border-[var(--accent)] pl-4">
                    <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">Engineering Solution</h2>
                    <p className="text-sm sm:text-base text-[var(--ink-primary)] mt-1 leading-relaxed">{project.solution}</p>
                  </div>

                  <div>
                    <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)] mb-3">
                      Key Architectural Decisions
                    </h2>
                    <ul className="space-y-2.5">
                      {project.engineeringHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]">
                          <span className="font-mono text-[var(--accent)] mt-0.5" aria-hidden="true">
                            →
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-5">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--ink-secondary)]">
                  <Layers className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>Click any pipeline tier below to inspect its exact runtime responsibility:</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {project.architectureNodes.map((node, idx) => {
                    const active = idx === selectedNodeIdx;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNodeIdx(idx)}
                        className={`text-left p-4 border transition-colors cursor-pointer ${
                          active
                            ? 'border-[var(--accent)] bg-[var(--accent-tint)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-void)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="font-mono text-[10px] uppercase text-[var(--accent)]">{node.role}</div>
                        <div className="font-bold text-sm text-[var(--ink-primary)] mt-1">{node.label}</div>
                      </button>
                    );
                  })}
                </div>

                {project.architectureNodes[selectedNodeIdx] && (
                  <div className="border border-[var(--border-strong)] bg-[var(--bg-void)] p-5">
                    <div className="font-mono text-xs text-[var(--accent)]">
                      NODE 0{selectedNodeIdx + 1} // {project.architectureNodes[selectedNodeIdx].role}
                    </div>
                    <h2 className="text-xl font-bold text-[var(--ink-primary)] mt-1">
                      {project.architectureNodes[selectedNodeIdx].label}
                    </h2>
                    <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
                      {project.architectureNodes[selectedNodeIdx].detail}
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'code' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-void)] px-4 py-2.5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--ink-secondary)]">
                    <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span id="dialog-code-caption">{project.codeSnippet.filename}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[var(--border-hairline)] font-mono text-xs text-[var(--ink-primary)] hover:border-[var(--accent)] cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--status-ok)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Snippet</span>
                      </>
                    )}
                  </button>
                </div>

                <pre
                  role="region"
                  aria-labelledby="dialog-code-caption"
                  tabIndex={0}
                  className="p-4 sm:p-5 border border-[var(--border-hairline)] bg-[var(--bg-void)] font-mono text-xs sm:text-sm text-[var(--ink-primary)] overflow-x-auto leading-relaxed"
                >
                  <code>{project.codeSnippet.code}</code>
                </pre>
              </div>
            )}
          </div>

          {/* Sticky Modal Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-t border-[var(--border-hairline)] bg-[var(--bg-void)]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[var(--border-hairline)] font-mono text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[var(--border-hairline)] font-mono text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent)] text-[var(--accent-ink)] font-mono text-xs font-semibold uppercase tracking-wider hover:opacity-90 no-underline accent-fill"
            >
              <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Source on GitHub ↗</span>
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
};
