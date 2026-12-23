import type { TechLogoId } from '../components/TechLogos';

export type RoleLens = 'all' | 'ai' | 'systems' | 'backend' | 'frontend';

export interface ProjectMetric {
  label: string;
  value: string;
  note: string;
}

export interface ProjectRecord {
  slug: string;
  name: string;
  code: string;
  year: string;
  role: string;
  category: 'AI & Reliability' | 'Low-Level Cores' | 'Econometrics & Data';
  badge: string;
  headline: string;
  summary: string;
  architectureNote: string;
  highlights: string[];
  tags: string[];
  stats: ProjectMetric[];
  githubUrl: string;
  liveUrl?: string;
  graphType?: 'catizen' | 'illuminati' | 'vayusutra';
  cliCommand?: string;
}

export interface StackTabItem {
  name: string;
  proof: string;
  logoId: TechLogoId;
  roleTags: Array<Exclude<RoleLens, 'all'>>;
  href?: string;
  projectSlug?: string;
}

export interface StackTabGroup {
  id: 'languages' | 'ai' | 'infra' | 'web';
  label: string;
  eyebrow: string;
  summary: string;
  rows: Array<{
    title: string;
    items: StackTabItem[];
  }>;
}

export interface EducationRole {
  period: string;
  kind: 'EDUCATION' | 'LEADERSHIP' | 'ENGINEERING';
  title: string;
  org: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface JourneyChapter {
  index: string;
  short: string;
  projectSlug: string;
  eyebrow: string;
  title: string;
  description: string;
  metric: string;
  ctaLabel: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const PROFILE = {
  brandLeft: 'ARYAN',
  brandRight: 'SYSTEMS',
  fullName: 'Aryan Vishwakarma',
  handle: 'Aryanxp1',
  leetcode: 'aizen_xp',
  alias: 'Aizen-x',
  roleLine: 'AI Systems & Low-Level Engineer',
  institution: 'MMMUT, Gorakhpur',
  degree: 'B.Tech Computer Science & Engineering',
  location: 'Gorakhpur, India',
  timezone: 'Asia/Kolkata · GMT+05:30',
  email: 'vishwakarmaaryan606@gmail.com',
  avatarUrl: 'https://avatars.githubusercontent.com/u/171780741?v=4',
  creed: 'Data is chaotic until structured; systems are fragile until bounded.',
  mantra: 'Code like Senku, think like Aizen.',
  githubUrl: 'https://github.com/Aryanxp1',
  linkedinUrl: 'https://www.linkedin.com/in/aryan-vishwakarma-8973a3327/',
  xUrl: 'https://x.com/Aryanbd0u',
  leetcodeUrl: 'https://leetcode.com/u/aizen_xp/',
  dsaUrl: 'https://github.com/Aryanxp1/DSA-Solutions',
  cfUrl: 'https://github.com/Aryanxp1/Codeforces-Solution',
  legacySiteUrl: 'https://aryanxp1.github.io/',
  repoCount: '38+',
  contributionCount: 5600,
  announcement: {
    pill: 'NEW',
    text: 'CATIZEN (93.3% R@5) & ChimeDrop (299-LOC Rust) shipped',
    cta: 'Inspect telemetry',
    targetSlug: 'catizen',
  },
  cliSnippets: [
    {
      id: 'catizen',
      label: 'CATIZEN',
      cmd: 'git clone https://github.com/Aryanxp1/catizen.git',
    },
    {
      id: 'chimedrop',
      label: 'ChimeDrop',
      cmd: 'git clone https://github.com/Aryanxp1/chimedrop.git',
    },
    {
      id: 'contact',
      label: 'Contact',
      cmd: 'mailto:vishwakarmaaryan606@gmail.com',
    },
  ],
};

export const FLAGSHIP_PROJECTS: ProjectRecord[] = [
  {
    slug: 'catizen',
    name: 'CATIZEN',
    code: 'SYS_01 // OPS',
    year: '2026',
    role: 'Fail-Closed Autonomous Orchestrator',
    category: 'AI & Reliability',
    badge: '93.3% R@5',
    headline: '5-stage fail-closed orchestrator uniting fix memory, CI gates & K8s ops.',
    summary:
      'Unified Autonomous Engineering Engine combining an L0–L3 hybrid BM25 + dense vector fix memory (270+ indexed fixes, 93.3% Recall@5), deterministic CI gatekeeping, and SHA-256 verified Kubernetes ops triage.',
    architectureNote:
      'Redacts secrets and PII prior to lookup, fuses lexical BM25 with dense embeddings, gates every proposed diff deterministically, and seals outcomes under SHA-256 audit manifests with zero false claims.',
    highlights: [
      '270+ verified engineering fixes indexed in L0–L3 hybrid memory',
      '93.3% Recall@5 beating standalone BM25 (74.2%) and dense-only (81.4%)',
      '9/9 automated ops verification checks passing with 0% false claims',
      'Fail-closed SHA-256 manifest auditing on every remediation cycle',
    ],
    tags: ['Python 3.12', 'TypeScript', 'Kubernetes', 'BM25 + Vector', 'SHA-256 Audit'],
    stats: [
      { label: 'Recall@5', value: '93.3%', note: '270+ verified fixes' },
      { label: 'False Claims', value: '0%', note: 'Fail-closed audit' },
      { label: 'Ops Checks', value: '9/9', note: 'Automated gate pass' },
    ],
    githubUrl: 'https://github.com/Aryanxp1/catizen',
    liveUrl: 'https://catizen-b4p7.onrender.com/',
    graphType: 'catizen',
    cliCommand: 'catizen verify --manifest sha256 --fail-closed',
  },
  {
    slug: 'illuminati',
    name: 'Illuminati',
    code: 'SYS_02 // CHAOS',
    year: '2026',
    role: 'Agent Reliability Observatory',
    category: 'AI & Reliability',
    badge: '12/12 ARS',
    headline: 'Bifrost × Tavily reliability observatory with deterministic chaos injection.',
    summary:
      'End-to-end AI agent observatory separating Maxim Bifrost multi-provider gateway routing from the Tavily retrieval plane. Features AgentBench ARS chaos arenas (12/12 passing), strict token-budget governance, and a Rich Web CLI at /terminal.',
    architectureNote:
      'Injects controlled HTTP 503 and 429 upstream faults mid-turn to prove backup pool routing keeps p95 failover latency at 118ms with zero dropped turns.',
    highlights: [
      '12/12 AgentBench ARS chaos suites verified under 503/429 fault injection',
      '118ms p95 Bifrost failover vs 482ms single-provider timeout spikes',
      '365 audited commits with 15/15 failover & token-budget test specs',
      'Live interactive Web CLI observability deck exposed at /terminal',
    ],
    tags: ['FastAPI', 'Bifrost Gateway', 'Tavily', 'Chaos Eng', 'Web CLI'],
    stats: [
      { label: 'Chaos Suites', value: '12/12', note: 'AgentBench ARS' },
      { label: 'Failover p95', value: '118ms', note: '0 dropped turns' },
      { label: 'Commits', value: '365', note: 'Audited history' },
    ],
    githubUrl: 'https://github.com/Aryanxp1/illuminati',
    liveUrl: 'https://illuminati-u2kk.onrender.com/',
    graphType: 'illuminati',
    cliCommand: 'chaos inject --http 503 --target primary_llm',
  },
  {
    slug: 'vayusutra',
    name: 'VayuSutra-APIx',
    code: 'SYS_03 // CPI-24',
    year: '2026',
    role: 'MoSPI CPI 2024 Airfare Intelligence',
    category: 'Econometrics & Data',
    badge: 'SIH26056',
    headline: 'National airfare intelligence & inflation indexing built to MoSPI CPI 2024.',
    summary:
      'Smart India Hackathon 2026 (SIH26056) platform replacing naive 30-day manual sampling with Jevons elementary geometric mean indices and modified Laspeyres route weighting across Indian aviation corridors.',
    architectureNote:
      'Eliminates arithmetic spike distortion during festive/surge peaks (−41% distortion reduction) with automated DGCA corridor reconciliation and booking-window elasticity modeling.',
    highlights: [
      'Implements Jevons geometric mean + modified Laspeyres route weights',
      '−41% reduction in surge-window spike distortion vs naive mean',
      'Corridor volatility analytics across DEL–BOM, BLR–DEL, BOM–GOI',
      'Live FastAPI + SciPy + Statsmodels econometrics pipeline',
    ],
    tags: ['FastAPI', 'Statsmodels', 'SciPy', 'MoSPI CPI 2024', 'Jevons Index'],
    stats: [
      { label: 'Track', value: 'SIH26', note: 'SIH26056 spec' },
      { label: 'Distortion', value: '−41%', note: 'vs naive mean' },
      { label: 'Standard', value: 'CPI-24', note: 'DGCA reconciled' },
    ],
    githubUrl: 'https://github.com/Aryanxp1/VayuSutra-APIx',
    liveUrl: 'https://vayusutra-apix.onrender.com/',
    graphType: 'vayusutra',
    cliCommand: 'cpi compute --index jevons --weight laspeyres',
  },
  {
    slug: 'chimedrop',
    name: 'ChimeDrop',
    code: 'SYS_04 // RUST',
    year: '2026',
    role: '299-LOC Zero-Crate Audio Codec',
    category: 'Low-Level Cores',
    badge: '299 LOC',
    headline: 'Encodes short secrets into pentatonic wind-chime audio in one Rust file.',
    summary:
      'Built for Code Olympics Winter 2026 Sprint Lane — a single-file 299/300 LOC zero-crate Rust codec (src/main.rs) encoding text such as Wi-Fi keys and pairing codes into pentatonic harmonic chimes.',
    architectureNote:
      'Pure Rust stdlib DSP synthesis and spectral decoding designed to fail closed on ambient noise bursts rather than emitting corrupted or hallucinated bytes.',
    highlights: [
      '299/300 LOC single-file architecture in pure Rust stdlib',
      '0 external crates — instant deterministic reproducible builds',
      '0/300 wrong decodes across sprint evaluation trials',
      'Cross-platform v1.0.1 release binaries shipped cleanly',
    ],
    tags: ['Rust Stdlib', 'Audio DSP', '299 LOC', 'Zero Crates', 'Fail-Closed'],
    stats: [
      { label: 'Code Size', value: '299', note: 'Lines in main.rs' },
      { label: 'Crates', value: '0', note: 'Pure stdlib' },
      { label: 'False Decodes', value: '0/300', note: 'Fail-closed DSP' },
    ],
    githubUrl: 'https://github.com/Aryanxp1/chimedrop',
    cliCommand: 'chimedrop encode "pairing-key" --scale pentatonic',
  },
  {
    slug: 'edgemed',
    name: 'EdgeMed',
    code: 'SYS_05 // EDGE',
    year: '2026',
    role: 'Offline AES-256 Clinical Vector RAG',
    category: 'AI & Reliability',
    badge: '77/77 OK',
    headline: 'Air-gapped AES-256 SQLCipher + Qdrant Edge clinical vector memory.',
    summary:
      'Offline-first encrypted clinical retrieval system pairing AES-256 SQLCipher storage with quantized 384-d FastEmbed ONNX embeddings and Qdrant Edge local vector indexing — zero cloud telemetry.',
    architectureNote:
      'Designed for privacy-critical field environments where outbound network calls are disallowed and encryption at rest is strictly non-negotiable.',
    highlights: [
      '77/77 automated pytest verification suite passing',
      'AES-256 SQLCipher encrypted persistence at rest',
      'Local quantized 384-d FastEmbed ONNX + Qdrant Edge search',
      'Zero external cloud calls or telemetry leaks',
    ],
    tags: ['Python 3.12', 'SQLCipher', 'Qdrant Edge', 'ONNX 384-d', 'AES-256'],
    stats: [
      { label: 'Tests', value: '77/77', note: 'Pytest verified' },
      { label: 'Encryption', value: 'AES-256', note: 'SQLCipher at rest' },
      { label: 'Embeddings', value: '384-d', note: 'Local ONNX' },
    ],
    githubUrl: 'https://github.com/Aryanxp1/edgemed',
    liveUrl: 'https://Aryanxp1.github.io/edgemed-synthetic-demo/',
    cliCommand: 'edgemed query --offline --cipher sqlcipher-256',
  },
  {
    slug: 'impact-trace',
    name: 'ImpactTrace',
    code: 'SYS_06 // C++20',
    year: '2026',
    role: 'Zero-Dep C++20 Test-Impact Analyzer',
    category: 'Low-Level Cores',
    badge: '0 DEPS',
    headline: 'Single-file C++20 dependency graph analyzer for CMake & CTest CI.',
    summary:
      'Zero-runtime-dependency C++20 engine parsing compile_commands.json and transitive header dependency graphs to identify impacted test targets safely without skipping required checks.',
    architectureNote:
      'Applies conservative widening whenever macro expansion or header evidence is incomplete — prioritizing CI soundness over fragile optimistic skipping.',
    highlights: [
      'Single-file binary with zero runtime external dependencies',
      'Direct compile_commands.json + transitive header graph parser',
      'Conservative widening prevents false-negative skipped tests',
      'Drop-in speedup layer for large CMake/CTest pipelines',
    ],
    tags: ['C++20', 'CMake', 'CTest', 'AST / Graph', 'Zero Deps'],
    stats: [
      { label: 'Runtime Deps', value: '0', note: 'Single binary' },
      { label: 'Standard', value: 'C++20', note: 'CMake / CTest' },
      { label: 'Policy', value: 'Safe', note: 'Conservative widen' },
    ],
    githubUrl: 'https://github.com/Aryanxp1/impact-trace',
    cliCommand: 'impact-trace --cc compile_commands.json --ctest',
  },
];

export const EXTENDED_PROJECTS: ProjectRecord[] = [
  {
    slug: 'veripr',
    name: 'VeriPR',
    code: 'EXT_01 // EVAL',
    year: '2026',
    role: 'Grounded PR Reviewer & Safe-Patch Agent',
    category: 'AI & Reliability',
    badge: 'QUOTED',
    headline: 'Quote-anchored agentic code review with observation citations.',
    summary:
      'Grounded PR reviewer and safe-patch agent linking every finding directly to exact line quotes and Future AGI traceAI evaluation loops.',
    architectureNote: 'Rejects uncited review findings before rendering PR comments.',
    highlights: ['Quote anchoring', 'Observation citations', 'Safe-patch loop'],
    tags: ['Python', 'PR Review', 'Trace Evals'],
    stats: [
      { label: 'Mode', value: 'Cited', note: 'Quote anchored' },
      { label: 'Loop', value: 'traceAI', note: 'Eval backed' },
      { label: 'Safety', value: 'Patch', note: 'Bounded diffs' },
    ],
    githubUrl: 'https://github.com/Aryanxp1/veripr',
  },
  {
    slug: 'lockdown',
    name: 'Lockdown',
    code: 'EXT_02 // SQLITE',
    year: '2026',
    role: 'Air-Gapped Hackathon & Judging OS',
    category: 'Low-Level Cores',
    badge: '31 TABLES',
    headline: '31 SQLite tables and 58 HTTP routes with zero pip dependencies.',
    summary:
      'Self-contained multi-stage competition and judging OS running cleanly inside air-gapped Docker environments with pure Python stdlib.',
    architectureNote: 'Eliminates external pip/network failure points during live events.',
    highlights: ['31 SQLite tables', '58 routes', '0 pip dependencies'],
    tags: ['Python 3.12', 'SQLite', 'Docker', 'Air-Gapped'],
    stats: [
      { label: 'Tables', value: '31', note: 'SQLite schema' },
      { label: 'Routes', value: '58', note: 'HTTP endpoints' },
      { label: 'Pip Deps', value: '0', note: 'Pure stdlib' },
    ],
    githubUrl: 'https://github.com/Aryanxp1/Lockdown',
    liveUrl: 'https://lockdown-1-3tuu.onrender.com/',
  },
  {
    slug: 'forge',
    name: 'FORGE',
    code: 'EXT_03 // WAL',
    year: '2026',
    role: 'Crash-Safe WAL + TF-IDF Engine',
    category: 'Low-Level Cores',
    badge: 'CRC32',
    headline: 'Append-only WAL storage with os.fsync() and CRC32 verification.',
    summary:
      'Pure Python stdlib local storage and TF-IDF search engine distributed as a single executable .pyz artifact.',
    architectureNote: 'Replays append-only segments deterministically after abrupt process kills.',
    highlights: ['WAL + os.fsync()', 'CRC32 checksums', 'Single .pyz artifact'],
    tags: ['Python Stdlib', 'WAL', 'CRC32', 'TF-IDF'],
    stats: [
      { label: 'Durability', value: 'fsync', note: 'WAL commits' },
      { label: 'Integrity', value: 'CRC32', note: 'Per record' },
      { label: 'Artifact', value: '.pyz', note: 'Single file' },
    ],
    githubUrl: 'https://github.com/Aryanxp1/forge',
  },
  {
    slug: 'proofbench',
    name: 'ProofBench',
    code: 'EXT_04 // TS',
    year: '2026',
    role: 'Governed Coding Agent & Freshness Probes',
    category: 'AI & Reliability',
    badge: '36 SPECS',
    headline: 'TypeScript coding agent pairing Bifrost failover with Vitest gates.',
    summary:
      'Deterministic agent harness combining multi-provider routing with pre-execution freshness probes and 36 Vitest regression checks.',
    architectureNote: 'Validates live context freshness before permitting mutating tool calls.',
    highlights: ['Real failover', 'Freshness probes', '36 Vitest specs'],
    tags: ['TypeScript', 'Bifrost', 'Tavily', 'Vitest'],
    stats: [
      { label: 'Specs', value: '36', note: 'Vitest passed' },
      { label: 'Routing', value: 'Failover', note: 'Bifrost plane' },
      { label: 'Probes', value: 'Live', note: 'Tavily fresh' },
    ],
    githubUrl: 'https://github.com/Aryanxp1/proofbench',
  },
  {
    slug: 'solva',
    name: 'Solva',
    code: 'EXT_05 // SLM',
    year: '2026',
    role: 'Local-First ETL Drift Remediation',
    category: 'Econometrics & Data',
    badge: 'OLLAMA',
    headline: 'Detects streaming ETL drift and drafts contract-guarded fixes.',
    summary:
      'Local-first AI pipeline clustering streaming schema/distribution anomalies and proposing safe remediation via local Ollama SLMs.',
    architectureNote: 'Keeps schema diagnostics and sensitive datasets entirely local.',
    highlights: ['Anomaly clustering', 'Contract gates', 'Local SLM'],
    tags: ['Python', 'Ollama', 'Streamlit', 'ETL'],
    stats: [
      { label: 'Inference', value: 'Local', note: 'Ollama SLM' },
      { label: 'Guards', value: 'Strict', note: 'Schema contracts' },
      { label: 'UI', value: 'Live', note: 'Streamlit ops' },
    ],
    githubUrl: 'https://github.com/Aryanxp1/Solva',
  },
  {
    slug: 'resilix',
    name: 'ResiliX',
    code: 'EXT_06 // OPS',
    year: '2026',
    role: 'Safety-Gated Chaos Stress Injector',
    category: 'Low-Level Cores',
    badge: 'KILLSWITCH',
    headline: 'Target-allowlisted chaos injector with token buckets & killswitch.',
    summary:
      'Controlled fault-injection framework scoring p95/p99 service recovery with strict target allowlists and concurrency caps.',
    architectureNote: 'Global killswitch aborts all active fault workers in under 50ms.',
    highlights: ['Token-bucket caps', 'Global killswitch', 'p95/p99 scoring'],
    tags: ['Python 3.11+', 'Chaos Ops', 'p99 Telemetry'],
    stats: [
      { label: 'Scope', value: 'Allowlist', note: 'Safety gated' },
      { label: 'Abort', value: 'Global', note: 'Killswitch' },
      { label: 'Metrics', value: 'p95/99', note: 'Recovery SLA' },
    ],
    githubUrl: 'https://github.com/Aryanxp1/ResiliX',
  },
];

export const ALL_PROJECTS: ProjectRecord[] = [...FLAGSHIP_PROJECTS, ...EXTENDED_PROJECTS];

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    index: '01',
    short: 'CONVERGE',
    projectSlug: 'catizen',
    eyebrow: '01 // SIGNAL INGESTION',
    title: 'Six engineering planes into one deterministic core.',
    description:
      'Python 3.12, Rust, C++20, Kubernetes, Bifrost, and SQLCipher converge cleanly — hover or drag across the strands to pluck live telemetry.',
    metric: '38+ public repos · 5,600+ contributions',
    ctaLabel: 'Inspect CATIZEN',
  },
  {
    index: '02',
    short: 'VERIFY',
    projectSlug: 'catizen',
    eyebrow: '02 // CATIZEN FINGERPRINT',
    title: 'Redact secrets, retrieve fixes, verify with SHA-256.',
    description:
      'CATIZEN fuses BM25 lexical matching with dense vectors across 270+ verified engineering fixes — hitting 93.3% Recall@5 with zero false claims.',
    metric: 'catizen_v5 · 93.3% Recall@5 · 9/9 checks',
    ctaLabel: 'Open Recall@K Chart',
  },
  {
    index: '03',
    short: 'CHAOS',
    projectSlug: 'illuminati',
    eyebrow: '03 // ILLUMINATI OBSERVATORY',
    title: 'Hover any live trace packet across four active systems.',
    description:
      'Move your cursor over the pulsing orbital clusters to lock the tactical reticle and inspect simulated endpoint telemetry, latency, and failover state.',
    metric: '12/12 AgentBench ARS · 118ms p95 failover',
    ctaLabel: 'Inspect Illuminati',
  },
  {
    index: '04',
    short: 'PIPELINE',
    projectSlug: 'vayusutra',
    eyebrow: '04 // VAYUSUTRA CPI-24',
    title: 'From raw volatile fares to defensible national indices.',
    description:
      'Built for SIH 2026 (SIH26056), chaining ingestion, Jevons elementary geometric means, and modified Laspeyres route weighting to suppress spike noise.',
    metric: '−41% surge distortion · MoSPI CPI 2024',
    ctaLabel: 'Open CPI-24 Graph',
  },
  {
    index: '05',
    short: 'ZERO-DEP',
    projectSlug: 'chimedrop',
    eyebrow: '05 // LOW-LEVEL CORES',
    title: 'Small surface area. Zero external black boxes.',
    description:
      'ChimeDrop (299-LOC Rust audio codec), EdgeMed (AES-256 SQLCipher 77/77 tests), and ImpactTrace (C++20 dependency graph analyzer) built straight on stdlib primitives.',
    metric: '0 crates · 0 pip deps · 0 runtime deps',
    ctaLabel: 'Inspect ChimeDrop',
  },
  {
    index: '06',
    short: 'VELOCITY',
    projectSlug: 'illuminati',
    eyebrow: '06 // COMPOUND PROOF',
    title: 'Systems shipped fast. Evidence verified even faster.',
    description:
      'Execution rigor compounds — every sprint ships reproducible builds, audited commits, and measurable reliability curves that hold outside demos.',
    metric: '365 commits · 15/15 specs · 0 dropped turns',
    ctaLabel: 'Explore All Systems',
  },
];

