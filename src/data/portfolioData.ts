export type ProjectCategory = 'ai-systems' | 'python-backend' | 'full-stack' | 'devtools';

export interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
  detail: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  shortLabel: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  featured: boolean;
  scaleMetric: string;
  problem: string;
  solution: string;
  engineeringHighlights: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  visualType:
    | 'pulsar'
    | 'contextgap'
    | 'job-hunter'
    | 'code-review'
    | 'jobjugaad'
    | 'tea-spill'
    | 'ollama-mcp'
    | 'brain-buddy';
  architectureNodes: ArchitectureNode[];
  codeSnippet: {
    filename: string;
    language: string;
    code: string;
  };
}

export const PROFILE = {
  name: 'Diwakar Chaurasia',
  shortName: 'Diwakar',
  monogram: 'DC',
  roleTitle: 'Python Developer & AI Systems Engineer',
  headlineLine1: 'DIWAKAR',
  headlineLine2: 'CHAURASIA',
  subStatementLead: 'Engineering',
  subStatementItalic1: 'autonomous',
  subStatementMid: 'Python backends, multi-agent',
  subStatementItalic2: 'intelligence,',
  subStatementEnd: 'and systems that ship.',
  location: 'Kanpur / Deoria, India',
  timezoneLabel: 'IST · UTC+05:30',
  education: {
    degree: 'B.Tech in Computer Science & Engineering',
    college: 'Kanpur Institute of Technology, Kanpur (AKTU)',
    period: '2023 — 2027',
    cgpa: '7.5 / 10',
  },
  availability: 'Open for Python Backend & AI Engineering Internships / 2027 Roles',
  email: 'diwakar7412@gmail.com',
  github: 'https://github.com/Diwakar-odds',
  linkedin: 'https://www.linkedin.com/in/diwakar-chaurasia2530',
  leetcode: 'https://leetcode.com/u/Diwakar_chaurasia/',
  resumePdf: '/assets/Diwakar_Chaurasia_Resume.pdf',
  portraitWebp: '/assets/diwakar-portrait.webp?v=2',
  portraitJpg: '/assets/diwakar-portrait.jpg?v=2',
  typingRoles: [
    'Python Backend Developer',
    'AI Systems Engineer',
    'AI Engineer & Developer',
    'Multi-Agent & LLM Architect',
    'Open Source Contributor',
  ],
};

