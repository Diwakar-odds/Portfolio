import React from 'react';
import type { ProjectCaseStudy } from '../data/portfolioData';

interface VisualProps {
  visualType: ProjectCaseStudy['visualType'];
  compact?: boolean;
}

/**
 * Bespoke, authentic Swiss engineering architecture schematics for each project.
 * Replaces cheesy AI-generated mockup images with interactive, readable system diagrams.
 */
export const ProjectVisual: React.FC<VisualProps> = ({ visualType, compact = false }) => {
  const heightClass = compact ? 'h-36 p-3' : 'h-60 sm:h-68 p-4';

  switch (visualType) {
    case 'pulsar':
      return (
        <div
          className={`relative w-full ${heightClass} border border-[var(--border-hairline)] bg-[var(--bg-void)] flex flex-col justify-between overflow-hidden`}
          role="img"
          aria-label="PULSAR dual-process architecture schematic: PySide6 host communicating via IPC to headless FastAPI GGUF core"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)]">
            <span>WIN32 JOB OBJECT // PARADIGM B</span>
            <span className="text-[var(--accent)]">OFFLINE GGUF</span>
          </div>

          <div className="grid grid-cols-11 items-center gap-1.5 my-auto">
            <div className="col-span-4 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2.5">
              <div className="text-[10px] font-mono text-[var(--ink-muted)]">PROC 01 // HOST</div>
              <div className="text-xs font-semibold text-[var(--ink-primary)] mt-0.5">PySide6 + 4D Orb</div>
              <div className="text-[10px] font-mono text-[var(--ink-secondary)] mt-1">Stealth Affinity</div>
            </div>

            <div className="col-span-3 flex flex-col items-center justify-center gap-1">
              <span className="text-[9px] font-mono text-[var(--accent)]">IPC / TOKEN</span>
              <div className="w-full h-px bg-[var(--accent)] relative">
                <span className="absolute right-0 -top-[3px] w-1.5 h-1.5 rotate-45 border-t border-r border-[var(--accent)]" />
              </div>
              <span className="text-[9px] font-mono text-[var(--ink-muted)]">localhost:5000</span>
            </div>

            <div className="col-span-4 border border-[var(--accent)] bg-[var(--accent-tint)] p-2.5">
              <div className="text-[10px] font-mono text-[var(--accent)]">PROC 02 // CORE</div>
              <div className="text-xs font-semibold text-[var(--ink-primary)] mt-0.5">FastAPI + Llama 3.1</div>
              <div className="text-[10px] font-mono text-[var(--ink-secondary)] mt-1">Whisper · 14 Agents</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--border-hairline)] text-[10px] font-mono text-[var(--ink-secondary)]">
            <span>AUDIO: pycaw -65%</span>
            <span>DAG: SQLite WAL</span>
            <span className="text-right">FILES: 993</span>
          </div>
        </div>
      );

    case 'contextgap':
      return (
        <div
          className={`relative w-full ${heightClass} border border-[var(--border-hairline)] bg-[var(--bg-void)] flex flex-col justify-between overflow-hidden`}
          role="img"
          aria-label="ContextGap cross-IDE sync diagram bridging VS Code, Cursor, Windsurf, and Antigravity"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)]">
            <span>VSIX v0.0.6 // ADAPTER BRIDGE</span>
            <span className="text-[var(--accent)]">SYNC &lt; 2S</span>
          </div>

          <div className="grid grid-cols-2 gap-2 my-auto">
            {['VS Code Copilot', 'Cursor IDE', 'Windsurf', 'Antigravity'].map((ide, idx) => (
              <div
                key={ide}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-2 flex items-center justify-between"
              >
                <span className="text-xs font-medium text-[var(--ink-primary)]">{ide}</span>
                <span className="text-[10px] font-mono text-[var(--accent)]">0{idx + 1}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)] text-[10px] font-mono text-[var(--ink-secondary)]">
            <span>MD5 WORKSPACE HASH</span>
            <span>GIST / CUSTOM REST</span>
          </div>
        </div>
      );

    case 'job-hunter':
      return (
        <div
          className={`relative w-full ${heightClass} border border-[var(--border-hairline)] bg-[var(--bg-void)] flex flex-col justify-between overflow-hidden`}
          role="img"
          aria-label="AI Job Hunter Python pipeline: ATS scraping to synonym scoring to Telegram alert"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)]">
            <span>PYTHON PIPELINE // MATCHER.PY</span>
            <span className="text-[var(--accent)]">THRESHOLD ≥ 30.0</span>
          </div>

          <div className="space-y-2 my-auto font-mono text-[11px]">
            <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5">
              <span className="text-[var(--ink-secondary)]">01. ats_scraper + hub_scraper</span>
              <span className="text-[var(--ink-muted)]">INGEST</span>
            </div>
            <div className="flex items-center justify-between border border-[var(--accent)] bg-[var(--accent-tint)] px-3 py-1.5">
              <span className="text-[var(--ink-primary)]">02. anchor_gate &amp; synonym_score()</span>
              <span className="text-[var(--accent)]">0–100</span>
            </div>
            <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5">
              <span className="text-[var(--ink-secondary)]">03. sqlite_ledger → telegram_bot</span>
              <span className="text-[var(--status-ok)]">PUSH</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)] text-[10px] font-mono text-[var(--ink-secondary)]">
            <span>SENIORITY GUARD: ON</span>
            <span>13 SRC MODULES</span>
          </div>
        </div>
      );

    case 'code-review':
      return (
        <div
          className={`relative w-full ${heightClass} border border-[var(--border-hairline)] bg-[var(--bg-void)] flex flex-col justify-between overflow-hidden`}
          role="img"
          aria-label="AI Code Review Studio architecture: Next.js explorer to NestJS API to PostgreSQL and LLM passes"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)]">
            <span>NEXT.JS + NESTJS // DOCKERIZED</span>
            <span className="text-[var(--accent)]">3 AUDIT LENSES</span>
          </div>

          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 my-auto font-mono text-[11px] space-y-1.5">
            <div className="text-[var(--ink-muted)]">// AiModule.runAudit(repoSnapshot)</div>
            <div className="flex justify-between text-[var(--ink-primary)]">
              <span>[SECURITY]</span>
              <span className="text-[var(--accent)]">JWT · SQLi · Secrets</span>
            </div>
            <div className="flex justify-between text-[var(--ink-primary)]">
              <span>[PERFORMANCE]</span>
              <span className="text-[var(--ink-secondary)]">N+1 · Complexity</span>
            </div>
            <div className="flex justify-between text-[var(--ink-primary)]">
              <span>[QUALITY]</span>
              <span className="text-[var(--ink-secondary)]">TypeORM · Modularity</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)] text-[10px] font-mono text-[var(--ink-secondary)]">
            <span>POSTGRES + TYPEORM</span>
            <span>93 FILES</span>
          </div>
        </div>
      );

    case 'jobjugaad':
      return (
        <div
          className={`relative w-full ${heightClass} border border-[var(--border-hairline)] bg-[var(--bg-void)] flex flex-col justify-between overflow-hidden`}
          role="img"
          aria-label="JobJugaad stack matrix: Next.js 16, Drizzle ORM, Upstash Redis, Supabase, Gemini"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)]">
            <span>NEXT.JS 16 + REACT 19 // PRODUCT</span>
            <span className="text-[var(--accent)]">108 FILES</span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-auto text-center font-mono text-[10px]">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2">
              <div className="text-[var(--ink-primary)] font-semibold">Drizzle</div>
              <div className="text-[var(--ink-muted)] mt-0.5">Postgres</div>
            </div>
            <div className="border border-[var(--accent)] bg-[var(--accent-tint)] p-2">
              <div className="text-[var(--accent)] font-semibold">Upstash</div>
              <div className="text-[var(--ink-primary)] mt-0.5">Rate Limit</div>
            </div>
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2">
              <div className="text-[var(--ink-primary)] font-semibold">Gemini</div>
              <div className="text-[var(--ink-muted)] mt-0.5">AI Engine</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)] text-[10px] font-mono text-[var(--ink-secondary)]">
            <span>SENTRY + SUPABASE SSR</span>
            <span>RAZORPAY READY</span>
          </div>
        </div>
      );

    case 'ollama-mcp':
      return (
        <div
          className={`relative w-full ${heightClass} border border-[var(--border-hairline)] bg-[var(--bg-void)] flex flex-col justify-between overflow-hidden`}
          role="img"
          aria-label="Ollama MCP stdio server and local Python agent architecture"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)]">
            <span>STDIO MCP // LOCAL GPU</span>
            <span className="text-[var(--accent)]">$0 TOKEN COST</span>
          </div>

          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 my-auto font-mono text-[11px] space-y-1">
            <div className="text-[var(--accent)]">$ mcp-tool: list_models()</div>
            <div className="text-[var(--ink-primary)]">→ qwen2.5-coder:7b [Q4_K_M]</div>
            <div className="text-[var(--ink-secondary)]">→ TOOL: run_code | read_file | save_job</div>
            <div className="text-[var(--ink-muted)]">→ endpoint: localhost:11434</div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)] text-[10px] font-mono text-[var(--ink-secondary)]">
            <span>ZOD SCHEMA VALIDATED</span>
            <span>FASTAPI AGENT</span>
          </div>
        </div>
      );

    case 'tea-spill':
      return (
        <div
          className={`relative w-full ${heightClass} border border-[var(--border-hairline)] bg-[var(--bg-void)] flex flex-col justify-between overflow-hidden`}
          role="img"
          aria-label="Tea Spill web and Capacitor Android OTA architecture"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)]">
            <span>VITE + CAPACITOR // ANDROID</span>
            <span className="text-[var(--accent)]">125 COMMITS</span>
          </div>

          <div className="grid grid-cols-2 gap-2 my-auto font-mono text-[11px]">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
              <div className="text-[var(--ink-primary)] font-semibold">Web + Vitest</div>
              <div className="text-[var(--ink-muted)] text-[10px] mt-1">Netlify OTA host</div>
            </div>
            <div className="border border-[var(--accent)] bg-[var(--accent-tint)] p-2.5">
              <div className="text-[var(--accent)] font-semibold">Android Shell</div>
              <div className="text-[var(--ink-primary)] text-[10px] mt-1">Capacitor sync</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)] text-[10px] font-mono text-[var(--ink-secondary)]">
            <span>SUPABASE BACKEND</span>
            <span>15.6K LOC</span>
          </div>
        </div>
      );

    case 'brain-buddy':
    default:
      return (
        <div
          className={`relative w-full ${heightClass} border border-[var(--border-hairline)] bg-[var(--bg-void)] flex flex-col justify-between overflow-hidden`}
          role="img"
          aria-label="Smiley RBAC and Brain Buddy platform architecture"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)]">
            <span>POSTGRESQL + RBAC // EXPRESS</span>
            <span className="text-[var(--accent)]">100 COMMITS</span>
          </div>

          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 my-auto font-mono text-[11px] space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[var(--ink-primary)]">Smiley Food App</span>
              <span className="text-[var(--accent)]">83 commits</span>
            </div>
            <div className="text-[var(--ink-secondary)] text-[10px]">OTP Auth · Admin Orders · PostgreSQL</div>
            <div className="flex justify-between pt-1 border-t border-[var(--border-hairline)]">
              <span className="text-[var(--ink-primary)]">Brain Buddy</span>
              <span className="text-[var(--ink-muted)]">17 commits</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)] text-[10px] font-mono text-[var(--ink-secondary)]">
            <span>NORMALIZED SQL</span>
            <span>REACT + NODE</span>
          </div>
        </div>
      );

    case 'tune-flow':
      return (
        <div
          className={`relative w-full ${heightClass} border border-[var(--border-hairline)] bg-[var(--bg-void)] flex flex-col justify-between overflow-hidden`}
          role="img"
          aria-label="TuneFlow Web Audio 10-band biquad EQ and Express MongoDB streaming architecture"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)]">
            <span>WEB AUDIO // 10-BAND BIQUAD EQ</span>
            <span className="text-[var(--accent)]">FFT 2048</span>
          </div>

          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 my-auto font-mono text-[11px] space-y-1.5">
            <div className="flex justify-between text-[var(--ink-primary)]">
              <span>60Hz → 16kHz Peaking Nodes</span>
              <span className="text-[var(--accent)]">DSP CHAIN</span>
            </div>
            <div className="flex justify-between text-[var(--ink-secondary)] text-[10px]">
              <span>Express + Helmet + RateLimit</span>
              <span>MongoDB + Presets</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)] text-[10px] font-mono text-[var(--ink-secondary)]">
            <span>TONE.JS + SUPABASE</span>
            <span>8.5K LOC</span>
          </div>
        </div>
      );

    case 'chatflow':
      return (
        <div
          className={`relative w-full ${heightClass} border border-[var(--border-hairline)] bg-[var(--bg-void)] flex flex-col justify-between overflow-hidden`}
          role="img"
          aria-label="ChatFlow Socket.io real-time messaging and Simple-Peer WebRTC call architecture"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)]">
            <span>EXPRESS 5 + SOCKET.IO // MERN</span>
            <span className="text-[var(--accent)]">WEBRTC P2P</span>
          </div>

          <div className="grid grid-cols-2 gap-2 my-auto font-mono text-[11px]">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
              <div className="text-[var(--ink-primary)] font-semibold">Socket Rooms</div>
              <div className="text-[var(--ink-muted)] text-[10px] mt-1">Typing · Read · Broadcast</div>
            </div>
            <div className="border border-[var(--accent)] bg-[var(--accent-tint)] p-2.5">
              <div className="text-[var(--accent)] font-semibold">Simple-Peer Call</div>
              <div className="text-[var(--ink-primary)] text-[10px] mt-1">P2P Audio + Video</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)] text-[10px] font-mono text-[var(--ink-secondary)]">
            <span>SWAGGER /DOCS + JWT</span>
            <span>4.9K LOC</span>
          </div>
        </div>
      );
  }
};