export const HERO_TECH_LOGOS: Array<{
  name: string;
  logoId: TechLogoId;
  tab: StackTabGroup['id'];
}> = [
  { name: 'Python', logoId: 'python', tab: 'languages' },
  { name: 'Rust', logoId: 'rust', tab: 'languages' },
  { name: 'C++20', logoId: 'cpp', tab: 'languages' },
  { name: 'TypeScript', logoId: 'typescript', tab: 'languages' },
  { name: 'PyTorch', logoId: 'pytorch', tab: 'ai' },
  { name: 'Qdrant', logoId: 'qdrant', tab: 'ai' },
  { name: 'FastAPI', logoId: 'fastapi', tab: 'ai' },
  { name: 'Kubernetes', logoId: 'kubernetes', tab: 'infra' },
  { name: 'Docker', logoId: 'docker', tab: 'infra' },
  { name: 'React', logoId: 'react', tab: 'web' },
];

export const EDUCATION_AND_ROLES: EducationRole[] = [
  {
    period: '2024 – 2028',
    kind: 'EDUCATION',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'Madan Mohan Malaviya University of Technology (MMMUT)',
    location: 'Gorakhpur, India',
    summary:
      'Focused on algorithms, operating systems, distributed reliability, statistical modeling, and applied AI engineering.',
    highlights: [
      'Core coursework: DSA, OS, DBMS, Computer Networks, Discrete Math',
      'Active competitive programmer (LeetCode: aizen_xp, Codeforces archive)',
    ],
  },
  {
    period: '2025 – PRESENT',
    kind: 'LEADERSHIP',
    title: 'Campus Ambassador',
    org: 'The Malaviyan Chess Society, MMMUT',
    location: 'Gorakhpur, India',
    summary:
      'Promoting strategic thinking and competitive chess culture across campus through events, outreach, and student tournaments.',
    highlights: [
      'Coordinates campus chess tournaments & community sessions',
      'Cross-functional leadership alongside full-time engineering builds',
    ],
  },
  {
    period: '2024 – PRESENT',
    kind: 'ENGINEERING',
    title: 'Systems, AI & Hackathon Builder',
    org: 'Independent · Open Source (Aryanxp1)',
    location: 'Remote / India',
    summary:
      'Shipping execution-verified AI agents, econometric pipelines, and zero-dependency Rust/C++20 tools across 38+ public repositories.',
    highlights: [
      '2nd Place Overall — Syntax Siege ’25 (Solo "Aizen-x" vs 3-member teams)',
      '5,600+ GitHub contributions · SIH 2026 · Code Olympics Winter ’26',
    ],
  },
];