export const MARQUEE_TOKENS = [
  'PYTHON 3.10+',
  'FASTAPI & ASYNCIO',
  'LANGGRAPH & AGENTIC DAGs',
  'LOCAL GGUF / LLAMA.CPP',
  'MODEL CONTEXT PROTOCOL',
  'PYTORCH & TRANSFORMERS',
  'RAG & VECTOR DBs',
  'PANDAS, NUMPY & EDA',
  'REST APIS & WEBSOCKETS',
  'TYPESCRIPT & NEXT.JS',
  'POSTGRESQL & REDIS',
  'DOCKER & GITHUB ACTIONS',
  'C++ & DSA (250+)',
  '197+ ECSoC26 OSS PRs',
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'pulsar',
    index: '01',
    shortLabel: 'PULSAR',
    title: 'PULSAR OS Suite',
    tagline: 'Dual-Process Windows AI Companion & 14-Agent Autonomous DAG Runtime',
    category: 'ai-systems',
    categoryLabel: 'AI Systems · Python OS',
    year: '2026',
    featured: true,
    scaleMetric: '63 commits · 766 source files',
    problem:
      'Browser-sandboxed chatbots cannot observe local OS context, orchestrate desktop tools offline, or guarantee clean process cleanup without leaking orphaned audio/LLM workers.',
    solution:
      'Architected Paradigm B process isolation separating a native PySide6 GUI host from a headless FastAPI/Uvicorn AI core guarded under a Win32 Kernel Job Object, running quantized GGUF models, Faster-Whisper STT, and a 14-agent swarm DAG planner.',
    engineeringHighlights: [
      'Strict process boundary: GUI host never imports torch, llama_cpp, or audio stacks; Core never touches PySide6.',
      '4-mode tiered web intelligence router (Background Grounding, Browser Action, Deep Research, Direct Chat).',
      'Reference-counted Windows CoreAudio ducking (-65% gain) with acoustic echo buffer and barge-in cancel.',
      'SQLite WAL workflow memory cache storing validated multi-agent DAG plans in %LOCALAPPDATA%\\PulsarAI.',
    ],
    stack: ['Python', 'FastAPI', 'PySide6', 'llama-cpp-python', 'Faster-Whisper', 'SQLite', 'React', 'Win32 API'],
    repoUrl: 'https://github.com/Diwakar-odds/Ai_Assistant',
    visualType: 'pulsar',
    architectureNodes: [
      {
        id: 'host',
        label: 'PySide6 GUI Host',
        role: 'Layer 01 · Native Desktop',
        detail: 'Floating 4D overlay + System Tray + SetWindowDisplayAffinity capture stealth.',
      },
      {
        id: 'ipc',
        label: 'Win32 Job + HTTP/IPC',
        role: 'Layer 02 · Supervisor',
        detail: 'Token-authenticated local IPC bridge and zero-orphan kernel lifecycle guard.',
      },
      {
        id: 'core',
        label: 'Headless AI Core',
        role: 'Layer 03 · FastAPI / GGUF',
        detail: 'Llama 3.1 8B Q4_K_M routing, Faster-Whisper STT, EdgeTTS & pycaw audio ducking.',
      },
      {
        id: 'swarm',
        label: '14-Agent DAG Swarm',
        role: 'Layer 04 · Orchestration',
        detail: 'Decomposes compound tasks into cached SQLite workflow graphs across specialized tools.',
      },
    ],
    codeSnippet: {
      filename: 'pulsar/frozen_entry.py',
      language: 'python',
      code: `# Strict Paradigm B Invariant:
# Host mode NEVER imports torch, llama_cpp, faster_whisper, or backend.
# Core mode NEVER imports PySide6 or QtWebEngine.

def main():
    multiprocessing.freeze_support()
    app_dir = _setup_frozen_environment()

    if "--core-subprocess" in sys.argv:
        # Spawned inside Win32 Kernel Job Object by CoreSupervisor
        from pulsar.core_runner import start_headless_core
        start_headless_core(app_dir)
    else:
        from pulsar.host_runner import start_native_host
        start_native_host(app_dir)`,
    },
  },
  {
    id: 'contextgap',
    index: '02',
    shortLabel: 'ContextGap',
    title: 'ContextGap Sync',
    tagline: 'Cross-IDE AI Conversation & Context Synchronization Engine (.vsix)',
    category: 'devtools',
    categoryLabel: 'DevTools · TypeScript',
    year: '2026',
    featured: true,
    scaleMetric: '27 files · 6 packaged .vsix builds',
    problem:
      'Switching machines between Cursor, Windsurf, VS Code Copilot, and Antigravity triggers "IDE Amnesia"—losing hours of architectural prompt context stored in disparate local workspace DBs.',
    solution:
      'Built a cross-IDE TypeScript extension and sync server featuring runtime IDE detection, adapter normalization, debounced SQLite/file watching, and pluggable GitHub Gist or self-hosted backend sync.',
    engineeringHighlights: [
      'Automated IDE environment detection (IdeDetector) routing to editor-specific storage adapters.',
      'MD5-hashed workspace keys ensuring deterministic cross-machine project matching without path collisions.',
      'Pluggable IStorageProvider abstraction supporting zero-server GitHub Gist or self-hosted Express API.',
      'Packaged and versioned through six iterative .vsix builds (v0.0.1 -> v0.0.6).',
    ],
    stack: ['TypeScript', 'VS Code API', 'Node.js', 'SQLite', 'GitHub Gist API', 'Crypto'],
    repoUrl: 'https://github.com/Diwakar-odds/AI_Chat_Sync',
    visualType: 'contextgap',
    architectureNodes: [
      {
        id: 'detect',
        label: 'IDE Detector',
        role: 'Discovery',
        detail: 'Identifies VS Code, Cursor, Windsurf, or Antigravity host and selects matching IIdeAdapter.',
      },
      {
        id: 'watcher',
        label: 'Storage Watcher',
        role: 'Event Stream',
        detail: 'Monitors local workspace state databases and diffs conversation snapshots.',
      },
      {
        id: 'hash',
        label: 'Workspace Hasher',
        role: 'Normalization',
        detail: 'Derives cross-OS workspaceId keys independent of Windows/Linux root drive letters.',
      },
      {
        id: 'provider',
        label: 'Gist / Custom Sync',
        role: 'Transport',
        detail: 'Push/pull encrypted context payloads in <2s via GitHub Gist or private REST server.',
      },
    ],
    codeSnippet: {
      filename: 'extension/src/extension.ts',
      language: 'typescript',
      code: `const detection: DetectionResult = detectIde();
ideAdapter = detection.adapter;

const workspaceName = workspaceFolders ? workspaceFolders[0].name : 'no-workspace';
workspaceId = crypto.createHash('md5').update(workspaceName).digest('hex');

watcher = new LocalStorageWatcher(context, ideAdapter, async () => {
  if (autoSyncEnabled && !isSyncing) {
    await pushState();
  }
});
await watcher.startWatching();`,
    },
  },
  {
    id: 'ai-job-hunter',
    index: '03',
    shortLabel: 'JobHunter',
    title: 'AI Job Hunter',
    tagline: 'Automated ATS Job Scraper, Synonym Scorer & Telegram Alert Daemon',
    category: 'python-backend',
    categoryLabel: 'Python Backend · Automation',
    year: '2026',
    featured: true,
    scaleMetric: '13 Python core modules · ~4.7K LOC',
    problem:
      'Freshers waste hours manually scanning ATS portals and job boards filled with mismatched senior roles or cross-domain noise.',
    solution:
      'Engineered an end-to-end Python pipeline combining ATS/hub scrapers, a generalized 0–100 multi-domain skill synonym & seniority matching engine, SQLite persistence, Telegram bot notifications, and a local web dashboard.',
    engineeringHighlights: [
      'Dynamic domain feature extraction with additive skill synonym maps across Tech, Core Eng, and Analytics.',
      'Universal relevance anchor gate & strict seniority filter guarding freshers against lead/director listings.',
      'Deduplicated SQLite job store feeding scheduled Windows/daemon polling and Telegram instant alerts.',
      'Conversational Gemini query layer (chat_bot.py) plus unit-tested generalized matcher.',
    ],
    stack: ['Python', 'BeautifulSoup4', 'SQLite', 'Telegram Bot API', 'Gemini AI', 'PyYAML', 'Rich'],
    repoUrl: 'https://github.com/Diwakar-odds/Ai_Job_Hunter',
    visualType: 'job-hunter',
    architectureNodes: [
      {
        id: 'scrapers',
        label: 'ATS & Hub Scrapers',
        role: 'Ingestion',
        detail: 'ats_scraper.py + hub_scraper.py harvest structured listings on schedule.',
      },
      {
        id: 'matcher',
        label: 'Synonym Scorer (0–100)',
        role: 'Filtering Engine',
        detail: 'Cross-domain anchor gate, seniority rejection, and 30.0 calibration threshold.',
      },
      {
        id: 'sqlite',
        label: 'SQLite Job Ledger',
        role: 'Persistence',
        detail: 'Tracks seen job hashes, match scores, application status, and export snapshots.',
      },
      {
        id: 'telegram',
        label: 'Telegram + Web UI',
        role: 'Delivery',
        detail: 'Pushes instant high-match role cards to Telegram and renders local analytics UI.',
      },
    ],
    codeSnippet: {
      filename: 'src/matcher.py',
      language: 'python',
      code: `# Core Scoring Invariants in matcher.py:
# - Dynamic Domain Feature Extraction (zero hardcoded branch tables)
# - Universal Relevance Anchor Gate prevents cross-domain pollution
# - Strict Seniority Filter guards freshers from senior/director roles
# - Fair 0 - 100 calibration with 30.0 minimum threshold

SKILL_SYNONYMS: dict[str, list[str]] = {
    'python': ['django', 'flask', 'fastapi', 'pandas', 'numpy', 'pytorch'],
    'fastapi': ['python', 'backend', 'api', 'rest api'],
    'postgresql': ['postgres', 'database', 'sql', 'rdbms'],
}`,
    },
  },
  {
    id: 'code-review-ai',
    index: '04',
    shortLabel: 'CodeReview',
    title: 'AI Code Review Studio',
    tagline: 'Full-Stack GitHub Repository Explorer & Automated Security/Quality Auditor',
    category: 'ai-systems',
    categoryLabel: 'AI Systems · Full-Stack',
    year: '2026',
    featured: true,
    scaleMetric: '93 source files · 4.2K LOC · Dockerized',
    problem:
      'Generic chat pastes strip repository structure—reviewers need full file-tree navigation paired with structured Security, Performance, and Quality feedback.',
    solution:
      'Built a Next.js App Router + NestJS + TypeORM + PostgreSQL platform with JWT authentication, GitHub repository ingestion, syntax-highlighted code explorer, configurable OpenAI-compatible review pipelines, and contextual codebase chat.',
    engineeringHighlights: [
      'Modular NestJS backend separating AuthModule, UsersModule, ProjectsModule, and AiModule.',
      'PostgreSQL relational persistence via TypeORM orchestrated cleanly with Docker Compose.',
      'Multi-lens review passes targeting security holes, performance bottlenecks, and maintainability.',
      'Documented system design and AI prompt governance in ARCHITECTURE.md and AI_USAGE.md.',
    ],
    stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'Docker', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Diwakar-odds/ai-code-review-assistant',
    visualType: 'code-review',
    architectureNodes: [
      {
        id: 'next',
        label: 'Next.js Explorer',
        role: 'Client UI',
        detail: 'File tree navigation, syntax highlighting, and interactive codebase chat panel.',
      },
      {
        id: 'nest',
        label: 'NestJS Modular API',
        role: 'Application Tier',
        detail: 'JWT guard + ProjectsModule + decoupled AiModule service providers.',
      },
      {
        id: 'pg',
        label: 'PostgreSQL + TypeORM',
        role: 'Docker Storage',
        detail: 'Persists users, connected repos, indexed snapshots, and review reports.',
      },
      {
        id: 'llm',
        label: 'Review Engine',
        role: 'AI Audit',
        detail: 'Structured Security, Performance, and Code Quality passes via OpenAI-compatible APIs.',
      },
    ],
    codeSnippet: {
      filename: 'ARCHITECTURE.md (NestJS Backend)',
      language: 'typescript',
      code: `// Modular NestJS Dependency Injection Layout
// AuthModule     -> JWT issuance & guard protection
// ProjectsModule -> GitHub URL ingestion & file indexing
// AiModule       -> Security / Performance / Quality prompts
// PostgreSQL     -> TypeORM entity persistence via docker-compose.yml`,
    },
  },
  {
    id: 'jobjugaad',
    index: '05',
    shortLabel: 'JobJugaad',
    title: 'JobJugaad Platform',
    tagline: 'AI Career Concierge Built with Next.js 16, Drizzle ORM, Redis & Gemini',
    category: 'full-stack',
    categoryLabel: 'Full-Stack · Startup Build',
    year: '2026',
    featured: true,
    scaleMetric: '108 files · 9.9K LOC · 18 commits',
    problem:
      'Indian college students juggle fragmented resume advice, rate-limited job tools, and unverified career trackers without unified workflow telemetry.',
    solution:
      'Engineered an ambitious full-stack career concierge featuring Supabase Auth, Drizzle ORM + Postgres schemas, Upstash Redis rate limiting, Sentry error monitoring, Razorpay checkout hooks, Three.js visuals, and Gemini AI career parsing.',
    engineeringHighlights: [
      'Typed Drizzle ORM schema over PostgreSQL paired with Supabase SSR session handling.',
      'Production observability & abuse protection via Sentry Next.js SDK and Upstash Redis ratelimit.',
      'Complete product engineering lifecycle including SRS documentation and pitch architecture.',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'Drizzle ORM', 'Upstash Redis', 'Gemini AI'],
    repoUrl: 'https://github.com/Diwakar-odds/JobJugaad',
    visualType: 'jobjugaad',
    architectureNodes: [
      {
        id: 'app',
        label: 'Next.js 16 + Three.js',
        role: 'Web Client',
        detail: 'React 19 App Router with Rapier/Three interactive layers and Sentry client telemetry.',
      },
      {
        id: 'edge',
        label: 'Upstash Rate Limiter',
        role: 'API Protection',
        detail: 'Redis-backed sliding-window throttling guarding Gemini AI & checkout routes.',
      },
      {
        id: 'db',
        label: 'Supabase + Drizzle ORM',
        role: 'Auth & Postgres',
        detail: 'Row-level auth sessions and strongly typed SQL migrations.',
      },
      {
        id: 'pay',
        label: 'Gemini + Razorpay',
        role: 'Intelligence & Billing',
        detail: 'AI career workflow orchestration integrated with India payment rails.',
      },
    ],
    codeSnippet: {
      filename: 'package.json (Core Stack)',
      language: 'json',
      code: `{
  "next": "16.2.10",
  "react": "19.2.4",
  "drizzle-orm": "^0.45.2",
  "@upstash/ratelimit": "^2.0.8",
  "@supabase/supabase-js": "^2.110.7",
  "@google/generative-ai": "^0.24.1",
  "@sentry/nextjs": "^10.67.0"
}`,
    },
  },
  {
    id: 'ollama-mcp',
    index: '06',
    shortLabel: 'OllamaMCP',
    title: 'Ollama MCP & Local Agent',
    tagline: 'Model Context Protocol Tool Server & Zero-API-Key Local Python Agent',
    category: 'python-backend',
    categoryLabel: 'Protocols · Local AI',
    year: '2026',
    featured: true,
    scaleMetric: 'MCP SDK + FastAPI · 1.6K LOC',
    problem:
      'Routing every code/drafting subtask to cloud LLM APIs burns token quotas and leaks local files when local GPUs sit idle.',
    solution:
      'Built an MCP stdio server exposing local Ollama models (list_models, generate, embeddings) alongside a Python FastAPI local agent loop powered by qwen2.5-coder:7b with sandboxed file, code-exec, and SQLite job tools.',
    engineeringHighlights: [
      'Typed Zod schemas over @modelcontextprotocol/sdk StdioServerTransport for IDE integration.',
      'ReAct-style single-tool deterministic loop in Python with HTTP 429 retry backoff.',
      'Zero external cloud keys required—runs completely offline against localhost:11434.',
    ],
    stack: ['Model Context Protocol', 'Python', 'FastAPI', 'Ollama', 'Node.js', 'Zod', 'SQLite'],
    repoUrl: 'https://github.com/Diwakar-odds',
    visualType: 'ollama-mcp',
    architectureNodes: [
      {
        id: 'client',
        label: 'IDE / Host Client',
        role: 'MCP Consumer',
        detail: 'Connects over StdioServerTransport to discover local model capabilities.',
      },
      {
        id: 'mcp',
        label: 'ollama-mcp-server',
        role: 'Protocol Bridge',
        detail: 'Zod-validated tool registry inspecting quantization, family, and parameter size.',
      },
      {
        id: 'agent',
        label: 'Python Tool Agent',
        role: 'ReAct Loop',
        detail: 'Parses TOOL/INPUT directives across read_file, run_code, search_web, and SQLite.',
      },
      {
        id: 'ollama',
        label: 'Local Ollama GPU',
        role: 'Inference',
        detail: 'Executes qwen2.5-coder:7b locally on port 11434 with zero token billing.',
      },
    ],
    codeSnippet: {
      filename: 'ollama-mcp-server/server.mjs',
      language: 'javascript',
      code: `const server = new McpServer({ name: "ollama", version: "1.0.0" });

server.tool(
  "list_models",
  "List all locally installed Ollama models with sizes and quantization.",
  {},
  async () => {
    const data = await ollamaGet("/api/tags");
    return { content: [{ type: "text", text: JSON.stringify(data.models, null, 2) }] };
  }
);`,
    },
  },
  {
    id: 'tea-spill',
    index: '07',
    shortLabel: 'TeaSpill',
    title: 'Tea Spill Mobile & Web',
    tagline: 'Campus Social Platform with Supabase, Vitest & Capacitor Android OTA',
    category: 'full-stack',
    categoryLabel: 'Full-Stack · Mobile',
    year: '2026',
    featured: false,
    scaleMetric: '125 commits · 53 files · 15.6K LOC',
    problem:
      'Campus communities needed an instant, low-latency anonymous feed shipping simultaneously to web and Android without slow app-store cycles.',
    solution:
      'Shipped a Vite + Supabase web platform wrapped with Capacitor Android, automated runtime config scripts, Android icon pipelines, Vitest unit tests, and Netlify OTA deployment.',
    engineeringHighlights: [
      '125 iterative commits spanning web runtime config, Capacitor sync scripts, and Vitest test coverage.',
      'Automated Android asset/SDK doctor scripts for reproducible mobile builds.',
      'Realtime Supabase backend paired with lean zero-bloat frontend delivery.',
    ],
    stack: ['JavaScript', 'Vite', 'Supabase', 'Capacitor Android', 'Vitest', 'Netlify'],
    repoUrl: 'https://github.com/Diwakar-odds/Tea_Spill',
    visualType: 'tea-spill',
    architectureNodes: [
      {
        id: 'vite',
        label: 'Vite Web Runtime',
        role: 'Static Core',
        detail: 'Fast bundle compiled and tested via Vitest before mobile/web sync.',
      },
      {
        id: 'cap',
        label: 'Capacitor Android',
        role: 'Native Shell',
        detail: 'Custom mobile-build.mjs & android-sdk-doctor scripts generating APK targets.',
      },
      {
        id: 'supa',
        label: 'Supabase Feed DB',
        role: 'Backend',
        detail: 'Handles anonymous campus threads, reactions, and moderation rules.',
      },
      {
        id: 'ota',
        label: 'Netlify OTA',
        role: 'Delivery',
        detail: 'Ships instant frontend updates without waiting on store re-submissions.',
      },
    ],
    codeSnippet: {
      filename: 'package.json (Mobile + Web Scripts)',
      language: 'json',
      code: `{
  "scripts": {
    "build": "vite build",
    "test": "vitest run",
    "mobile:prepare": "node scripts/mobile-build.mjs",
    "mobile:sync": "npm run mobile:prepare && node scripts/run-capacitor.mjs hosted sync android"
  }
}`,
    },
  },
  {
    id: 'smiley-brain',
    index: '08',
    shortLabel: 'Smiley',
    title: 'Smiley & Brain Buddy',
    tagline: 'PostgreSQL RBAC Ordering Platform + Closed-Loop Neuroplasticity Prototype',
    category: 'full-stack',
    categoryLabel: 'Full-Stack · Product',
    year: '2025',
    featured: false,
    scaleMetric: '100 commits combined · 17.3K LOC',
    problem:
      'Building production discipline across relational PostgreSQL permissions, OTP flows, and adaptive learning experiments.',
    solution:
      'Delivered Smiley Food App (React, Express, PostgreSQL, JWT/RBAC, order tracking, admin dashboard — 83 commits) alongside Brain Buddy (neuro-adaptive ritual & binaural soundscape platform — 17 commits).',
    engineeringHighlights: [
      'Role-Based Access Control (Customer / Vendor / Admin) backed by normalized PostgreSQL schemas.',
      'Transactional cart & order status pipeline with OTP verification.',
      'Brain Buddy explores binaural entrainment audio generation paired with adaptive prompt rituals.',
    ],
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Python', 'JWT / RBAC'],
    repoUrl: 'https://github.com/Diwakar-odds/smiley',
    visualType: 'brain-buddy',
    architectureNodes: [
      {
        id: 'ui',
        label: 'React Client + Admin',
        role: 'Frontend',
        detail: 'Role-gated storefront, live cart state, and order management views.',
      },
      {
        id: 'api',
        label: 'Express RBAC Layer',
        role: 'Auth & Middleware',
        detail: 'JWT + OTP authentication enforcing strict role permissions on routes.',
      },
      {
        id: 'sql',
        label: 'PostgreSQL Relational DB',
        role: 'Storage',
        detail: 'Normalized users, menus, orders, and transactional status logs.',
      },
      {
        id: 'audio',
        label: 'Brain Buddy Audio',
        role: 'Companion Lab',
        detail: 'Generative entrainment studio & structured morning cognitive rituals.',
      },
    ],
    codeSnippet: {
      filename: 'Smiley / RBAC Architecture',
      language: 'javascript',
      code: `// Role-gated Express middleware pattern
router.patch('/orders/:id/status',
  authenticateJWT,
  requireRole(['admin', 'kitchen']),
  validateOrderTransition,
  orderController.updateStatus
);`,
    },
  },
];

