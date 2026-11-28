import React, { useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import { INTERNSHIP_EXPERIENCE, OPEN_SOURCE_DATA, PROFILE, PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';

interface TerminalDossierProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
  onToggleTheme: () => void;
}

interface LogEntry {
  cmd: string;
  output: string[];
}

const QUICK_COMMANDS = ['whoami', 'experience', 'ls projects', 'inspect pulsar', 'oss', 'skills', 'resume', 'theme', 'clear'];

export const TerminalDossier: React.FC<TerminalDossierProps> = ({ onSelectProject, onToggleTheme }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<LogEntry[]>([
    {
      cmd: 'whoami',
      output: [
        `${PROFILE.name} — ${PROFILE.roleTitle}`,
        `Education: ${PROFILE.education.degree} @ ${PROFILE.education.college} (${PROFILE.education.period})`,
        `Focus: Python FastAPI Backends, Local LLM/GGUF Orchestration, Multi-Agent Systems, TypeScript Tooling`,
      ],
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const runCommand = (rawCmd: string) => {
    const clean = rawCmd.trim();
    if (!clean) return;
    const lower = clean.toLowerCase();

    if (lower === 'clear') {
      setHistory([]);
      return;
    }

    let lines: string[] = [];

    if (lower === 'help') {
      lines = [
        'Available commands:',
        '  whoami            -> Identity, degree & role summary',
        '  experience / exp  -> Spiral Infra (Team CogniBloom) internship details',
        '  ls projects       -> List all 10 verified systems',
        '  inspect <name>    -> Open interactive case study modal (e.g. inspect pulsar)',
        '  oss               -> ECSoC 2026 & GitHub PR breakdown',
        '  skills            -> Core Python / AI / Backend / Frontend stack',
        '  resume            -> Open Diwakar_Chaurasia_Resume.pdf',
        '  contact           -> Print email, GitHub, LinkedIn & LeetCode',
        '  theme             -> Switch Obsidian Dark / Archival Paper theme',
        '  clear             -> Clear terminal output',
      ];
    } else if (lower === 'experience' || lower === 'exp') {
      lines = [
        `${INTERNSHIP_EXPERIENCE.company} (${INTERNSHIP_EXPERIENCE.team}) — ${INTERNSHIP_EXPERIENCE.role}`,
        `Duration : ${INTERNSHIP_EXPERIENCE.period} (${INTERNSHIP_EXPERIENCE.mode})`,
        'Focus    : FastAPI/DRF backends, Groq/Gemini Socratic SSE, Neon pgvector HNSW,',
        '           Celery + Redis Streams, Google OAuth/2FA, React/TypeScript Studio UI',
      ];
    } else if (lower === 'whoami') {
      lines = [
        `${PROFILE.name} | ${PROFILE.roleTitle}`,
        `Current  : ${INTERNSHIP_EXPERIENCE.role} @ ${INTERNSHIP_EXPERIENCE.company} (${INTERNSHIP_EXPERIENCE.period})`,
        `${PROFILE.education.degree} · ${PROFILE.education.college} (${PROFILE.education.cgpa})`,
        `Status: ${PROFILE.availability}`,
      ];
    } else if (lower === 'ls' || lower === 'ls projects') {
      lines = PROJECTS.map((p) => `[${p.index}] ${p.id.padEnd(16)} | ${p.title.padEnd(24)} | ${p.scaleMetric}`);
    } else if (lower.startsWith('inspect ')) {
      const target = lower.replace('inspect ', '').trim();
      const match = PROJECTS.find((p) => p.id.includes(target) || p.title.toLowerCase().includes(target));
      if (match) {
        lines = [`Opening case study dialog for ${match.title} (${match.repoUrl})...`];
        onSelectProject(match);
      } else {
        lines = [`No system matching "${target}". Run "ls projects" to list IDs.`];
      }
    } else if (lower === 'oss') {
      lines = [
        `${OPEN_SOURCE_DATA.program} — ${OPEN_SOURCE_DATA.role}`,
        `ECSoC26 PRs: ${OPEN_SOURCE_DATA.ecsocPrCount} | Total tracked PRs: ${OPEN_SOURCE_DATA.totalTrackedPrs}`,
        'Top repos: nensii21/devlink (39), Ganesh-403/semantic-plagiarism-detector (18),',
        '           krushit1307/CampusConnect (16), eshaanag/CommitIQ--- (14), neeru24/eco-buddy-ai (12)',
      ];
    } else if (lower === 'skills') {
      lines = [
        'PYTHON & AI : Python, FastAPI, LangGraph, MCP Protocol, llama.cpp/GGUF, Faster-Whisper, PyTorch',
        'DATA & BACK : PostgreSQL, SQLite WAL, Redis, Docker, NestJS, Node.js, Supabase',
        'FRONTEND    : TypeScript, React, Next.js, Tailwind CSS, VS Code Extension API, PySide6',
      ];
    } else if (lower === 'contact') {
      lines = [
        `Email    : ${PROFILE.email}`,
        `GitHub   : ${PROFILE.github}`,
        `LinkedIn : ${PROFILE.linkedin}`,
        `LeetCode : ${PROFILE.leetcode}`,
      ];
    } else if (lower === 'resume') {
      window.open(PROFILE.resumePdf, '_blank', 'noopener,noreferrer');
      lines = [`Opened ${PROFILE.resumePdf} in new tab.`];
    } else if (lower === 'theme') {
      onToggleTheme();
      lines = ['Toggled color scheme between Obsidian Carbon and Archival Paper.'];
    } else {
      lines = [`Command not recognized: "${clean}". Type "help" or click a command chip above.`];
    }

    setHistory((prev) => [...prev.slice(-6), { cmd: clean, output: lines }]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <section id="cli" className="py-16 sm:py-24 border-b border-[var(--border-hairline)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-4">
            <div className="font-mono-label text-[var(--accent)]">// 04. INTERACTIVE SHELL</div>
            <h2 className="text-section-lg font-bold text-[var(--ink-primary)]">
              Query the <span className="font-serif-italic font-normal">Dossier</span>
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              Prefer keyboard speed over scrolling? Run live dossier commands below or use{' '}
              <kbd className="font-mono px-1.5 py-0.5 border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs">
                Ctrl+K
              </kbd>{' '}
              anywhere on the page.
            </p>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="font-mono text-xs px-2.5 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  $ {cmd}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 border border-[var(--border-strong)] bg-[var(--bg-surface)]">
            {/* Terminal Chrome */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border-hairline)] bg-[var(--bg-void)]">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--ink-secondary)]">
                <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>diwakar@kanpur-node: ~/portfolio</span>
              </div>
              <span className="font-mono text-[10px] text-[var(--ink-muted)]">TYPE &quot;help&quot;</span>
            </div>

            {/* Output Scroll */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="p-4 sm:p-5 min-h-64 max-h-96 overflow-y-auto font-mono text-xs sm:text-sm space-y-4 cursor-text"
            >
              {history.map((entry, idx) => (
                <div key={`${entry.cmd}-${idx}`} className="space-y-1">
                  <div className="flex items-center gap-2 text-[var(--accent)]">
                    <span>guest@diwakar:~$</span>
                    <span className="text-[var(--ink-primary)]">{entry.cmd}</span>
                  </div>
                  <div className="pl-3 border-l border-[var(--border-hairline)] text-[var(--ink-secondary)] space-y-0.5">
                    {entry.output.map((line, lineIdx) => (
                      <div key={lineIdx} className="whitespace-pre-wrap break-words">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <form onSubmit={onSubmit} className="flex items-center gap-2 pt-1">
                <label htmlFor="cli-input" className="text-[var(--accent)] shrink-0">
                  guest@diwakar:~$
                </label>
                <input
                  id="cli-input"
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="type command (e.g. help, oss, inspect pulsar)..."
                  className="w-full bg-transparent text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