export const COMPETITIVE_PROFILES: Array<{
  name: string;
  handle: string;
  detail: string;
  logoId: TechLogoId;
  href: string;
}> = [
  {
    name: 'LeetCode',
    handle: 'aizen_xp',
    detail: 'Algorithms · Graphs · DP',
    logoId: 'leetcode',
    href: PROFILE.leetcodeUrl,
  },
  {
    name: 'Codeforces Archive',
    handle: 'Aryanxp1',
    detail: 'Rated problem archive',
    logoId: 'codeforces',
    href: PROFILE.cfUrl,
  },
  {
    name: 'DSA Solutions',
    handle: 'GitHub Repo',
    detail: 'Structured topic-wise notes',
    logoId: 'github',
    href: PROFILE.dsaUrl,
  },
];

export const STACK_TABS: StackTabGroup[] = [
  {
    id: 'languages',
    label: 'Languages & Cores',
    eyebrow: 'FIRST-PRINCIPLES LANGUAGES & SYSTEMS',
    summary:
      'Strong typed foundations from zero-crate Rust DSP and single-binary C++20 analyzers to Python stdlib durability engines and strict TypeScript.',
    rows: [
      {
        title: 'Primary Languages',
        items: [
          { name: 'Python 3.12', proof: 'AI ops · FastAPI · WAL', logoId: 'python', roleTags: ['ai', 'backend', 'systems'], projectSlug: 'catizen' },
          { name: 'Rust', proof: '299-LOC zero-crate DSP', logoId: 'rust', roleTags: ['systems', 'backend'], projectSlug: 'chimedrop' },
          { name: 'C++20', proof: 'Zero-dep graph analyzer', logoId: 'cpp', roleTags: ['systems'], projectSlug: 'impact-trace' },
          { name: 'TypeScript', proof: 'Strict agents & web UI', logoId: 'typescript', roleTags: ['frontend', 'ai', 'backend'], projectSlug: 'proofbench' },
          { name: 'JavaScript', proof: 'ES2024 · Canvas engines', logoId: 'javascript', roleTags: ['frontend'], href: PROFILE.githubUrl },
        ],
      },
      {
        title: 'Core Foundations & Querying',
        items: [
          { name: 'SQL / SQLite', proof: '31 tables · AES-256', logoId: 'sql', roleTags: ['backend', 'systems'], projectSlug: 'lockdown' },
          { name: 'Bash / CLI', proof: 'Automation & ops', logoId: 'bash', roleTags: ['systems', 'backend'], projectSlug: 'catizen' },
          { name: 'CMake / CTest', proof: 'compile_commands.json', logoId: 'cmake', roleTags: ['systems'], projectSlug: 'impact-trace' },
          { name: 'Git', proof: '365+ commit audits', logoId: 'git', roleTags: ['systems', 'backend', 'frontend'], href: PROFILE.githubUrl },
          { name: 'GitHub', proof: '38+ open repositories', logoId: 'github', roleTags: ['systems', 'backend', 'ai', 'frontend'], href: PROFILE.githubUrl },
        ],
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI, RAG & Data',
    eyebrow: 'AUTONOMOUS AGENTS, VECTOR MEMORY & ECONOMETRICS',
    summary:
      'Fail-closed multi-provider orchestration, encrypted local semantic retrieval, streaming anomaly remediation, and MoSPI CPI 2024 modeling.',
    rows: [
      {
        title: 'AI Systems & Retrieval',
        items: [
          { name: 'PyTorch', proof: 'Model eval & inference', logoId: 'pytorch', roleTags: ['ai'], projectSlug: 'catizen' },
          { name: 'Qdrant Edge', proof: '384-d local vectors', logoId: 'qdrant', roleTags: ['ai', 'backend'], projectSlug: 'edgemed' },
          { name: 'FastEmbed ONNX', proof: 'Air-gapped embeddings', logoId: 'onnx', roleTags: ['ai', 'systems'], projectSlug: 'edgemed' },
          { name: 'Ollama SLMs', proof: 'Local ETL remediation', logoId: 'ollama', roleTags: ['ai'], projectSlug: 'solva' },
          { name: 'Bifrost Gateway', proof: '118ms chaos failover', logoId: 'bifrost', roleTags: ['ai', 'backend'], projectSlug: 'illuminati' },
        ],
      },
      {
        title: 'APIs, Data Science & Evals',
        items: [
          { name: 'FastAPI', proof: 'Production REST planes', logoId: 'fastapi', roleTags: ['backend', 'ai'], projectSlug: 'vayusutra' },
          { name: 'Tavily Plane', proof: 'Live retrieval freshness', logoId: 'tavily', roleTags: ['ai', 'backend'], projectSlug: 'illuminati' },
          { name: 'NumPy', proof: 'Vectorized transforms', logoId: 'numpy', roleTags: ['ai', 'backend'], projectSlug: 'vayusutra' },
          { name: 'SciPy', proof: 'Jevons & Laspeyres CPI', logoId: 'scipy', roleTags: ['ai', 'backend'], projectSlug: 'vayusutra' },
          { name: 'Pandas', proof: 'DGCA reconciliation', logoId: 'pandas', roleTags: ['ai', 'backend'], projectSlug: 'vayusutra' },
        ],
      },
    ],
  },
  {
    id: 'infra',
    label: 'Infra & Storage',
    eyebrow: 'RELIABILITY, CONTAINERS & CRASH-SAFE PERSISTENCE',
    summary:
      'Production-minded deployment, observability tracing, container orchestration, and encrypted local storage built to survive faults.',
    rows: [
      {
        title: 'Cloud, Ops & Telemetry',
        items: [
          { name: 'Kubernetes', proof: '9/9 ops checks (CATIZEN)', logoId: 'kubernetes', roleTags: ['backend', 'systems', 'ai'], projectSlug: 'catizen' },
          { name: 'Docker', proof: 'Air-gapped builds', logoId: 'docker', roleTags: ['backend', 'systems'], projectSlug: 'lockdown' },
          { name: 'Linux', proof: 'os.fsync() · POSIX ops', logoId: 'linux', roleTags: ['systems', 'backend'], projectSlug: 'forge' },
          { name: 'OpenTelemetry', proof: 'Agent trace evals', logoId: 'opentelemetry', roleTags: ['ai', 'backend'], projectSlug: 'veripr' },
          { name: 'GitHub Actions', proof: 'Deterministic CI gates', logoId: 'github', roleTags: ['systems', 'backend'], projectSlug: 'impact-trace' },
        ],
      },
      {
        title: 'Durability & Shipped Engines',
        items: [
          { name: 'SQLite / SQLCipher', proof: 'AES-256 · 31 tables', logoId: 'sqlite', roleTags: ['systems', 'backend'], projectSlug: 'edgemed' },
          { name: 'FORGE (WAL)', proof: 'fsync() + CRC32 .pyz', logoId: 'python', roleTags: ['systems', 'backend'], projectSlug: 'forge' },
          { name: 'ChimeDrop', proof: 'Fail-closed Rust codec', logoId: 'rust', roleTags: ['systems'], projectSlug: 'chimedrop' },
          { name: 'ImpactTrace', proof: 'C++20 test-impact CI', logoId: 'cpp', roleTags: ['systems'], projectSlug: 'impact-trace' },
          { name: 'ResiliX', proof: 'Allowlisted chaos ops', logoId: 'bash', roleTags: ['systems', 'backend'], projectSlug: 'resilix' },
        ],
      },
    ],
  },
  {
    id: 'web',
    label: 'Web, Motion & CP',
    eyebrow: 'HIGH-FPS INTERFACES & ALGORITHMIC RIGOR',
    summary:
      'Accessible, crisp frontend engineering powered by React 19, Tailwind CSS, GSAP/Canvas motion, plus verified competitive programming depth.',
    rows: [
      {
        title: 'Frontend & Creative Tech',
        items: [
          { name: 'React 19', proof: 'Component architecture', logoId: 'react', roleTags: ['frontend'], href: PROFILE.githubUrl },
          { name: 'Next.js', proof: 'Full-stack TypeScript', logoId: 'nextjs', roleTags: ['frontend', 'backend'], href: PROFILE.githubUrl },
          { name: 'Tailwind CSS', proof: 'Design-token systems', logoId: 'tailwind', roleTags: ['frontend'], href: PROFILE.githubUrl },
          { name: 'Vite', proof: 'Fast TS/ESM bundling', logoId: 'vite', roleTags: ['frontend'], href: PROFILE.githubUrl },
          { name: 'GSAP / Lenis', proof: 'Scroll choreography', logoId: 'gsap', roleTags: ['frontend'], href: PROFILE.githubUrl },
        ],
      },
      {
        title: 'Graphics & Competitive DSA',
        items: [
          { name: 'WebGL / Canvas', proof: 'Bayer dither · dot FX', logoId: 'webgl', roleTags: ['frontend'], href: PROFILE.githubUrl },
          { name: 'LeetCode', proof: 'Handle: aizen_xp', logoId: 'leetcode', roleTags: ['systems', 'backend', 'ai'], href: PROFILE.leetcodeUrl },
          { name: 'Codeforces', proof: 'DP · Graphs · Greedy', logoId: 'codeforces', roleTags: ['systems', 'backend'], href: PROFILE.cfUrl },
          { name: 'DSA Archive', proof: 'Structured repo notes', logoId: 'github', roleTags: ['systems', 'backend'], href: PROFILE.dsaUrl },
          { name: 'TypeScript UI', proof: 'Zero runtime guesswork', logoId: 'typescript', roleTags: ['frontend'], projectSlug: 'proofbench' },
        ],
      },
    ],
  },
];

export const MILESTONES = [
  {
    tag: '2025 // SOLO',
    title: '2nd Place Overall',
    org: 'Syntax Siege ’25 · CDC MMMUT',
    note: 'Competed solo as “Aizen-x” against 3-member squads.',
  },
  {
    tag: '2026 // SPRINT',
    title: 'Code Olympics Winter',
    org: 'ChimeDrop · Rust Stdlib',
    note: '299/300 LOC zero-crate codec · 0/300 wrong decodes.',
  },
  {
    tag: '2026 // NATIONAL',
    title: 'SIH 2026 (SIH26056)',
    org: 'VayuSutra-APIx · MoSPI CPI',
    note: 'Jevons + Laspeyres domestic airfare intelligence.',
  },
  {
    tag: '2025– // LEAD',
    title: 'Chess Ambassador',
    org: 'The Malaviyan Chess Society',
    note: 'Campus tournaments & strategic problem-solving culture.',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'Who is Aryan Vishwakarma (Aryanxp1)?',
    answer:
      'A B.Tech Computer Science & Engineering student at MMMUT Gorakhpur building fail-closed AI systems, econometric CPI pipelines, and zero-dependency low-level software in Python, Rust, C++20, and TypeScript.',
  },
  {
    question: 'Why emphasize zero-dependency engineering?',
    answer:
      'Minimal surface area eliminates fragile supply-chain churn and forces mastery of fundamentals — WAL commit boundaries, fsync durability, CRC32 checksums, audio DSP, and build dependency graphs. ChimeDrop ships in 299 lines of pure Rust; Lockdown runs 31 SQLite tables with zero pip installs.',
  },
  {
    question: 'How do you make AI agents reliable outside demos?',
    answer:
      'By separating multi-provider inference gateways (Bifrost) from live retrieval planes (Tavily), injecting deterministic 503/429 faults, redacting secrets before memory lookup, anchoring findings to execution quotes, and failing closed under SHA-256 verification manifests.',
  },
  {
    question: 'Where can I inspect live deployments and source code?',
    answer:
      'All 38+ public repositories live on github.com/Aryanxp1. Live Render/GitHub Pages demos for CATIZEN, Illuminati, VayuSutra-APIx, Lockdown, and EdgeMed are linked straight inside each project card and the slide-over Project Drawer.',
  },
  {
    question: 'What roles or collaborations are you open to?',
    answer:
      'Open for 2027 SWE, AI Systems, Reliability/Infrastructure, and Applied Data Engineering internships, research collaborations, and ambitious sprint builds. Reach out directly at vishwakarmaaryan606@gmail.com.',
  },
  {
    question: 'What does “Code like Senku, think like Aizen” mean?',
    answer:
      'Build from first principles down to every byte, checksum, and formula — while architecting systems several steps ahead of the failure modes they will meet in production.',
  },
];