export const OPEN_SOURCE_DATA = {
  program: 'Elite Coders Summer of Code (ECSoC 2026)',
  role: 'Open Source Contributor & Campus Ambassador',
  ecsocPrCount: '197+',
  totalTrackedPrs: '300',
  topRepos: [
    { name: 'nensii21/devlink', prs: 39, focus: 'Developer Platform' },
    { name: 'Ganesh-403/semantic-plagiarism-detector', prs: 18, focus: 'NLP & Similarity' },
    { name: 'krushit1307/CampusConnect', prs: 16, focus: 'Full-Stack Web' },
    { name: 'eshaanag/CommitIQ---', prs: 14, focus: 'Git & AI Tooling' },
    { name: 'neeru24/eco-buddy-ai', prs: 12, focus: 'AI Sustainability' },
    { name: 'GauravKarakoti/SecureFlow', prs: 11, focus: 'Security & Auth' },
    { name: 'Karan-Raj-KR/crewai-recipes', prs: 10, focus: 'Multi-Agent CrewAI' },
    { name: 'Dev1822/paySphere', prs: 10, focus: 'TypeScript Backend' },
    { name: 'Muskankr/AI-Resume-Analyzer', prs: 8, focus: 'Resume NLP' },
  ],
  credentials: [
    { label: 'LeetCode & HackerRank', value: '250+ Problems Solved', note: 'DSA, Graphs, DP & SQL' },
    { label: 'HackerRank Verified', value: 'SQL (Advanced) & SWE Intern', note: 'Certified Assessments' },
    { label: 'IIT Guwahati (C&A Club)', value: 'Data Science & ML', note: 'Program Certification' },
    { label: 'Shiprocket Decoder', value: '91% Signal Score', note: 'Technical Assessment' },
  ],
  sihBlueprints: [
    {
      name: 'AeroCast (SIH 2026 · PS-26077)',
      ministry: 'Ministry of Earth Sciences (NCMRWF)',
      note: 'Hackathon system blueprint for hyper-local severe weather nowcasting (ConvLSTM + Attention + IMDAA/DEM ingestion).',
      repo: 'https://github.com/Diwakar-odds/AeroCast-SIH2026',
    },
    {
      name: 'AeroTwin AI (SIH 2026 · PS-26249)',
      ministry: 'Ministry of Defence (DSSC)',
      note: 'Hackathon architecture prototype for fleet predictive maintenance & Bi-LSTM Remaining Useful Life (RUL) modeling.',
      repo: 'https://github.com/Diwakar-odds/AeroTwin-AI-SIH26249',
    },
  ],
};

export interface SkillGroup {
  id: string;
  title: string;
  items: {
    name: string;
    projectIds: string[];
  }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'python-ai',
    title: '01 // Python & AI Engineering',
    items: [
      { name: 'Python', projectIds: ['pulsar', 'ai-job-hunter', 'ollama-mcp', 'smiley-brain'] },
      { name: 'FastAPI', projectIds: ['pulsar', 'ollama-mcp'] },
      { name: 'GGUF / llama.cpp', projectIds: ['pulsar', 'ollama-mcp'] },
      { name: 'LangGraph / Agents', projectIds: ['pulsar', 'ollama-mcp'] },
      { name: 'MCP Protocol', projectIds: ['pulsar', 'ollama-mcp'] },
      { name: 'Faster-Whisper / Audio', projectIds: ['pulsar'] },
      { name: 'Gemini / OpenAI APIs', projectIds: ['ai-job-hunter', 'code-review-ai', 'jobjugaad'] },
      { name: 'PyTorch / NLP', projectIds: ['pulsar', 'smiley-brain'] },
    ],
  },
  {
    id: 'backend-data',
    title: '02 // Backend, Data & Infra',
    items: [
      { name: 'PostgreSQL', projectIds: ['code-review-ai', 'jobjugaad', 'smiley-brain'] },
      { name: 'SQLite / WAL', projectIds: ['pulsar', 'contextgap', 'ai-job-hunter'] },
      { name: 'Redis / Rate Limit', projectIds: ['jobjugaad'] },
      { name: 'Docker', projectIds: ['code-review-ai'] },
      { name: 'NestJS / Node.js', projectIds: ['code-review-ai', 'smiley-brain', 'ollama-mcp'] },
      { name: 'Supabase', projectIds: ['jobjugaad', 'tea-spill'] },
    ],
  },
  {
    id: 'frontend-tools',
    title: '03 // Frontend & Developer Tooling',
    items: [
      { name: 'TypeScript', projectIds: ['contextgap', 'code-review-ai', 'jobjugaad'] },
      { name: 'React / Next.js', projectIds: ['pulsar', 'code-review-ai', 'jobjugaad', 'smiley-brain'] },
      { name: 'VS Code Extension API', projectIds: ['contextgap'] },
      { name: 'Tailwind CSS', projectIds: ['code-review-ai', 'jobjugaad'] },
      { name: 'Vite / Vitest', projectIds: ['tea-spill'] },
      { name: 'PySide6 / Desktop', projectIds: ['pulsar'] },
    ],
  },
];

export const TIMELINE = [
  {
    year: '2026',
    phase: 'Systems, Desktop AI & Open Source Scale',
    location: 'Kanpur / Remote',
    summary:
      'Architected PULSAR (dual-process Windows AI companion with local GGUF + 14-agent DAG swarm), shipped 6 .vsix releases of ContextGap IDE sync, built Ollama MCP tooling & AI Code Review Studio, and contributed 197+ ECSoC26 open-source PRs across Python, AI, and TypeScript repos.',
    tags: ['Paradigm B IPC', 'MCP', 'ECSoC26', 'SIH 2026 Blueprints'],
  },
  {
    year: '2025',
    phase: 'Full-Stack Production & Applied Automation',
    location: 'Kanpur Institute of Technology',
    summary:
      'Built Smiley Food App (83 commits, PostgreSQL + JWT/RBAC), Brain Buddy neuro-adaptive web platform, Tea Spill web + Capacitor Android app (125 commits), and AI Job Hunter automated ATS matcher + Telegram notifier.',
    tags: ['PostgreSQL', 'FastAPI', 'React', 'Capacitor Android'],
  },
  {
    year: '2023—2024',
    phase: 'B.Tech CSE Foundations & Core CS',
    location: 'KIT Kanpur (AKTU)',
    summary:
      'Started B.Tech in Computer Science & Engineering. Mastered DSA (250+ LeetCode & HackerRank problems), OOP, DBMS, Operating Systems, and SQL (HackerRank Advanced), transitioning from scripting to production software architecture.',
    tags: ['DSA', 'Python', 'C++', 'SQL Advanced', 'OS & DBMS'],
  },
];
