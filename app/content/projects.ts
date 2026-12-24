import { getAsset } from './assets';

export type ProjectTier = 'flagship' | 'engineering' | 'archive';

export type ProjectClassification =
  | 'Private Research Project'
  | 'Private Engineering Project'
  | 'Public Research Project'
  | 'Public Engineering Project'
  | 'Proprietary Production System'
  | 'Experimental Prototype'
  | 'Team Hackathon Project'
  | 'Public Open-Source Project';

export type ProjectStatus =
  | 'Production - Active Role'
  | 'Production - Live'
  | 'Production - Shipped'
  | 'Research Prototype'
  | 'Research Internship'
  | 'Experimental Prototype'
  | 'Open Source - Live'
  | 'Archive - Prototype';

export type ProjectCategory =
  | 'Distributed AI & Production'
  | 'Applied AI & Education'
  | 'Agentic Research'
  | 'Memory & GraphRAG'
  | 'Clinical & Health AI'
  | 'E-Commerce & Web Systems'
  | 'Developer Tools'
  | 'Archive & Prototypes';

export interface ArchitectureModule {
  title: string;
  detail: string;
}

export interface EngineeringDecision {
  decision: string;
  rationale: string;
  tradeoff: string;
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface VisualEvidenceItem {
  type: 'image' | 'playground';
  src?: string;
  caption: string;
  playgroundType?: 'chimera' | 'family' | 'poll' | 'phoenix';
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'live' | 'github' | 'external';
}

export interface CuratedProject {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tier: ProjectTier;
  classification: ProjectClassification;
  classificationLabel?: string;
  category: ProjectCategory;
  status: ProjectStatus;
  timeframe: string;
  tagline: string;
  summary: string;
  role: string;
  problem: string;
  context: string;
  contributions: string[];
  teamContext: string;
  architectureSummary: string;
  architectureModules: ArchitectureModule[];
  decisions: EngineeringDecision[];
  challenges: ChallengeSolution[];
  outcomes: string[];
  tech: string[];
  highlights: { label: string; value: string }[];
  visualEvidence: VisualEvidenceItem[];
  links: ProjectLink[];
  keywords: string[];
  relatedProjectSlugs?: string[];
  researchConnections?: { label: string; desc: string; href: string }[];
}

export const curatedProjects: CuratedProject[] = [
  // =========================================================================
  // TIER 1: FLAGSHIP PROJECTS (Dedicated In-Depth Case Studies)
  // =========================================================================
  {
    slug: 'jaithraya',
    number: '01',
    title: 'Jaithraya - AI Career Automation Platform',
    shortTitle: 'Jaithraya',
    tier: 'flagship',
    classification: 'Proprietary Production System',
    classificationLabel: 'Proprietary Production System - Founding AI Engineer',
    category: 'Distributed AI & Production',
    status: 'Production - Active Role',
    timeframe: 'Oct 2026 - Present',
    tagline:
      'Proprietary production platform for visa-friendly job discovery, deterministic eligibility filtering, grounded tailored résumés, and asynchronous application workflows.',
    summary:
      'Serving as Founding AI Engineer at Jaithraya, owning backend system architecture, relational schema design, Redis/BullMQ worker pipelines, grounded résumé synthesis, FinOps telemetry, and production reliability.',
    role: 'Founding AI Engineer',
    problem:
      'Visa-constrained candidates lose hours navigating fragmented job boards and generic career tools, while unguarded LLM automation risks stale listings, uncontrolled inference spend, or unverified résumé edits.',
    context:
      'Architected inside a proprietary TypeScript monorepo separating public candidate experiences, internal operations workflows, and API/worker container roles (commercial internals, prompts, and customer data remain confidential).',
    contributions: [
      'Engineered multi-platform ATS job discovery with candidate clustering and cross-source deduplication to eliminate duplicate crawling and improve shortlist freshness.',
      'Architected concurrent LLM matching and grounded résumé tailoring workflows behind deterministic eligibility gates, cutting end-to-end processing turnaround substantially without inflating inference costs.',
      'Built deterministic DOCX/PDF document rendering with Cloudflare R2 object storage and transactional billing/email delivery (Stripe & Resend).',
      'Established structured PII redaction, role-isolated API and queue worker execution, error monitoring via Sentry, and AI/cloud cost-attribution visibility.'
    ],
    teamContext:
      'Primary backend, worker, schema, and platform infrastructure ownership as Founding AI Engineer, coordinating directly with leadership and operations teams.',
    architectureSummary:
      'Role-separated TypeScript web surfaces backed by a unified Express/Prisma API, PostgreSQL database, Redis/BullMQ asynchronous workers, and Cloudflare R2 storage.',
    architectureModules: [
      {
        title: 'Role-Separated Application Surfaces',
        detail:
          'Isolates candidate-facing web flows from internal review consoles and operational diagnostics without exposing privileged credentials in client bundles.'
      },
      {
        title: 'Multi-Source Discovery & Canonical Deduplication',
        detail:
          'Ingests and normalizes job supply across external ATS adapters with freshness checks, candidate clustering, and cross-source deduplication.'
      },
      {
        title: 'Eligibility Gating & Grounded Résumé Pipeline',
        detail:
          'Pairs deterministic visa/role screening with concurrent LLM tailoring, schema accuracy gates, and deterministic DOCX/PDF export.'
      },
      {
        title: 'Worker Isolation, Cost Attribution & Observability',
        detail:
          'Separates HTTP API serving from background Redis/BullMQ workers alongside Sentry error tracking, PII log redaction, and per-stage AI spend visibility.'
      }
    ],
    decisions: [
      {
        decision: 'Enforce source health and deduplication upstream of candidate matching',
        rationale:
          'Downstream matching and résumé tailoring lose reliability if raw job feeds contain duplicates or expired postings.',
        tradeoff:
          'Upfront normalization and deduplication complexity in exchange for higher shortlist precision.'
      },
      {
        decision: 'Gate AI synthesis behind deterministic eligibility rules',
        rationale:
          'Running LLMs over unfiltered job listings inflates token burn and obscures auditable screening decisions.',
        tradeoff:
          'Requires maintaining deterministic filtering rules upstream of generative stages.'
      },
      {
        decision: 'Use error-focused telemetry and strict log redaction before heavy distributed tracing',
        rationale:
          'Early production benefits most from zero-missed-exception alerts and zero PII leakage with minimal latency overhead.',
        tradeoff:
          'Fine-grained distributed span sampling can be layered in incrementally as scale grows.'
      }
    ],
    challenges: [
      {
        challenge: 'Eliminating duplicate postings and noise across overlapping ATS feeds',
        solution:
          'Introduced canonical fingerprinting, source health gates, and automated daily quality audits before shortlist delivery.'
      },
      {
        challenge: 'Preventing silent async worker failures across background queues',
        solution:
          'Added structured worker failure listeners, global async error propagation, and startup verification across API and worker roles.'
      }
    ],
    outcomes: [
      'Substantially reduced end-to-end matching and personalized résumé processing time at controlled inference cost via concurrency and deterministic pre-filtering.',
      'Reduced redundant job-source query volume across ATS discovery feeds through candidate clustering and canonical deduplication.',
      'Running live in production at jaithraya.com (internal code, schemas, operational queues, and customer records remain confidential).'
    ],
    tech: [
      'TypeScript',
      'Node.js / Express',
      'PostgreSQL / Prisma',
      'Redis / BullMQ',
      'Cloudflare R2',
      'Stripe & Resend',
      'Sentry / Structured Logs',
      'Chrome MV3'
    ],
    highlights: [
      { label: 'Classification', value: 'Proprietary Production System' },
      { label: 'Core Queue', value: 'PostgreSQL + Redis / BullMQ' },
      { label: 'Stage', value: 'Production Live' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/jaithraya-architecture.svg'),
        caption:
          'Sanitized high-level production architecture: role-separated surfaces, asynchronous BullMQ discovery/tailoring pipeline, and PostgreSQL/Redis spine.'
      }
    ],
    links: [
      { label: 'Visit Jaithraya', url: 'https://www.jaithraya.com/', kind: 'live' }
    ],
    keywords: ['jaithraya', 'founding engineer', 'bullmq', 'redis', 'postgresql', 'prisma', 'distributed', 'llm']
  },
  {
    slug: 'prakul',
    number: '02',
    title: 'PraKul - Digital Learning Ecosystem for Ayurveda Education',
    shortTitle: 'PraKul',
    tier: 'flagship',
    classification: 'Proprietary Production System',
    classificationLabel: 'Proprietary Production System - Sole Software Engineer',
    category: 'Applied AI & Education',
    status: 'Production - Live',
    timeframe: '2026',
    tagline:
      'End-to-end Next.js 16 + Turborepo BAMS platform uniting classical Sanskrit curriculum workspaces, deterministic SM-2 study recommendations, Three.js 3D anatomy labs, and explicit activation safety gates.',
    summary:
      'Engineered solely end-to-end across workspace architecture, Prisma/PostgreSQL data modeling, Clerk authentication, Razorpay learning-pass webhooks, Three.js 3D lab reconstructions, and deterministic adaptive study recommendations.',
    role: 'Sole Software Engineer (End-to-End Architecture)',
    problem:
      'BAMS medical students lack a unified browser platform combining reviewed NCISM chapter syllabi, Sanskrit shloka recitation tools, interactive anatomical 3D inspection, and active spaced-repetition review without unreviewed AI hallucinations or dark-pattern subscriptions.',
    context:
      'Built as an npm-workspaces + Turborepo monorepo for Atharva Ayurtech Healthcare & Panchakarma Center, strictly separating engineering delivery from faculty-reviewed BAMS academic content.',
    contributions: [
      'Architected the entire Turborepo codebase end-to-end: @prakul/web (Next.js 16 App Router + React 19) plus internal workspace packages (@prakul/design-tokens, @prakul/chanting, @prakul/shloka-sagara, @prakul/tsconfig).',
      'Designed the Prisma 6 + PostgreSQL schema (User, Subject, Lesson, Competency, ReviewState, AssessmentAttempt, Entitlement) enforcing published-only and active-entitlement query scoping.',
      'Built the deterministic Unified Learning Engine (buildRecommendations) combining SM-2 spaced repetition (ease, intervalDays, lapses), Must-Know (MK/DK/NK) competencies, and authoritative 2nd/3rd-Prof NCISM subject ordering.',
      'Rebuilt source-available Three.js 3D laboratories (/anat-physio, /sharira-darshana) directly as in-app TypeScript/Three.js modules, wired @clerk/nextjs auth, Razorpay webhook fulfillment, Resend clinic consultation delivery, and Vitest/Playwright QA suites.'
    ],
    teamContext:
      'Sole software engineer responsible for 100% of software architecture, frontend, backend, database, 3D lab integration, and deployment. Classical Ayurveda content authoring and clinical governance are led by Prof. (Dr.) Prasanna Kulkarni (BAMS, MD (Ay), MS (Data Science)), Dr. Jyoti Kulkarni (BAMS), and Pranjali K.',
    architectureSummary:
      'Turborepo + Next.js 16 App Router monolith backed by PostgreSQL/Prisma, workspace-packaged design tokens and Sanskrit chanting engines, imperative Three.js 3D labs, and fail-closed PRAKUL_ENABLE_* feature switches.',
    architectureModules: [
      {
        title: 'Unified Learning Engine (buildRecommendations)',
        detail:
          'Pure, zero-AI deterministic server engine sorting prioritized study actions (10 Revision -> 20 Continue -> 30 Weak Practice -> 40 Must-Know -> 50 Start -> 60 Lab) with explicit omission rules so new students never see fabricated analytics or dead practice links.'
      },
      {
        title: 'Workspace Packages & Sanskrit Libraries',
        detail:
          'Modularizes typed botanical design tokens (@prakul/design-tokens), Samhita chanting playback (@prakul/chanting), and shloka libraries (@prakul/shloka-sagara) shared cleanly across routes.'
      },
      {
        title: 'Source-Rebuilt Three.js 3D Labs',
        detail:
          'Converts /anat-physio and /sharira-darshana from standalone prototype bundles into first-class imperative Three.js React modules bundled via npm, alongside isolated Virtual Garden hosting.'
      },
      {
        title: 'Fail-Closed Integration & Entitlement Gates',
        detail:
          'Enforces published-state database filters, Razorpay signature verification for non-auto-renewing passes, Resend clinic consultation transport, and explicit PRAKUL_ENABLE_* switches keeping unreviewed features off until faculty approval.'
      }
    ],
    decisions: [
      {
        decision: 'Deterministic pure recommendation rules instead of black-box Study AI',
        rationale:
          'Medical curriculum guidance must remain 100% explainable and tied strictly to verified Must-Know competencies and student quiz history; unreviewed generative Study AI stays blocked until clinically vetted.',
        tradeoff:
          'No generic open-ended chat tutoring at launch, preserving complete academic rigor and unit-testable determinism.'
      },
      {
        decision: 'Consolidate 3D labs inside apps/web via Turborepo packages',
        rationale:
          'Eliminates cross-origin auth split and broken static prototype asset paths by shipping labs under the main domain and shared navigation.',
        tradeoff:
          'Requires strict dynamic boundary isolation so Three.js only initializes on lab routes.'
      }
    ],
    challenges: [
      {
        challenge: 'Integrating legacy static HTML prototypes (24-screen V20 reference) without losing scholarly fidelity',
        solution:
          'Extracted verified tokens and content mappings via automated inventory audits while replacing mocked client state with real Prisma-backed lessons, SM-2 revision tracking, and entitlement guards.'
      },
      {
        challenge: 'Authoritative NCISM curriculum ordering across professional years',
        solution:
          'Encoded canonical 2nd/3rd-Prof subject ordering arrays cleanly while explicitly documenting alphabetical fallback for unsequenced tracks.'
      }
    ],
    outcomes: [
      'Deployed live ecosystem at prakul.co.in with indexed BAMS study resources, 3D labs (/anat-physio, /sharira-darshana), and transparent Razorpay pass architecture.',
      'Backed by unit tests (Vitest), end-to-end tests (Playwright), and schema drift checks.'
    ],
    tech: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Turborepo',
      'Prisma 6 / PostgreSQL',
      'Three.js',
      'Clerk Auth',
      'Razorpay',
      'Resend',
      'GSAP / Lenis'
    ],
    highlights: [
      { label: 'Engineering', value: 'Sole End-to-End Engineer' },
      { label: 'Architecture', value: 'Turborepo + Next 16' },
      { label: 'Stage', value: 'Production Live' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/prakul-architecture.svg'),
        caption:
          'PraKul end-to-end Turborepo architecture: @prakul/web, workspace packages, deterministic learning engine, Three.js labs, and PostgreSQL/Prisma.'
      }
    ],
    links: [
      { label: 'Visit PraKul', url: 'https://prakul.co.in/', kind: 'live' }
    ],
    keywords: ['prakul', 'ayurveda', 'bams', 'education', 'turborepo', 'prisma', 'threejs', 'nextjs', 'sm-2']
  },
  {
    slug: 'contextforge',
    number: '03',
    title: 'ContextForge - Reconstructive Memory Runtime',
    shortTitle: 'ContextForge',
    tier: 'flagship',
    classification: 'Public Research Project',
    classificationLabel: 'Public Research Project - Independent Author',
    category: 'Memory & GraphRAG',
    status: 'Open Source - Live',
    timeframe: '2026',
    tagline:
      'Eight-stage reconstructive memory runtime replacing raw transcript replay with utility-scored retrieval, structured critique, bounded reconstruction, and Chain-of-Thought-free redacted write-back.',
    summary:
      'Public research and systems engineering platform, now deployed as a live interactive demo (Next.js dashboard + FastAPI, with persistent Postgres/pgvector memory), exploring how autonomous agents preserve reusable procedural and episodic context without suffering negative transfer from stale trajectories or leaking private reasoning traces.',
    role: 'Sole Architect & Researcher-Engineer',
    problem:
      'Concatenating raw prior execution traces into an agent context window causes negative transfer when schemas or environments shift, increases token burn, and risks persisting raw Chain-of-Thought reasoning or sensitive intermediate values.',
    context:
      'Built as an inspectable Python/FastAPI memory service paired with a Vite/React run explorer, PostgreSQL + pgvector persistence, Redis/Celery async workers, optional Milvus dense search, OpenAI/vLLM/Ollama adapters, and an in-memory CI mode.',
    contributions: [
      'Designed the 8-stage ReconstructiveEngine pipeline: observation intake, 4-signal hybrid retrieval (semantic + lexical/context overlap + outcome utility EMA + exponential recency), structured accept/adapt/reject critique, bounded prompt reconstruction, Pydantic-typed action dispatch, execution outcome attribution, and CoT-free redacted write-back.',
      'Built dual runtime profiles: a deterministic SHA-256 token-bucket embedding & in-memory backend for zero-key CI repeatability, alongside Alembic-migrated PostgreSQL/pgvector, Redis/Celery queues, Prometheus /metrics, SSE event streaming, and OIDC/JWKS authentication.',
      'Authored strict mypy + pytest CI suites (9 test modules, 34 automated tests with an 85% core package coverage gate) and a deterministic seed-7 context-switch smoke harness comparing no_memory, raw_replay, and reconstructive_memory.'
    ],
    teamContext: 'Solo engineering and memory-architecture research system (public repository with a live hosted demo).',
    architectureSummary:
      'Observation -> 4-Signal Hybrid Retrieval (pgvector / Milvus / Hash Embeddings) -> Structured Critique (Accept / Adapt / Reject) -> Bounded Context Reconstruction -> Typed Pydantic Action -> Utility Update & Redacted Deduplicated Write-back.',
    architectureModules: [
      {
        title: 'ReconstructiveEngine & Structured Critique Gate',
        detail:
          'Separates candidate retrieval from execution via explicit accept, adapt, or reject critique judgments so misleading past tool calls are pruned or rewritten before reaching the action policy.'
      },
      {
        title: 'Hybrid Utility-Weighted Storage & PgVector / Milvus Indexing',
        detail:
          'Combines semantic similarity, lexical overlap, outcome-calibrated utility EMA, and recency decay across PostgreSQL/pgvector (Alembic migrations), optional Milvus collections, and SHA-256 deterministic embeddings.'
      },
      {
        title: 'Observability, SSE Run Stream & Privacy Redaction',
        detail:
          'Exposes OpenAPI schemas (/api/v1/openapi.json), SSE run telemetry, Prometheus /metrics, OTLP traces, and write-back scrubbing that strips raw Chain-of-Thought traces prior to memory storage.'
      }
    ],
    decisions: [
      {
        decision: 'Explicitly critique and reconstruct retrieved memories instead of raw few-shot replay',
        rationale:
          'Stale success traces from prior API or schema versions actively harm accuracy when replayed verbatim after context switches.',
        tradeoff:
          'Adds an extra structured critique/reconstruction step and token budget vs. zero-overhead string concatenation.'
      },
      {
        decision: 'Ship a deterministic in-memory + hash-embedding mode alongside Postgres/pgvector/Redis',
        rationale:
          'Allows all 34 tests, strict mypy checks, and seed-7 regression checks to run deterministically in CI without external API keys or Docker dependencies.',
        tradeoff:
          'Deterministic hash vectors validate control flow and lexical gates rather than real neural embedding recall quality.'
      }
    ],
    challenges: [
      {
        challenge: 'Distinguishing deterministic engineering smoke checks from broader scientific proof',
        solution:
          'Labeled the seed-7 harness explicitly as a smoke-test artifact verifying reconstructive gating under controlled context switches rather than claiming paper-scale generalization.'
      },
      {
        challenge: 'Preventing sensitive intermediate scratchpads from entering durable long-term storage',
        solution:
          'Enforced redacted, deduplicated write-back filtering that discards Chain-of-Thought tokens and stores only verified utility outcomes and normalized rules.'
      }
    ],
    outcomes: [
      'Audited at the Oct 2026 revision: 34 pytest test functions across 9 test files under strict mypy typing and an 85% core package coverage CI gate.',
      'Seed-7 deterministic smoke benchmark (explicitly scoped as a synthetic CI artifact, not empirical paper evaluation) measured no_memory (100.00% success, 0 negative transfer, 0.00% retrieval precision), raw_replay (50.00% success, 2 negative transfers, 0.00% precision), and reconstructive_memory (100.00% success, 0 negative transfers, 100.00% precision).',
      'Core architectural bridge between local-first human memory archives (Know Your Parents) and long-horizon Digital Immortality substrate reliability.'
    ],
    tech: [
      'Python',
      'FastAPI',
      'PostgreSQL / pgvector',
      'Redis / Celery',
      'Pydantic v2',
      'Milvus',
      'TypeScript / React',
      'Prometheus & OTLP'
    ],
    highlights: [
      { label: 'Pipeline', value: '8-Stage Reconstructive Loop' },
      { label: 'CI Suite', value: '34 Tests · Strict Mypy · 85% Gate' },
      { label: 'Smoke Eval', value: 'Seed-7 Negative-Transfer Guard' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/contextforge-architecture.svg'),
        caption:
          'ContextForge 8-stage reconstructive memory loop with critique gating, redacted CoT-free write-back, and Postgres/pgvector + Redis runtime.'
      },
      {
        type: 'image',
        src: getAsset('/media/cases/contextforge-public.png'),
        caption:
          'Sanitized public workspace overview of the ContextForge Reconstructive Memory console and stage metrics.'
      },
      {
        type: 'image',
        src: getAsset('/media/cases/contextforge-live-dark.png'),
        caption:
          'Dark-mode run inspection interface displaying retrieved candidates, critique verdicts, and reconstruction trace without live sensitive credentials.'
      }
    ],
    links: [
      { label: 'Open the live demo', url: 'https://contextforge-ui.vercel.app', kind: 'live' },
      { label: 'Inspect GitHub repository', url: 'https://github.com/Rafi-SBM/contextforge', kind: 'github' }
    ],
    relatedProjectSlugs: ['know-your-parents', 'project-aether', 'project-chimera'],
    researchConnections: [
      {
        label: 'Digital Immortality Mission',
        desc: 'Core lifelong exploration of reconstructive memory vs. biological consciousness boundaries.',
        href: '/#mission'
      },
      {
        label: 'Versioned Connectomes Lab',
        desc: 'Active Research Lab investigating schema-evolving graph integrity and reproducible pipelines.',
        href: '/research/'
      },
      {
        label: 'Research Charter v1.0',
        desc: 'Baseline charter analyzing memory engrams, reconstructive recall, and negative-transfer limits.',
        href: '/journal/digital-immortality-lifelong-mission-and-research-charter/'
      }
    ],
    keywords: [
      'contextforge',
      'reconstructive memory',
      'agent memory',
      'pgvector',
      'fastapi',
      'digital immortality',
      'know your parents'
    ]
  },
  {
    slug: 'project-aether',
    number: '04',
    title: 'Project Aether - Transactional Local-First Rust Runtime',
    shortTitle: 'Project Aether',
    tier: 'flagship',
    classification: 'Public Engineering Project',
    classificationLabel: 'Public Engineering Project - Independent Author',
    category: 'Distributed AI & Production',
    status: 'Open Source - Live',
    timeframe: '2026',
    tagline:
      'Single-crate Rust package (aeth / aether) providing restrictive policy merge, canonical path brokering, SHA-256 hash-chained SQLite WAL journals, quarantine undo/redo, and stdio worker isolation.',
    summary:
      'Independent, public (Apache-2.0) systems project building a deterministic, auditable local execution runtime in Rust so automated workflows and AI-assisted operators cannot mutate local files or run subprocesses outside verified policy and rollback invariants. Distributed as downloadable cross-platform binaries with a hosted landing page.',
    role: 'Sole Systems Engineer',
    problem:
      'Unconstrained scripting agents execute shell commands and mutate local files without atomic rollback, policy enforcement, or tamper-evident audit trails.',
    context:
      'Implemented as a single-crate Rust package (name = "aether", default-run aeth plus aeth-worker entrypoint) with bundled rusqlite, Tokio async runtime, SHA-256 hashing, clap CLI workflows, tar quarantine archives, and ffprobe/ffmpeg inspection.',
    contributions: [
      'Built TOML/JSON multi-step workflow execution gated by strictest-wins hierarchical policy evaluation (allow < ask < deny), canonical path validation, executable SHA-256 digest pinning, and expiring one-time secret leases.',
      'Engineered transactional file mutation checkpoints with tar quarantine archives and SQLite WAL SHA-256 hash-chained fsync journals supporting undo, redo, verify-journal, and dry-run replay.',
      'Implemented a lexical SQLite guard blocking ATTACH/PRAGMA/VACUUM/load_extension, a length-prefixed JSON stdio worker (aeth-worker, 1 MiB frame cap), and readiness checks via aeth doctor --strict.'
    ],
    teamContext: 'Independent Rust systems engineering project (public Apache-2.0 repository with downloadable binary releases).',
    architectureSummary:
      'CLI / Workflow Manifest (TOML/JSON) -> Restrictive Policy Engine (allow/ask/deny + Digest Pin) -> Transactional Staging & Tar Quarantine -> SQLite WAL SHA-256 Hash-Chained Journal -> Length-Prefixed Stdio Worker (aeth-worker).',
    architectureModules: [
      {
        title: 'Policy Engine & Canonical Secret Broker',
        detail:
          'Merges policy rules using strict precedence (deny overrides ask and allow), verifies executable SHA-256 digests before launch, resolves symlinks canonically, and issues expiring one-time secret leases.'
      },
      {
        title: 'Transactional Quarantine & Hash-Chained WAL Ledger',
        detail:
          'Stages file edits atomically into tar quarantine snapshots backed by an fsync-enforced SQLite WAL ledger linking every event via SHA-256 hash chaining for tamper detection and reversible undo/redo.'
      },
      {
        title: 'Lexical SQLite Guard & Stdio Worker Process Boundary',
        detail:
          'Blocks high-risk SQL pragmas/extensions lexically and delegates isolated steps to an authenticated JSON stdio helper (aeth-worker, 1 MiB frame cap); Level-A/B OS kernel sandboxing, keychain storage, PTY, and WASM remain explicit roadmap items.'
      }
    ],
    decisions: [
      {
        decision: 'Use SQLite WAL hash chains + tar quarantine rather than raw filesystem scripts',
        rationale:
          'File moves, edits, and deletions remain inspectable, cryptographically ordered, and reversible when a multi-step run aborts midway.',
        tradeoff:
          'Staging overhead per file mutation vs. unprotected in-place writes.'
      },
      {
        decision: 'Document Level-C stdio worker boundary honestly apart from full OS kernel sandboxing',
        rationale:
          'Unprivileged stdio message framing + digest pinning are implemented and tested today; cgroups/seccomp/Seatbelt kernel sandboxes and OS keychain remain separate future milestones.',
        tradeoff:
          'Requires explicit OS-level deployment controls until Level-A/B isolation is wired.'
      }
    ],
    challenges: [
      {
        challenge: 'Guarding embedded SQLite operations against dangerous side effects',
        solution:
          'Added a lexical pre-execution guard rejecting ATTACH, PRAGMA, VACUUM, and load_extension statements prior to database preparation.'
      },
      {
        challenge: 'Validating runtime integrity before unattended execution',
        solution:
          'Implemented aeth doctor --strict, aeth verify-journal, and aeth replay --dry-run to audit journal hash chains and worker binaries prior to mutation.'
      }
    ],
    outcomes: [
      'Static code inspection at the Oct 2026 revision verified 73 #[test] unit and integration test cases across src/ and tests/ covering policy merge, path containment, WAL hash-chain integrity, quarantine undo/redo, and Level-C worker protocol (cargo test was not re-executed inside this web portfolio environment).',
      'Implements transactional CLI checkpoints with ffprobe/ffmpeg media inspection while explicitly separating open Level-A/B OS kernel sandboxing, keychain secret storage, PTY, and WASM milestones.'
    ],
    tech: ['Rust', 'Tokio', 'SQLite (WAL / rusqlite)', 'SHA-256', 'clap', 'tar archives', 'ffprobe / ffmpeg'],
    highlights: [
      { label: 'Core Package', value: 'Single-Crate Rust' },
      { label: 'Test Inventory', value: '73 #[test] Definitions' },
      { label: 'Integrity', value: 'SHA-256 WAL + Quarantine Undo' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/aether-architecture.svg'),
        caption:
          'Project Aether Rust runtime architecture separating policy/digest verification, tar quarantine transactions, WAL hash-chain storage, and Level-C stdio workers.'
      }
    ],
    links: [
      { label: 'Download the CLI', url: 'https://rafi-sbm.github.io/project-aether/', kind: 'live' },
      { label: 'Inspect GitHub repository', url: 'https://github.com/Rafi-SBM/project-aether', kind: 'github' }
    ],
    relatedProjectSlugs: ['contextforge', 'loadforge-ai', 'project-phoenix'],
    keywords: ['aether', 'rust', 'wal', 'sqlite', 'transactional', 'sandbox', 'policy', 'rollback']
  },
  {
    slug: 'loadforge-ai',
    number: '05',
    title: 'LoadForge AI - Fault Injection & Adaptive Load Testing',
    shortTitle: 'LoadForge AI',
    tier: 'flagship',
    classification: 'Public Engineering Project',
    classificationLabel: 'Public Engineering Project - Independent Author',
    category: 'Distributed AI & Production',
    status: 'Open Source - Live',
    timeframe: '2026',
    tagline:
      'Dual-plane reliability testing suite pairing a Next.js + Cloudflare Worker/D1 control plane with a Python/Compose fault laboratory running 8 deterministic scenarios, allowlisted k6 compilation, and Toxiproxy.',
    summary:
      'Public reliability experimentation workbench, deployed live on Cloudflare (Worker + D1) with an interactive demo-run that dispatches a real GitHub-Actions investigation: injects reproducible infrastructure faults, validates LLM-proposed load hypotheses against strict target allowlists, and verifies latency/error recovery with structured evidence.',
    role: 'Sole Reliability & Systems Architect',
    problem:
      'Teams often run uncalibrated load tests or follow speculative AI tuning advice without isolating whether bottlenecks come from DB connection pooling, retry storms, Redis loss, or downstream payment jitter.',
    context:
      'Structured into a static Next.js dashboard + Cloudflare Worker/D1 control plane separated from a Python FastAPI + Docker Compose execution lab containing k6 load generators, Toxiproxy fault proxies, PostgreSQL, and Redis telemetry targets.',
    contributions: [
      'Engineered 8 isolated fault scenarios (healthy, db_pool, db_query, cpu, payment_latency, redis_down, retry_storm, rate_limit) paired with an allowlisted k6 script compiler preventing arbitrary remote code injection.',
      'Built Pydantic v2 schema validators (including HypothesisProposal verification that strips unknown or out-of-scope target identifiers) and optional google-adk planning adapters.',
      'Secured control-plane webhooks and runs with GitHub ES256 OIDC verification, jti replay defense, Cloudflare Turnstile checks, a DEMO_MODE=disabled kill switch, and 45 automated pytest cases across 15 test files.'
    ],
    teamContext: 'Solo engineering across Cloudflare control plane and Python/Compose fault execution lab (public repository with a live hosted control plane).',
    architectureSummary:
      'Next.js Static Dashboard -> Cloudflare Worker + D1 Control Plane (OIDC + Turnstile) -> Execution Plane (FastAPI + Allowlisted k6 Compiler + Toxiproxy + Postgres/Redis Targets + 8 Fault Fixtures).',
    architectureModules: [
      {
        title: 'Control Plane (Next.js + Cloudflare Worker / D1)',
        detail:
          'Separates dashboard visualization and GitHub ES256 OIDC/jti-checked run orchestration cleanly from heavy traffic generation workers.'
      },
      {
        title: 'Allowlisted k6 Compiler & HypothesisValidator',
        detail:
          'Translates approved test plans into constrained k6 profiles while HypothesisProposal strips unknown endpoint/scenario IDs before any traffic executes.'
      },
      {
        title: 'Docker Compose Fault Lab (8 Scenarios + Toxiproxy)',
        detail:
          'Simulates connection pool exhaustion, slow queries, CPU contention, payment delay, Redis outage, retry storms, and rate-limit saturation against telemetry collectors.'
      }
    ],
    decisions: [
      {
        decision: 'Decouple Cloudflare Worker/D1 control plane from Python/Compose execution plane',
        rationale:
          'Edge workers cannot run k6 binary traffic generators or Toxiproxy containers directly, while keeping orchestration on Workers keeps the web plane lean and responsive.',
        tradeoff:
          'Cross-plane provisioning requires external runner secrets and cloud setup beyond static hosting.'
      },
      {
        decision: 'Compile agent hypotheses through a strict k6 template allowlist',
        rationale:
          'Generating raw JS load scripts directly from an LLM creates abuse and syntax-failure risks.',
        tradeoff:
          'Constrains exotic custom protocol tests in exchange for deterministic safety.'
      }
    ],
    challenges: [
      {
        challenge: 'Guarding public-facing demo controls from replay or unauthorized exhaustion',
        solution:
          'Added ES256 OIDC verification with jti replay tracking, Turnstile validation, and a hard DEMO_MODE=disabled circuit breaker.'
      }
    ],
    outcomes: [
      'Source audit (Oct 2026 revision) verified 45 pytest test functions across 15 test modules covering scenario fixtures, Pydantic contracts, k6 compiler output, and target allowlists.',
      'Local Docker Compose laboratory covers 8 scenario fixtures (the healthy baseline reports INCONCLUSIVE 12.5% rate because no failure bracket triggers, while the 7 faulted fixtures verify hypothesis support); live cloud execution requires external secrets and runner provisioning.'
    ],
    tech: ['Python / FastAPI', 'Pydantic v2', 'Next.js', 'Cloudflare Workers & D1', 'k6', 'Toxiproxy', 'PostgreSQL / Redis', 'Docker Compose'],
    highlights: [
      { label: 'Fault Fixtures', value: '8 Deterministic Scenarios' },
      { label: 'Validation', value: '45 Tests / 15 Suites' },
      { label: 'Load Engine', value: 'Allowlisted k6 + Toxiproxy' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/loadforge-architecture.svg'),
        caption:
          'LoadForge AI split control/execution plane connecting Cloudflare Workers + D1, OIDC/Turnstile guards, allowlisted k6 compiler, and Toxiproxy fault fixtures.'
      }
    ],
    links: [
      { label: 'Open the control plane', url: 'https://loadforge-control.loadforge-control.workers.dev', kind: 'live' },
      { label: 'Inspect GitHub repository', url: 'https://github.com/Rafi-SBM/loadforge-ai', kind: 'github' }
    ],
    relatedProjectSlugs: ['jaithraya', 'project-aether'],
    keywords: ['loadforge', 'k6', 'toxiproxy', 'fault injection', 'cloudflare', 'd1', 'oidc', 'reliability']
  },
  {
    slug: 'project-chimera',
    number: '06',
    title: 'Project Chimera - Space Biology Multi-Agent Engine',
    shortTitle: 'Project Chimera',
    tier: 'flagship',
    classification: 'Public Open-Source Project',
    category: 'Agentic Research',
    status: 'Research Prototype',
    timeframe: 'Oct 2025',
    tagline:
      'NASA Space Apps 2025 open-source 5-agent engine synthesizing consensus, contradictions, and research gaps across 607 space biology publications.',
    summary:
      'Combines a 5-role agent orchestrator (Librarian, Cartographer, Analyst, Communicator, Orchestrator), knowledge graph linking, persona-tailored briefs (Scientist, Architect, Manager), and JWT-backed LangChain conversation memory.',
    role: 'Architect & Lead Developer (NASA Space Apps 2025)',
    problem:
      'Spaceflight bioscience findings span 600+ NASA publications and PubMed datasets with conflicting experimental models, making it difficult for scientists, mission architects, and program managers to pinpoint consensus vs. open knowledge gaps.',
    context:
      'Developed as an open-source research prototype for Nakamas United during NASA Space Apps Challenge 2025.',
    contributions: [
      'Architected the 5-agent orchestration pipeline (Librarian, Cartographer, Analyst, Communicator, Orchestrator) backed by Google Gemini reasoning and LangChain conversation memory.',
      'Built FastAPI backend services, knowledge-graph visualizers, and persona-adaptive brief synthesis separating consensus findings, contradictions, and research gaps across 607 publications.',
      'Added optional email/JWT authentication storing user topic preferences and persona history alongside guest-mode exploration.'
    ],
    teamContext:
      'Built with team Nakamas United for NASA Space Apps 2025; led the multi-agent orchestration design, backend synthesis APIs, and evidence graph UI.',
    architectureSummary:
      'Streamlit/React client layer -> 5-agent Orchestrator (Librarian, Cartographer, Analyst, Communicator, Orchestrator) -> Knowledge Graph & 607-publication evidence store.',
    architectureModules: [
      {
        title: '5-Agent Role Specialization',
        detail:
          'Separates publication lookup (Librarian), concept linking (Cartographer), empirical contradiction analysis (Analyst), audience synthesis (Communicator), and routing state (Orchestrator).'
      },
      {
        title: 'Persona-Adaptive Synthesis & Memory',
        detail:
          'Reframes evidence briefs distinctly for Research Scientists, Mission Architects, and Program Managers with stateful chat follow-ups via LangChain memory.'
      },
      {
        title: 'Knowledge Graph & 607-Publication Corpus',
        detail:
          'Connects spaceflight stressors (microgravity, radiation, oxidative stress) directly to underlying NASA bioscience citations.'
      }
    ],
    decisions: [
      {
        decision: 'Explicit multi-role decomposition over single-prompt RAG summarization',
        rationale:
          'Single prompts blur experimental consensus with contradictions; dedicating an Analyst stage forces explicit divergence reporting.',
        tradeoff:
          'Higher sequential orchestration latency per synthesis brief.'
      }
    ],
    challenges: [
      {
        challenge: 'Same space biology paper carrying completely different actionable implications for biologists vs. mission engineers',
        solution:
          'Introduced persona selectors and automatic topic preference learning to tailor synthesis emphasis cleanly.'
      }
    ],
    outcomes: [
      'Synthesizes consensus findings, cross-study contradictions, and research gaps across 607 NASA space biology publications (`scripts/SB_publication_PMC.csv`) with persona-adapted briefs and role-tailored views.',
      'Verified codebase spans a FastAPI 5-agent backend (Librarian, Cartographer, Analyst, Communicator, Orchestrator), Neo4j knowledge graph, LangChain conversation memory, JWT auth, and React / Streamlit clients (prototype demo, not a clinical instrument).'
    ],
    tech: ['Python', 'FastAPI', 'Google Gemini', 'LangChain', 'Neo4j', 'React / Streamlit', 'JWT Auth'],
    highlights: [
      { label: 'Topology', value: '5 Agent Roles' },
      { label: 'Corpus', value: '607 NASA Papers' },
      { label: 'Classification', value: 'Research Prototype' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/chimera-architecture.svg'),
        caption:
          'Project Chimera 5-agent orchestrator, knowledge graph, and persona-tailored synthesis pipeline over 607 NASA publications.'
      },
      {
        type: 'playground',
        playgroundType: 'chimera',
        caption: 'Interactive Simulation: Simulated multi-agent synthesis steps and reasoning trace (prototype demo).'
      },
      {
        type: 'image',
        src: getAsset('/media/hackathons/nasa-space-apps/01.webp'),
        caption: 'NASA Space Apps Challenge 2025 build and team presentation.'
      }
    ],
    links: [
      { label: 'Inspect GitHub Repository', url: 'https://github.com/Rafi-SBM/Project-Chimera', kind: 'github' }
    ],
    keywords: ['chimera', 'nasa', 'multi-agent', 'knowledge graph', 'gemini', 'space biology']
  },
  {
    slug: 'know-your-parents',
    number: '07',
    title: 'Know Your Parents - Local-First Family Memory Archive',
    shortTitle: 'Know Your Parents',
    tier: 'flagship',
    classification: 'Public Open-Source Project',
    category: 'Memory & GraphRAG',
    status: 'Research Prototype',
    timeframe: 'April 2026',
    tagline:
      'MIT-licensed 100% browser-side family story archive running on Vite, React 19, Dexie/IndexedDB, and optional offline Transformers.js transcription - zero backend or cloud keys.',
    summary:
      'Explores ethical human memory preservation where family stories, audio recordings, photographs, and timelines stay strictly on the user’s device via IndexedDB, hash routing, and portable JSON backups.',
    role: 'Creator & Sole Researcher-Engineer',
    problem:
      'Intimate family oral histories and photographs routinely vanish over decades, yet uploading private multi-generational recordings to hosted servers creates irreversible privacy and vendor lock-in risks.',
    context:
      'MIT-licensed open-source release extending earlier FastAPI/NetworkX GraphRAG experiments into a strict zero-backend, zero-telemetry static web app.',
    contributions: [
      'Engineered the pure client-side Vite + React 19 + TypeScript application backed by Dexie (IndexedDB), Zod validation, and i18next localization.',
      'Integrated optional offline transcription via @huggingface/transformers so downloaded public speech models process family audio locally inside the browser without uploading bytes.',
      'Implemented portable JSON archive export/import across origins plus earlier hybrid GraphRAG citation & privacy-refusal guardrails.'
    ],
    teamContext: 'Solo open-source research & engineering build.',
    architectureSummary:
      'Static browser-only runtime: React 19 + Vite UI -> Dexie IndexedDB origin store -> optional local Transformers.js speech worker -> portable JSON archive backup.',
    architectureModules: [
      {
        title: 'Strict Local-First Persistence (Dexie + Zod)',
        detail:
          'Stores structured people, oral histories, photographs, and timeline milestones directly in IndexedDB with zero accounts, analytics, or server storage.'
      },
      {
        title: 'Optional On-Device Speech Transcription',
        detail:
          'Retrieves public speech-model weights directly on explicit user opt-in via @huggingface/transformers; recorded audio never leaves the local device.'
      },
      {
        title: 'Portable Archive Serialization & Provenance Lineage',
        detail:
          'Exports origin-bound archives into portable JSON backups cleanly, building on prior NetworkX GraphRAG citation and sensitive-query refusal experiments.'
      }
    ],
    decisions: [
      {
        decision: 'Eliminate cloud backends, telemetry, and server API keys completely',
        rationale:
          'Long-horizon family memory systems fail trust if a SaaS vendor shuts down or monetizes intimate family recordings.',
        tradeoff:
          'Archives are bound to browser storage & origin until manually exported, trading automatic multi-device cloud sync for absolute privacy.'
      }
    ],
    challenges: [
      {
        challenge: 'Supporting offline transcription and deep-link navigation from pure static hosting',
        solution:
          'Used hash routing for offline resilience alongside local speech model caching and Vite static bundle output.'
      }
    ],
    outcomes: [
      'MIT-licensed public GitHub repository (`Know-your-Parents`) with live zero-backend deployment at know-your-parents.vercel.app.',
      'Direct practical foundation for the Digital Immortality ethical substrate research track.'
    ],
    tech: ['React 19', 'TypeScript', 'Vite', 'Dexie / IndexedDB', '@huggingface/transformers', 'Zod', 'i18next'],
    highlights: [
      { label: 'Privacy Posture', value: 'Zero-Cloud Local-First' },
      { label: 'Storage', value: 'Dexie IndexedDB' },
      { label: 'License', value: 'MIT Open Source' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/know-your-parents-architecture.svg'),
        caption:
          'Zero-cloud browser architecture (React 19 + Dexie IndexedDB + optional local Transformers.js speech worker).'
      },
      {
        type: 'playground',
        playgroundType: 'family',
        caption: 'Interactive Simulation: Simulated oral-history provenance & query-refusal boundary test.'
      }
    ],
    links: [
      { label: 'Launch Prototype', url: 'https://know-your-parents.vercel.app', kind: 'live' },
      { label: 'Inspect GitHub Repository', url: 'https://github.com/Rafi-SBM/Know-your-Parents', kind: 'github' }
    ],
    relatedProjectSlugs: ['contextforge', 'project-chimera'],
    researchConnections: [
      {
        label: 'Digital Immortality Mission',
        desc: 'Architectural ethical substrate for family oral histories vs. long-horizon cognitive continuity.',
        href: '/#mission'
      },
      {
        label: 'ContextForge Memory Runtime',
        desc: 'Inspect companion reconstructive memory and critique-gating architecture.',
        href: '/projects/contextforge/'
      }
    ],
    keywords: ['know your parents', 'local-first', 'indexeddb', 'dexie', 'transformersjs', 'memory', 'privacy']
  },
  {
    slug: 'live-poll-automation',
    number: '08',
    title: 'Live Poll Automation - Speech-to-Poll Engine',
    shortTitle: 'Live Poll Automation',
    tier: 'flagship',
    classification: 'Public Open-Source Project',
    category: 'Distributed AI & Production',
    status: 'Research Internship',
    timeframe: 'May 2025 - July 2025',
    tagline:
      'pnpm + Turborepo streaming monorepo connecting a React/Vite capture UI, Express WebSocket broker, FastAPI Whisper transcription, and LLM poll generation.',
    summary:
      'Open-source real-time classroom polling platform built during my IIT Ropar internship, decoupled from specific conferencing software via WebSocket audio streaming.',
    role: 'Summer Intern (Frontend, State & Pipeline Integration)',
    problem:
      'Instructors delivering live lectures cannot pause repeatedly to type quiz prompts by hand, while proprietary conferencing polls lock classroom analytics inside single-vendor tools.',
    context:
      'Built during the May-July 2025 IIT Ropar Summer Internship inside a TypeScript/Python Turborepo monorepo (`apps/*` + `services/*` + `shared/types`).',
    contributions: [
      'Architected React + Vite + TypeScript frontend rooms (AudioCapture, GuestPage) and React context state layers for real-time audio & poll visualization.',
      'Integrated the Node.js/Express WebSocket audio broker forwarding live lecture streams to the FastAPI Whisper transcription worker (`services/whisper`) and FastAPI LLM generator (`services/pollgen-llm`).',
      'Coordinated typed contracts (`shared/types`) across REST/WebSocket broadcasts and MongoDB response persistence.'
    ],
    teamContext:
      'IIT Ropar summer research internship cohort; contributed frontend architecture, low-latency room synchronization, and Whisper -> LLM streaming integration.',
    architectureSummary:
      'Turborepo monorepo: apps/frontend -> apps/backend (Express + WS broker) -> services/whisper (FastAPI) & services/pollgen-llm (FastAPI) -> MongoDB.',
    architectureModules: [
      {
        title: 'apps/frontend + apps/backend WebSocket Broker',
        detail:
          'Streams microphone frames over WebSockets cleanly regardless of whether the class uses Zoom, Meet, or local projection.'
      },
      {
        title: 'services/whisper & services/pollgen-llm (FastAPI)',
        detail:
          'Decoupled Python services isolating compute-heavy Whisper speech recognition from structured poll prompt generation (supporting optional local Ollama models).'
      },
      {
        title: 'shared/types & MongoDB Store',
        detail:
          'Enforces uniform poll/session contracts across TypeScript clients and persistent room analytics.'
      }
    ],
    decisions: [
      {
        decision: 'Separate Python FastAPI AI workers from Express WebSocket fan-out inside one Turborepo',
        rationale:
          'Whisper and LLM inference block CPU/GPU loops cleanly in Python while Node/Express excels at concurrent WebSocket room broadcasts.',
        tradeoff:
          'Multi-runtime workspace orchestration vs. single-process simplicity.'
      }
    ],
    challenges: [
      {
        challenge: 'Standalone operation independent of video conferencing SDK plugins',
        solution:
          'Built browser audio capture streaming directly into our own WebSocket broker and guest join rooms.'
      }
    ],
    outcomes: [
      'Validated end-to-end streaming speech-to-poll execution during IIT Ropar internship demonstrations.',
      'Public monorepo codebase archived on GitHub (`Rafi-SBM/poll-automation`).'
    ],
    tech: ['TypeScript', 'React / Vite', 'Node.js / Express', 'WebSockets', 'FastAPI', 'OpenAI Whisper', 'Turborepo', 'MongoDB'],
    highlights: [
      { label: 'Institution', value: 'IIT Ropar' },
      { label: 'Monorepo', value: 'Turborepo + FastAPI' },
      { label: 'Speech Model', value: 'OpenAI Whisper' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/live-poll-architecture.svg'),
        caption:
          'Turborepo topology: React frontend, Express WS broker, FastAPI Whisper & LLM services, shared types, and MongoDB.'
      },
      {
        type: 'playground',
        playgroundType: 'poll',
        caption: 'Interactive Simulation: Simulated audio stream visualizer & live poll voting state.'
      }
    ],
    links: [
      { label: 'Inspect GitHub Repository', url: 'https://github.com/Rafi-SBM/poll-automation', kind: 'github' }
    ],
    keywords: ['iit ropar', 'whisper', 'poll automation', 'mern', 'websocket', 'turborepo']
  },

  // =========================================================================
  // TIER 2: ENGINEERING PROJECTS (Filterable Engineering Gallery)
  // =========================================================================
  {
    slug: 'universal-browser-search-api',
    number: '09',
    title: 'Universal Search & Browser API',
    shortTitle: 'Universal Search & Browser API',
    tier: 'engineering',
    classification: 'Public Open-Source Project',
    category: 'Developer Tools',
    status: 'Open Source - Live',
    timeframe: '2026',
    tagline:
      'Modular FastAPI scraping, asynchronous crawl, PDF parsing, and MCP JSON-RPC (2024-11-05) server paired with a Next.js API playground.',
    summary:
      'Self-hostable web retrieval engine providing agent workflows with meta-search (DuckDuckGo + SearXNG), HTML-to-Markdown normalization, BFS crawling, sitemap mapping, page diffing, PDF extraction, and Model Context Protocol endpoints.',
    role: 'Creator & Backend Architect',
    problem:
      'LLM agents need clean Markdown, structured web search, and document extraction without paying per-call SaaS wrapper fees or exposing internal network ranges via SSRF.',
    context:
      'Open-source Python FastAPI server (9 API routers under api/) plus a Next.js interactive playground testing requests directly from the browser.',
    contributions: [
      'Structured 9 FastAPI routers: /health, /v1/capabilities, /v1/search, /v1/scrape, /v1/crawl, /v1/map, /v1/diff, /v1/parse (pypdf), and /v1/mcp (JSON-RPC 2024-11-05 tool discovery/invocation).',
      'Built asynchronous httpx[http2] fetching with SSRF IP-range guards, DuckDuckGo (ddgs) + SearXNG search aggregation, BeautifulSoup4 + markdownify content cleaning, and interactive playground controls.',
      'Executed local HTTP throughput tests exclusively on the lightweight /v1/capabilities metadata endpoint (excluding upstream search/scrape network latency): 47.94 RPS sustained over 15s (c=20, 0 failures, p95 619ms) and 104.91 RPS peak (c=64).'
    ],
    teamContext: 'Solo open-source backend and playground build (`Rafi-SBM/browser-search-api`).',
    architectureSummary:
      'Next.js Playground / MCP Agent Client -> FastAPI 9-Router Gateway -> SSRF Guard & httpx[http2] Fetcher -> ddgs/SearXNG + BeautifulSoup/markdownify + pypdf.',
    architectureModules: [
      {
        title: '9-Router Retrieval API (/v1/search, /scrape, /crawl, /map, /diff, /parse)',
        detail:
          'Separates focused web primitives with typed Pydantic responses rather than forcing every task through heavy headless browsers.'
      },
      {
        title: 'MCP JSON-RPC 2024-11-05 Transport (/v1/mcp)',
        detail:
          'Exposes search, scrape, and parse capabilities directly to Model Context Protocol clients.'
      },
      {
        title: 'SSRF Defense & Render Deployment Blueprint',
        detail:
          'Blocks private/loopback target ranges before outbound HTTP/2 requests (note: free-tier Render deployments sleep when idle and upstream crawl latency varies with target hosts).'
      }
    ],
    decisions: [
      {
        decision: 'Prioritize httpx[http2] + BeautifulSoup/markdownify over mandatory Playwright per request',
        rationale:
          'Most documentation and article pages do not require launching a full Chromium browser instance, reducing RAM usage and cold-start latency.',
        tradeoff:
          'Single-page JS-only sites without server HTML are out of scope unless routed to headless rendering.'
      }
    ],
    challenges: [
      {
        challenge: 'Distinguishing local HTTP router throughput from live upstream network scraping latency',
        solution:
          'Reported the verified local /v1/capabilities benchmark explicitly (47.94 RPS at 20 concurrency, 104.91 RPS at 64 concurrency) separately from upstream search/crawl latency.'
      }
    ],
    outcomes: [
      'Published open-source repository (`Rafi-SBM/browser-search-api`) with 9 modular routers and Next.js playground.',
      'Local HTTP benchmark on `/v1/capabilities` measured 47.94 RPS sustained (15s, c=20, 0 failures, p95=619ms) and 104.91 RPS peak (c=64); live `/search` and `/scrape` throughput depends on upstream target response times and Render free-tier spin-up.'
    ],
    tech: ['Python', 'FastAPI', 'httpx[http2]', 'BeautifulSoup4', 'markdownify', 'pypdf', 'MCP JSON-RPC', 'Next.js'],
    highlights: [
      { label: 'Peak RPS', value: '104.91 RPS (/v1/capabilities)' },
      { label: 'Protocol', value: 'MCP JSON-RPC 2024-11-05' },
      { label: 'Endpoints', value: '9 FastAPI Routers' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/browser-search-architecture.svg'),
        caption:
          'Nine-router FastAPI web retrieval and MCP JSON-RPC topology with SSRF guards, markdownify normalization, and Next.js playground.'
      },
      {
        type: 'image',
        src: getAsset('/media/cases/browser-search-capabilities-rps.png'),
        caption:
          'Verified local HTTP load benchmark on /v1/capabilities: 47.94 RPS sustained for 15s (20 concurrency, 0 failures) and 104.91 RPS at 64 concurrency.'
      }
    ],
    links: [
      { label: 'Inspect GitHub Repository', url: 'https://github.com/Rafi-SBM/browser-search-api', kind: 'github' }
    ],
    keywords: ['browser-search-api', 'fastapi', 'mcp', 'scrape', 'crawl', 'searxng', 'ssrf']
  },
  {
    slug: 'four-in-a-row',
    number: '10',
    title: '4-in-a-Row - Go WebSocket & Kafka Multiplayer',
    shortTitle: '4-in-a-Row',
    tier: 'engineering',
    classification: 'Public Open-Source Project',
    category: 'Distributed AI & Production',
    status: 'Open Source - Live',
    timeframe: '2026',
    tagline:
      'Go WebSocket multiplayer engine with 10-second adaptive strategic bot matchmaking, 30-second reconnect state preservation, PostgreSQL leaderboards, and Kafka event streaming.',
    summary:
      'Real-time Connect-4 backend/frontend architecture built in Go and React 18 demonstrating stateful WebSocket game rooms, strategic bot fallback, graceful in-memory degradation when Kafka/Postgres are absent, and a separate Go Kafka consumer.',
    role: 'Creator & Backend/Systems Engineer',
    problem:
      'Turn-based WebSocket games feel brittle if matchmaking stalls without a second player, disconnects forfeit matches immediately, or external message brokers become a hard startup blocker.',
    context:
      'Open-source Go + React 18 + Kafka + PostgreSQL project (`Rafi-SBM/4-in-a-row`) combining an in-process room manager, tactical bot AI, and an asynchronous analytics service (`analytics/main.go`).',
    contributions: [
      'Engineered Go Gorilla WebSocket hub managing matchmaking queues, canonical move validation, 10-second bot fallback timing, and 30-second disconnect grace windows.',
      'Built an adaptive strategic bot evaluating immediate winning drops, urgent threat blocks, and center-column heuristic weights scaling from difficulty level 0 to 5.',
      'Implemented PostgreSQL persistence plus segmentio/kafka-go producer/consumer analytics with safe in-memory fallback when local databases or Kafka brokers are omitted.'
    ],
    teamContext: 'Solo full-stack Go & React implementation (`Rafi-SBM/4-in-a-row`).',
    architectureSummary:
      'React 18 WebSocket Client -> Go Hub & Matchmaker -> Adaptive Bot (10s Fallback) / Reconnect Buffer (30s) -> PostgreSQL Store + Kafka Producer -> analytics/main.go Consumer.',
    architectureModules: [
      {
        title: 'Go Gorilla WebSocket Room & Reconnect State Machine',
        detail:
          'Pairs incoming players within a 10-second window before assigning an adaptive bot, preserving active board state across 30-second socket drops.'
      },
      {
        title: 'Adaptive Strategic Bot & Win/Block Heuristics',
        detail:
          'Prioritizes immediate four-in-a-row wins and opponent blocks while tuning lookahead/center-control probability across 0 to 5 player wins.'
      },
      {
        title: 'Kafka Analytics Pipeline & Graceful Fallback',
        detail:
          'Emits game lifecycle events via segmentio/kafka-go to analytics/main.go and persists leaderboards in PostgreSQL without crashing in single-binary local mode.'
      }
    ],
    decisions: [
      {
        decision: 'Preserve in-memory store fallback when Postgres/Kafka env vars are unconfigured',
        rationale:
          'Enables instant single-binary local demos while supporting full Kafka + Postgres persistence in Docker Compose.',
        tradeoff:
          'In-memory leaderboard resets on dyno restarts when running without managed database backing.'
      }
    ],
    challenges: [
      {
        challenge: 'Eliminating empty lobby waits during asymmetric solo playtesting',
        solution:
          'Added an automatic 10-second matchmaker handoff into an adaptive tactical bot paired with a 30-second human reconnect reclaim slot.'
      }
    ],
    outcomes: [
      'Public open-source Go/React/Kafka codebase on GitHub (`Rafi-SBM/4-in-a-row`).',
      'Clean separation between low-latency WebSocket game loop and asynchronous Kafka consumer analytics.'
    ],
    tech: ['Go', 'Gorilla WebSocket', 'React 18', 'Apache Kafka', 'PostgreSQL', 'Docker Compose'],
    highlights: [
      { label: 'Backend', value: 'Go + Gorilla WS' },
      { label: 'Event Stream', value: 'segmentio/kafka-go' },
      { label: 'Resilience', value: '10s Bot / 30s Reconnect' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/four-in-a-row-architecture.svg'),
        caption:
          'Go WebSocket matchmaking, 10s adaptive strategic bot, 30s reconnect buffer, PostgreSQL store, and decoupled Kafka analytics consumer.'
      }
    ],
    links: [
      { label: 'Inspect GitHub Repository', url: 'https://github.com/Rafi-SBM/4-in-a-row', kind: 'github' }
    ],
    keywords: ['go', 'golang', 'websocket', 'kafka', 'postgresql', '4-in-a-row', 'multiplayer']
  },
  {
    slug: 'aurascribe',
    number: '11',
    title: 'AuraScribe - Local-First Speech Transcription',
    shortTitle: 'AuraScribe',
    tier: 'engineering',
    classification: 'Experimental Prototype',
    classificationLabel: 'Experimental Prototype - Private Repository',
    category: 'Applied AI & Education',
    status: 'Experimental Prototype',
    timeframe: '2026',
    tagline:
      'Static-export Next.js transcription workspace using browser-native Web Speech recognition, IndexedDB audio preview/history, TXT/JSON/SRT/WebVTT exports, and an optional FastAPI faster-whisper server fallback.',
    summary:
      'Experimental local-first voice workspace consolidating browser speech recognition and multi-format subtitle exports with clear boundaries between on-device storage and optional server-side `/transcribe` inference.',
    role: 'Sole Creator & Full-Stack Engineer',
    problem:
      'Browser Web Speech tools lack persistent IndexedDB audio storage and clean subtitle exports, yet running Whisper completely unmanaged on free CPU servers triggers OOM errors.',
    context:
      'Static Next.js app using browser Web Speech API, IndexedDB audio storage, and localStorage history alongside a separate optional Render `stt/` FastAPI service running `faster-whisper` (`tiny`, INT8 CPU).',
    contributions: [
      'Built browser-native Web Speech live recognition with IndexedDB audio blob storage, localStorage history, searchable transcripts across 9 languages, and zero required account or external keys.',
      'Engineered client-side exporters producing plain TXT, structured JSON, SubRip (.srt), and WebVTT (.vtt) files directly inside the browser.',
      'Added an optional FastAPI + faster-whisper (tiny INT8 CPU) `/transcribe` fallback guarded by a 15 MB upload cap, 45-second audio ceiling, and asyncio.Semaphore(2) concurrency bound (unlinking temporary files in finally).'
    ],
    teamContext: 'Independent experimental prototype (private source repository).',
    architectureSummary:
      'Browser Mode (Web Speech API + IndexedDB + Exports; zero audio leaves device) | Optional Server Fallback (Uploaded audio -> FastAPI faster-whisper /transcribe bounded by 15 MB / 45s / Semaphore(2)).',
    architectureModules: [
      {
        title: 'Browser-Native Capture & Local Persistence (No Upload)',
        detail:
          'During browser-native Web Speech recognition and IndexedDB playback, audio previews and transcript history stay strictly in the browser unless exported.'
      },
      {
        title: 'Multi-Format Exporter (TXT / JSON / SRT / WebVTT)',
        detail:
          'Generates synchronized caption files and timestamped JSON directly in the browser without round-tripping to external export workers.'
      },
      {
        title: 'Optional Bounded FastAPI faster-whisper Fallback',
        detail:
          'When explicitly routed to the optional stt/ `/transcribe` endpoint (`NEXT_PUBLIC_STT_URL`), uploaded audio files (up to 15 MB / 45s) are transmitted to that service, processed in a temporary file, and deleted immediately after completion; Render free-tier containers sleep after idle.'
      }
    ],
    decisions: [
      {
        decision: 'Keep browser-native Web Speech default and gate optional Whisper fallback explicitly',
        rationale:
          'Live capture runs immediately with zero server transmission, while uploaded files retain an optional CPU fallback capped against OOM crashes.',
        tradeoff:
          'Free-tier Render sleep delays (~1 min first cold wake) and 45s/15 MB bounds mean the sidecar is intended for prototype clips rather than high-throughput production.'
      }
    ],
    challenges: [
      {
        challenge: 'Preventing OOM exhaustion on lightweight CPU inference containers',
        solution:
          'Enforced INT8 quantization on Whisper tiny, strict 15 MB / 45-second validation, and an asyncio.Semaphore(2) worker cap.'
      }
    ],
    outcomes: [
      'Account-free experimental Next.js static export supporting 9 languages, instant transcript search highlighting, and TXT/JSON/SRT/WebVTT exports.',
      'Consolidates prior audio-note experiments into a single documented prototype clearly separating browser-local sessions from optional `/transcribe` uploads.'
    ],
    tech: ['Next.js', 'TypeScript', 'Web Audio API', 'IndexedDB', 'FastAPI', 'faster-whisper (INT8)'],
    highlights: [
      { label: 'Local Audio', value: '16 kHz WAV + IndexedDB' },
      { label: 'Exports', value: 'TXT · JSON · SRT · VTT' },
      { label: 'Sidecar Bounds', value: '15 MB · 45s · Semaphore(2)' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/aurascribe-architecture.svg'),
        caption:
          'AuraScribe hybrid local-first studio: Web Audio 16 kHz PCM capture, IndexedDB storage, 4-format exporters, and semaphore-bounded faster-whisper sidecar.'
      }
    ],
    links: [],
    keywords: ['aurascribe', 'transcription', 'whisper', 'indexeddb', 'srt', 'webvtt', 'web audio']
  },
  {
    slug: 'project-raseed',
    number: '12',
    title: 'Project Raseed - Multimodal Receipt Prototype',
    shortTitle: 'Project Raseed',
    tier: 'engineering',
    classification: 'Team Hackathon Project',
    classificationLabel: 'Team Hackathon Project - Mugiwara no Ichimi',
    category: 'Applied AI & Education',
    status: 'Experimental Prototype',
    timeframe: 'July 2025 · Team Mugiwara no Ichimi',
    tagline:
      'Team Mugiwara no Ichimi Google Agentic AI Day submission featuring a Flutter + Firebase receipt organizer, simulated Google Wallet pass workflow, and FastAPI/Vertex AI assistant integrations.',
    summary:
      'Collaborative hackathon product built during the July 2025 Google Agentic AI Day by Team Mugiwara no Ichimi (itzz-keerthi, githubjerin, SreejithMVarma, and Shaik Balaji Mahammad Rafi), pairing a cross-platform Flutter client with cloud receipt extraction and wallet-pass workflows.',
    role: 'Team Contributor (Team Mugiwara no Ichimi)',
    problem:
      'Paper receipts clutter personal finances and obscure subscription trends, requiring camera-first capture, structured category summaries, and portable wallet pass previews.',
    context:
      'Public GitHub team repository (`Rafi-SBM/mugiwara-no-ichimi`) built across Google Agentic AI Day sprint rounds with clear separation between checked-in Flutter client code and external backend endpoints.',
    contributions: [
      'Collaborated within Team Mugiwara no Ichimi alongside itzz-keerthi, githubjerin, and SreejithMVarma across client integration, receipt UI flows, and hackathon architecture presentation.',
      'Integrated Firebase Auth, Cloud Firestore (`wallet_passes`), Firebase Storage upload hooks, card-swiper receipt carousels (`flutter_card_swiper`), and scannable QR pass previews (`qr_flutter`).',
      'Documented the boundary between checked-in Flutter client screens, simulated Google Wallet demo workflows (`googlewalletdemo.dart`), and the team’s documented FastAPI receipt/insights API.'
    ],
    teamContext:
      'Team Mugiwara no Ichimi - collaborative build with contributors itzz-keerthi, githubjerin, SreejithMVarma, and Shaik Balaji Mahammad Rafi (Google Agentic AI Day 2025).',
    architectureSummary:
      'Flutter Client (Firebase Auth + Firestore wallet_passes + Firebase Storage + Card Swiper & QR UI) -> Simulated Wallet Pass Demo -> External FastAPI + Gemini / Vertex AI Receipt & Smart-Actions Backend.',
    architectureModules: [
      {
        title: 'Flutter Client & Firebase Receipt Store',
        detail:
          'Provides authenticated image upload, Firestore wallet_passes synchronization, swipeable receipt stacks, and QR pass visualization across mobile platforms.'
      },
      {
        title: 'Simulated Google Wallet Pass Prototype',
        detail:
          'Demonstrates loyalty and receipt pass card formatting in-app cleanly as an interactive hackathon demo (`googlewalletdemo.dart`).'
      },
      {
        title: 'External Multimodal Extraction & Smart-Actions API',
        detail:
          'Connects the Flutter assistant and smart-actions views to documented FastAPI multimodal parsing endpoints (deployed externally rather than bundled inside the `receipt_manager` client folder).'
      }
    ],
    decisions: [
      {
        decision: 'Separate Flutter client + Firebase storage from Python Vertex AI backend endpoints',
        rationale:
          'Allowed mobile and AI teammates to iterate in parallel during tight Google Agentic AI Day sprint windows.',
        tradeoff:
          'Client smart-actions views depend on configuring an external FastAPI backend URL at runtime.'
      }
    ],
    challenges: [
      {
        challenge: 'Keeping public portfolio documentation strictly accurate to checked-in repository code',
        solution:
          'Explicitly scoped the public case study to the verified `receipt_manager` Flutter + Firebase implementation, simulated Wallet pass flow, and documented backend API contract.'
      }
    ],
    outcomes: [
      'Delivered working multi-screen Flutter hackathon prototype with Team Mugiwara no Ichimi at Google Cloud Agentic AI Day 2025.',
      'Public team repository archived on GitHub (`Rafi-SBM/mugiwara-no-ichimi`).'
    ],
    tech: ['Flutter / Dart', 'Firebase Auth', 'Cloud Firestore', 'Firebase Storage', 'FastAPI (Backend API)', 'Gemini / Vertex AI'],
    highlights: [
      { label: 'Event', value: 'Google Agentic AI Day' },
      { label: 'Team', value: 'Mugiwara no Ichimi' },
      { label: 'Client Stack', value: 'Flutter + Firebase' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/raseed-architecture.svg'),
        caption:
          'Project Raseed team architecture separating verified Flutter/Firebase client flows, simulated Wallet demo, and documented external FastAPI/Vertex AI services.'
      }
    ],
    links: [
      { label: 'Inspect GitHub Repository', url: 'https://github.com/Rafi-SBM/mugiwara-no-ichimi', kind: 'github' }
    ],
    keywords: ['raseed', 'mugiwara-no-ichimi', 'flutter', 'firebase', 'google agentic ai day', 'receipts']
  },
  {
    slug: 'vaidyam',
    number: '13',
    title: 'Vaidyam - Zero-to-Launch Shopify Storefront',
    shortTitle: 'Vaidyam',
    tier: 'engineering',
    classification: 'Proprietary Production System',
    classificationLabel: 'Proprietary Production System - Kerala Ayurveda Ltd.',
    category: 'E-Commerce & Web Systems',
    status: 'Production - Shipped',
    timeframe: '2026 · Kerala Ayurveda Ltd.',
    tagline:
      'Production Shopify storefront built from initial theme foundation to launch with custom Liquid snippets, localization drawers, and referral/subscription modules.',
    summary:
      'Architected and launched Vaidyam from scratch during my Kerala Ayurveda internship - building bespoke Liquid snippets (vaidyam-subscription-dialog, vaidyam-referral-hub, vaidyam-country-picker, article concern tags) and lean native interactions.',
    role: 'Agentic AI Intern - Storefront Engineering',
    problem:
      'Launching an authentic Ayurveda commerce/editorial experience required modular merchandising, international localization selectors, and referral/subscription dialogs without bloated third-party Shopify scripts.',
    context:
      'Built directly inside the Vaidyam Shopify theme repository alongside clinical editorial and referral flows.',
    contributions: [
      'Authored custom Shopify Liquid snippets covering country localization (`vaidyam-country-picker`), referral hubs/unlocks (`vaidyam-referral-hub`), reader registration dialogs, and article concern cards.',
      'Engineered lean native JavaScript cart drawer, variant picking, and subscription modals instead of stacking external plugins.',
      'Completed cross-viewport design QA and launch-readiness verification.'
    ],
    teamContext: 'Built alongside merchandising and editorial stakeholders during Kerala Ayurveda internship.',
    architectureSummary: 'Modular Shopify Liquid snippets + vanilla JS storefront interactions + structured editorial layouts.',
    architectureModules: [
      {
        title: 'Custom Vaidyam Liquid Modules',
        detail:
          'Discrete, reusable `.liquid` partials for country selection, referral unlock dialogs, reader registration, and editorial concern taxonomy.'
      },
      {
        title: 'Zero-Bloat Cart & Localization UX',
        detail:
          'Native browser drawer and country/language pickers avoiding heavy app-store bundles.'
      }
    ],
    decisions: [
      {
        decision: 'Bespoke Liquid partials over third-party referral & subscription widgets',
        rationale: 'Preserves layout stability and avoids unowned JS network bloat.',
        tradeoff: 'Requires in-house Liquid maintenance in exchange for clean speed.'
      }
    ],
    challenges: [
      {
        challenge: 'Bridging rich long-form editorial articles cleanly into product/referral actions',
        solution:
          'Created dedicated concern cards and modular reader quote/unlock snippets embedded cleanly into article templates.'
      }
    ],
    outcomes: ['Shipped complete Vaidyam storefront theme architecture from initial setup through launch readiness.'],
    tech: ['Shopify', 'Liquid', 'JavaScript', 'HTML5', 'CSS3'],
    highlights: [
      { label: 'Delivery', value: 'Zero to Launch' },
      { label: 'Modules', value: 'Custom Vaidyam Liquid' }
    ],
    visualEvidence: [],
    links: [],
    keywords: ['vaidyam', 'shopify', 'liquid', 'ecommerce', 'kerala ayurveda']
  },
  {
    slug: 'project-phoenix',
    number: '14',
    title: 'Project Phoenix - Python Autonomous Self-Healing',
    shortTitle: 'Project Phoenix',
    tier: 'engineering',
    classification: 'Public Open-Source Project',
    category: 'Distributed AI & Production',
    status: 'Experimental Prototype',
    timeframe: 'Dec 2025 - Mar 2026',
    tagline:
      '7-module Python autonomous remediation engine pairing EventBus coordination, 4-tier agent memory, Self-Correction Engine, Meta-Learning & Q-Learning RL, and rollback controls with FastAPI & K8s CI.',
    summary:
      'Explores unattended failure monitoring, anomaly/timeout/mismatch detection, 4-strategy recovery decisioning (GREEDY, CONSERVATIVE, BALANCED, LEARNING), and explicit rollback guards across a 5-fault simulation demo.',
    role: 'Creator & Architect',
    problem:
      'Distributed services encounter cascading CPU spikes, cache pressure, replication lag, and timeouts; manual paging scales poorly, while unvalidated automated remediation risks cascading state corruption.',
    context:
      'Open-source Python prototype (`Rafi-SBM/project-phoenix`) structured around 7 core modules under `phoenix/core/` plus a FastAPI backend (`src/backend/main.py`) and Docker/Kubernetes CI manifests.',
    contributions: [
      'Built core EventBus, MessageQueue, StateManager, and four-tier memory primitives (ShortTerm, LongTerm, Episodic, Semantic) in Python.',
      'Engineered 4-type error detection (anomaly, decision mismatch, timeout, consistency violation) alongside rule-based, ML, hybrid, and rollback correction strategies with Q-learning adaptation.',
      'Added FastAPI orchestration endpoints plus pytest unit/chaos suites and Docker/Kubernetes deployment workflows (distinguishing the 5-scenario demo clearly from live production workloads).'
    ],
    teamContext: 'Independent open-source systems research prototype.',
    architectureSummary:
      'EventBus & StateManager -> Health Monitor & Failure Detector -> 4-Strategy Decision Engine -> Recovery Orchestrator & Self-Correction + Rollback -> Q-Learning Adaptation.',
    architectureModules: [
      {
        title: '7-Module Python Autonomous Healer (`phoenix/core/`)',
        detail:
          'Separates monitoring, failure detection, 4-tier agent memory, self-correction feedback, decision risk scoring, recovery orchestration, and reinforcement-learning adaptation.'
      },
      {
        title: 'Simulated Fault Suite & FastAPI Control Plane',
        detail:
          'Validates 5 simulated fault scenarios (CPU spike, cache pressure, DB replication lag, API error rate, LB latency) paired with pytest unit/chaos specs and Docker/K8s manifests.'
      }
    ],
    decisions: [
      {
        decision: 'Enforce explicit rollback mechanisms alongside conservative/learning decision strategies',
        rationale: 'Automated remediation must revert cleanly when recovery actions fail verification invariants.',
        tradeoff: 'Higher checkpoint and state bookkeeping overhead per recovery cycle.'
      }
    ],
    challenges: [
      {
        challenge: 'Testing autonomous recovery loops deterministically without production outage blast radius',
        solution:
          'Built reproducible 5-fault simulation harnesses and isolated pytest/chaos test suites (75+ documented test definitions in README) separate from live infrastructure claims.'
      }
    ],
    outcomes: [
      'Demonstrated 5/5 recovery resolution inside the deterministic Python simulation demo alongside Docker/K8s CI workflows; ideas carried directly into Connectomes DAG validation research.'
    ],
    tech: ['Python', 'FastAPI', 'Pytest / Chaos Tests', 'Q-Learning / Meta-Learning', 'Docker', 'Kubernetes', 'Ollama'],
    highlights: [
      { label: 'Focus', value: 'Self-Healing Modules' },
      { label: 'Infra', value: 'Docker + K8s CI' }
    ],
    visualEvidence: [
      {
        type: 'playground',
        playgroundType: 'phoenix',
        caption: 'Interactive Simulation: Simulated fault detection & gated remediation trace.'
      }
    ],
    links: [
      { label: 'Inspect GitHub Repository', url: 'https://github.com/Rafi-SBM/project-phoenix', kind: 'github' }
    ],
    keywords: ['phoenix', 'self-healing', 'kubernetes', 'docker', 'rollback', 'observability']
  },
  {
    slug: 'pysan',
    number: '15',
    title: 'PySan - Python Environment & Bloat Analyzer',
    shortTitle: 'PySan',
    tier: 'engineering',
    classification: 'Public Open-Source Project',
    category: 'Developer Tools',
    status: 'Open Source - Live',
    timeframe: '2025 - 2026',
    tagline:
      'Zero-upload browser analyzer inspecting Python distributions via Requires-Dist dependency graphs so cleanup never deletes load-bearing libraries like nvidia-cublas.',
    summary:
      'Pairs a stdlib-only local collector script (`scripts/pysan_collect.py`) with a React 19 + TypeScript in-browser graph explorer that anchors keep-sets across transitive dependencies before generating safe uninstall & restore scripts.',
    role: 'Creator & Maintainer',
    problem:
      'Sorting installed Python packages purely by megabytes tricks developers into deleting massive transitive dependencies (`nvidia-cublas-cu12`, CUDA wheels) that break `torch` at import time.',
    context: 'MIT open-source client-side tool deployed via GitHub Pages with Vitest unit coverage.',
    contributions: [
      'Built the dependency-graph expander resolving `Requires-Dist` edges from user-anchored engineering profiles (ML, web backend, testing, DevOps).',
      'Wrote the stdlib-only collector (`scripts/pysan_collect.py`) and React 19 review UI emitting backup, removal, and rollback commands locally.'
    ],
    teamContext: 'Solo open-source developer tool.',
    architectureSummary: 'Local stdlib JSON collector -> Browser React 19 Requires-Dist graph expander -> Auditable cleanup script generator.',
    architectureModules: [
      {
        title: 'Priority Classification & Reachability Engine',
        detail:
          'Protects packaging tools, manual pins, profile anchors, and every transitive `Requires-Dist` dependency before flagging bloat for review.'
      }
    ],
    decisions: [
      {
        decision: '100% browser execution generating reviewable commands rather than auto-uninstalling',
        rationale: 'Refuses network upload of private manifests and lets developers verify before mutating environments.',
        tradeoff: 'Requires running the tiny offline collector script once per environment.'
      }
    ],
    challenges: [
      {
        challenge: 'Distinguishing top-level bloat from heavy indirect ML/GPU dependencies',
        solution:
          'Modeled full `Requires-Dist` reachability from selected usage profiles rather than sorting by package size alone.'
      }
    ],
    outcomes: ['Live on GitHub Pages (`rafi-sbm.github.io/PySan`) with MIT license and automated Vitest verification.'],
    tech: ['React 19', 'TypeScript', 'Vite', 'Vitest', 'Python Metadata'],
    highlights: [
      { label: 'Privacy', value: 'Zero Server Upload' },
      { label: 'Graph', value: 'Requires-Dist Reachability' }
    ],
    visualEvidence: [],
    links: [
      { label: 'Launch PySan', url: 'https://rafi-sbm.github.io/PySan/', kind: 'live' },
      { label: 'Inspect GitHub Repository', url: 'https://github.com/Rafi-SBM/PySan', kind: 'github' }
    ],
    keywords: ['pysan', 'python', 'dependencies', 'requires-dist', 'static analysis', 'typescript']
  },
  {
    slug: 'shortcut-sensei',
    number: '16',
    title: 'Shortcut Sensei - Keyboard Mastery Platform',
    shortTitle: 'Shortcut Sensei',
    tier: 'engineering',
    classification: 'Public Open-Source Project',
    category: 'Applied AI & Education',
    status: 'Production - Live',
    timeframe: '2024 - 2025',
    tagline:
      '30+ application shortcut platform pairing React quizzes, Express 5 REST APIs, Supabase/PostgreSQL storage, and Clerk/OAuth authentication.',
    summary:
      'Full-stack learning ecosystem featuring interactive quizzes across VS Code, Adobe, Office, and Slack workflows, bookmarking, community forum threads, and multi-provider authentication.',
    role: 'Creator & Lead Builder',
    problem:
      'Static cheat sheets fail to build muscle-memory fluency across real engineering, design, and productivity software.',
    context: 'Hosted full-stack web application backed by an open production build repository (`Shortcut-Sensei-build`).',
    contributions: [
      'Engineered 30+ application shortcut guides, interactive React quiz workflows, bookmarks, and live search.',
      'Built the Express 5 REST backend (`express-rate-limit`, `helmet`, OAuth/JWT, Clerk integration) and Supabase persistence.'
    ],
    teamContext: 'Led architecture and production build system.',
    architectureSummary: 'React frontend + Node/Express 5 API + Clerk/OAuth auth + Supabase PostgreSQL persistence.',
    architectureModules: [
      {
        title: '30+ App Guides & Interactive Quizzes',
        detail: 'Categorizes shortcuts by application workflow with bookmark persistence and community Q&A.'
      },
      {
        title: 'Hardened Express 5 Auth & API Tier',
        detail: 'Combines Helmet headers, rate limiting, express-validator, and Clerk/OAuth login flows.'
      }
    ],
    decisions: [
      {
        decision: 'Interactive timed recall drills paired with bookmarks instead of flat tables',
        rationale: 'Active testing accelerates daily keyboard habit formation.',
        tradeoff: 'Requires handling browser-reserved key combinations carefully.'
      }
    ],
    challenges: [
      {
        challenge: 'Browser interception of OS/tab shortcuts (Cmd+W, Ctrl+T)',
        solution: 'Combined safe key-listener hooks with clean multi-chord interactive fallbacks.'
      }
    ],
    outcomes: ['Live Firebase frontend alongside open full-stack `Shortcut-Sensei-build` repository.'],
    tech: ['React 18', 'Node.js', 'Express 5', 'Supabase', 'Clerk Auth', 'Firebase'],
    highlights: [
      { label: 'Catalog', value: '30+ Apps · 2,300+ Keys' },
      { label: 'Backend', value: 'Express 5 + Supabase' }
    ],
    visualEvidence: [],
    links: [
      { label: 'Launch Shortcut Sensei', url: 'https://shortcut-sensei-1305f.web.app', kind: 'live' },
      { label: 'Inspect GitHub Repository', url: 'https://github.com/Rafi-SBM/Shortcut-Sensei-build', kind: 'github' }
    ],
    keywords: ['shortcut sensei', 'shortcuts', 'react', 'express', 'supabase', 'clerk']
  },
  {
    slug: 'memo-no-sekai',
    number: '17',
    title: 'Memo no Sekai - Encrypted Offline Notebook',
    shortTitle: 'Memo no Sekai',
    tier: 'engineering',
    classification: 'Public Open-Source Project',
    category: 'Developer Tools',
    status: 'Open Source - Live',
    timeframe: '2025',
    tagline:
      'Next.js 15 Markdown notebook storing memos locally in IndexedDB with per-memo browser encryption before persistence and opt-in PostgreSQL sync.',
    summary:
      'Quiet local-first writing workspace inspired by Japanese minimalism: writes to IndexedDB (explicitly avoiding 5 MB localStorage truncation), encrypts locked entries in browser before storage, and supports optional synced DB mode.',
    role: 'Creator',
    problem:
      'Conventional cloud note tools require accounts and harvest metadata, while naive `localStorage` prototypes silently drop edits past ~5 MB when notes embed images.',
    context: 'MIT-licensed Next.js 15 app deployed live at memo-no-sekai.vercel.app.',
    contributions: [
      'Engineered Next.js 15 + TypeScript workspace defaulting to IndexedDB persistence with graceful `localStorage` fallback banners for locked-down windows.',
      'Implemented pre-storage in-browser encryption so locked memo plaintext never reaches IndexedDB or optional opt-in PostgreSQL (`pg`) / SQLite storage.'
    ],
    teamContext: 'Solo engineering build.',
    architectureSummary: 'Next.js 15 UI -> Browser-first password encryption -> IndexedDB primary store (or opt-in PG sync).',
    architectureModules: [
      {
        title: 'IndexedDB-First Engine with Fallback Warning',
        detail: 'Handles embedded Markdown images safely past localStorage limits and warns explicitly if sandboxed windows block IndexedDB.'
      }
    ],
    decisions: [
      {
        decision: 'IndexedDB default + opt-in PostgreSQL sync (`DATABASE_URL`) rather than mandatory accounts',
        rationale: 'Guarantees immediate zero-telemetry utility while leaving multi-device sync possible for self-hosters.',
        tradeoff: 'Local-only memos stay per-profile unless backed up or synced via passphrase.'
      }
    ],
    challenges: [
      {
        challenge: 'Silently dropped writes above localStorage quotas (~5 MB)',
        solution: 'Replaced localStorage primary persistence with IndexedDB and portable backup export.'
      }
    ],
    outcomes: ['Live deployment at memo-no-sekai.vercel.app and public GitHub repository (`Memo_no_Sekai`).'],
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'IndexedDB', 'PostgreSQL / SQLite', 'Client Encryption'],
    highlights: [
      { label: 'Storage', value: 'IndexedDB + Encryption' },
      { label: 'Deployment', value: 'Live on Vercel' }
    ],
    visualEvidence: [],
    links: [
      { label: 'Launch Memo no Sekai', url: 'https://memo-no-sekai.vercel.app', kind: 'live' },
      { label: 'Inspect GitHub Repository', url: 'https://github.com/Rafi-SBM/Memo_no_Sekai', kind: 'github' }
    ],
    keywords: ['memo no sekai', 'indexeddb', 'encryption', 'nextjs', 'markdown', 'notes']
  },
  {
    slug: 'edge-cdn-mp3-streaming',
    number: '18',
    title: 'Edge CDN MP3 Streaming (tts-blogs)',
    shortTitle: 'Edge CDN MP3 Streaming',
    tier: 'engineering',
    classification: 'Proprietary Production System',
    classificationLabel: 'Proprietary Production System - Kerala Ayurveda Ltd.',
    category: 'E-Commerce & Web Systems',
    status: 'Production - Shipped',
    timeframe: '2026 · Kerala Ayurveda Ltd.',
    tagline:
      'Serverless article-to-audio synthesis and three-tier Edge CDN MP3 caching service (tts-serverless-service) with synchronized Web Audio playback.',
    summary:
      'Converts long-form wellness articles into semantically chunked MP3 streams cached across Vercel’s global Edge CDN (`tts-serverless-service.vercel.app`), pairing zero marginal repeat compute with a custom waveform player.',
    role: 'Agentic AI Intern - Edge Systems Engineering',
    problem:
      'Per-character commercial TTS billing scales poorly on high-traffic blogs, whereas naive synchronous whole-article synthesis breaches serverless timeouts.',
    context:
      'Engineered during Kerala Ayurveda Ltd. R&D and deployed via Vercel serverless edge functions.',
    contributions: [
      'Designed semantic sentence-boundary chunking and deterministic content-addressed MP3 cache keys.',
      'Built the Edge CDN caching pipeline (`tts-serverless-service.vercel.app`), interactive HTML5/Web Audio waveform player, and 5 architecture diagrams.'
    ],
    teamContext: 'Developed during the Kerala Ayurveda Ltd. internship.',
    architectureSummary: 'Sentence tokenizer -> serverless synthesis -> 3-tier Edge CDN MP3 cache -> browser Web Audio controller.',
    architectureModules: [
      {
        title: 'Semantic Sentence Chunker & Edge Cache',
        detail: 'Splits editorial articles cleanly at linguistic boundaries and caches immutable MP3 outputs globally.'
      }
    ],
    decisions: [
      {
        decision: 'Content-addressed static MP3 CDN caching over live WebSocket TTS streaming',
        rationale: 'Editorial blog articles rarely change minute-to-minute, eliminating repeated origin synthesis compute.',
        tradeoff: 'Initial warm-up synthesis on first article read.'
      }
    ],
    challenges: [
      {
        challenge: 'Serverless function execution timeouts on multi-thousand-word articles',
        solution: 'Chunked synthesis pipeline paired with CDN-cached segment playback.'
      }
    ],
    outcomes: [
      'Deployed live serverless service (`tts-serverless-service.vercel.app`) with five documented architecture blueprints.'
    ],
    tech: ['TypeScript', 'Node.js', 'Vercel Serverless', 'Edge CDN', 'Web Audio API', 'MP3 Chunking'],
    highlights: [
      { label: 'Caching', value: '3-Tier Edge CDN' },
      { label: 'Diagrams', value: '5 Blueprints' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/tts-blogs/diagram-01.webp'),
        caption: 'High-level Edge CDN MP3 streaming and serverless synthesis architecture.'
      },
      {
        type: 'image',
        src: getAsset('/media/tts-blogs/diagram-02.webp'),
        caption: 'Semantic text tokenization and chunking boundary pipeline.'
      }
    ],
    links: [
      { label: 'Inspect Service Endpoint', url: 'https://tts-serverless-service.vercel.app', kind: 'live' }
    ],
    keywords: ['tts-blogs', 'edge cdn', 'mp3', 'serverless', 'web audio', 'kerala ayurveda']
  },
  {
    slug: 'ayurveda-rag-api',
    number: '19',
    title: 'Ayurvedic Agentic RAG - Treatises Retrieval API',
    shortTitle: 'Ayurvedic Agentic RAG',
    tier: 'engineering',
    classification: 'Proprietary Production System',
    classificationLabel: 'Proprietary Production System - Kerala Ayurveda Ltd.',
    category: 'Clinical & Health AI',
    status: 'Production - Shipped',
    timeframe: '2026 · Kerala Ayurveda Ltd.',
    tagline:
      'OpenAI-compatible FastAPI RAG engine blending dense vectors (Upstash) and sparse BM25 with Reciprocal Rank Fusion over 35+ classical treatises.',
    summary:
      'Hybrid retrieval architecture combining custom OCR corpus ingestion, pre-synthesis artifact cleaning, Reciprocal Rank Fusion, SearXNG biomedical fallback, and Opik evaluation telemetry.',
    role: 'Agentic AI Intern - Retrieval Lead',
    problem:
      'Pure embedding search smooths out exact Sanskrit botanical/formulation names vital in classical Ayurvedic clinical references.',
    context:
      'Internal R&D platform built at Kerala Ayurveda Ltd. (source code proprietary to the organization; architecture patterns documented safely without internal corpora).',
    contributions: [
      'Built custom OCR extraction, semantic chunking, and noise-stripping cleaners across 35+ Ayurvedic texts.',
      'Engineered parallel Upstash Vector + BM25 retrieval with Reciprocal Rank Fusion, DeepEval/Ragas retrieval & groundedness scoring, and Opik tracing over an OpenAI-compatible SSE FastAPI interface.'
    ],
    teamContext: 'Built for internal R&D at Kerala Ayurveda Ltd.',
    architectureSummary: 'Dual Dense + BM25 Index -> Reciprocal Rank Fusion -> Pre-Synthesis Cleaner -> OpenAI SSE FastAPI + Opik.',
    architectureModules: [
      {
        title: 'Dual-Index Hybrid Retrieval + RRF',
        detail: 'Combines semantic vectors and exact lexical BM25 scores without neural ranker fragility.'
      },
      {
        title: 'Opik Latency & Cost Telemetry',
        detail: 'Logs per-query token spend, latency, and retrieved source citations.'
      }
    ],
    decisions: [
      {
        decision: 'Reciprocal Rank Fusion (k=60) over dense-only vector search',
        rationale: 'Preserves exact classical Sanskrit formulation nomenclature alongside natural symptom queries.',
        tradeoff: 'Requires synchronized sparse and dense corpus indexing.'
      }
    ],
    challenges: [
      {
        challenge: 'Diacritics and noisy scanned volume headers corrupting chunk semantics',
        solution:
          'Added pre-synthesis cleanup stripping structural OCR boilerplate before prompt assembly.'
      }
    ],
    outcomes: ['Delivered internal OpenAI-compatible RAG service; private repository kept confidential.'],
    tech: ['Python 3.11', 'FastAPI', 'Upstash Vector', 'BM25', 'Reciprocal Rank Fusion', 'DeepEval / Ragas', 'Opik', 'SearXNG'],
    highlights: [
      { label: 'Corpus', value: '35+ Classical Texts' },
      { label: 'Fusion', value: 'Dense + BM25 RRF' }
    ],
    visualEvidence: [],
    links: [],
    keywords: ['ayurveda', 'rag', 'bm25', 'rrf', 'ocr', 'fastapi', 'kerala ayurveda']
  },
  {
    slug: 'yoga-platform',
    number: '20',
    title: 'Intelligent Yoga & Pranayama Platform',
    shortTitle: 'Yoga & Pranayama Platform',
    tier: 'engineering',
    classification: 'Proprietary Production System',
    classificationLabel: 'Proprietary Production System - Kerala Ayurveda Ltd.',
    category: 'Clinical & Health AI',
    status: 'Production - Live',
    timeframe: '2026 · Kerala Ayurveda Ltd.',
    tagline:
      'Biomechanical safety-gated Ashtanga yoga platform powered by a 10-step deterministic engine spanning 242 classical asanas and 32 contraindication categories.',
    summary:
      'Next.js platform assembling time-bounded therapeutic routines via a 10-step deterministic engine across 242 asanas and 32 contraindication categories, enforcing health constraints and biomechanical sequencing.',
    role: 'Agentic AI Intern - Full-Stack & Safety Logic',
    problem:
      'Generic generative wellness prompts recommend dangerous inversions or breath retentions to users with medical contraindications.',
    context: 'Developed at Kerala Ayurveda Ltd. and deployed live at yoga-app-indol.vercel.app.',
    contributions: [
      'Modeled anatomical focus and 32 medical contraindication categories over 242 postures.',
      'Built a 10-step deterministic sequencing engine (Ayurvedic scoring, biomechanical progression, safety filtering) plus a live Pranayama breath pacing clock.'
    ],
    teamContext: 'Developed during the Kerala Ayurveda Ltd. internship with domain review.',
    architectureSummary: 'Deterministic contraindication matrix -> sequencing state machine -> interactive breathing cadence timer.',
    architectureModules: [
      {
        title: 'Deterministic Contraindication Matrix',
        detail: 'Excludes high-risk poses hard-coded per clinical profile before routine generation.'
      }
    ],
    decisions: [
      {
        decision: 'Rule-based safety exclusion matrix before UI assembly',
        rationale: 'Clinical contraindications cannot be left to probabilistic prompt adherence.',
        tradeoff: 'Requires curated per-asana contraindication metadata.'
      }
    ],
    challenges: [
      {
        challenge: 'Adapting authentic multi-stage progression cleanly across 10m, 20m, and 45m windows',
        solution: 'Weighted progression phases proportionally against user time budgets.'
      }
    ],
    outcomes: ['Live web application (`yoga-app-indol.vercel.app`).'],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    highlights: [
      { label: 'Postures', value: '242 Mapped · 32 Contraind.' },
      { label: 'Engine', value: '10-Step Deterministic' }
    ],
    visualEvidence: [],
    links: [
      { label: 'Launch Yoga Platform', url: 'https://yoga-app-indol.vercel.app/', kind: 'live' }
    ],
    keywords: ['yoga', 'pranayama', 'safety guardrails', 'nextjs', 'kerala ayurveda']
  },
  {
    slug: 'dosha-finder',
    number: '21',
    title: 'AI Prakriti / Dosha Diagnostic Assessment',
    shortTitle: 'Dosha Finder',
    tier: 'engineering',
    classification: 'Proprietary Production System',
    classificationLabel: 'Proprietary Production System - Kerala Ayurveda Ltd.',
    category: 'Clinical & Health AI',
    status: 'Production - Live',
    timeframe: '2026 · Kerala Ayurveda Ltd.',
    tagline:
      'Compresses classical 300-item Prakriti assessments into a 40-question adaptive diagnostic with real-time SVG tri-dosha radar output.',
    summary:
      'Computes normalized Vata-Pitta-Kapha equilibrium across physical, metabolic, and mental dimensions in the browser with personalized Dinacharya lifestyle guidance.',
    role: 'Agentic AI Intern - Frontend & Scoring Model',
    problem: 'Traditional 300-question Ayurvedic diagnostic forms cause steep user drop-off on web and mobile.',
    context: 'Built at Kerala Ayurveda Ltd. and deployed live at dosha-finder-kal.vercel.app.',
    contributions: [
      'Structured a 40-question weighted scoring pipeline across Sharirika, Agni/Koshtha, and Manasika axes.',
      'Implemented instant normalized tri-dosha SVG radar plots and responsive routine guidance.'
    ],
    teamContext: 'Developed during the Kerala Ayurveda Ltd. internship.',
    architectureSummary: 'Weighted tri-dosha psychometric scoring model driving real-time SVG radar rendering.',
    architectureModules: [
      {
        title: 'Tri-Axis Normalized Vectorizer',
        detail: 'Computes normalized V-P-K scores cleanly without server round-trips.'
      }
    ],
    decisions: [
      {
        decision: 'Client-side scoring and crisp SVG radar plot',
        rationale: 'Zero-latency transitions across assessment steps on mobile networks.',
        tradeoff: 'Requires careful weight calibration against classical references.'
      }
    ],
    challenges: [
      {
        challenge: 'Reducing intake fatigue from 300 items without collapsing multi-dosha nuance',
        solution: 'Selected high-signal discriminators spanning physical structure, digestion, and temperament.'
      }
    ],
    outcomes: ['Live deployed assessment experience (`dosha-finder-kal.vercel.app`).'],
    tech: ['Next.js', 'React', 'SVG Visualization', 'Psychometric Scoring', 'Tailwind CSS'],
    highlights: [
      { label: 'Flow', value: '300 -> 40 Items' },
      { label: 'Output', value: 'Live SVG Radar' }
    ],
    visualEvidence: [],
    links: [
      { label: 'Launch Dosha Finder', url: 'https://dosha-finder-kal.vercel.app/', kind: 'live' }
    ],
    keywords: ['dosha', 'prakriti', 'assessment', 'svg', 'kerala ayurveda']
  },
  {
    slug: 'yuki-voice-agent',
    number: '22',
    title: 'Yuki - Real-Time Multilingual Voice AI',
    shortTitle: 'Yuki Voice AI',
    tier: 'engineering',
    classification: 'Public Open-Source Project',
    category: 'Applied AI & Education',
    status: 'Open Source - Live',
    timeframe: 'Jun 2026 - Jul 2026',
    tagline:
      'Full-duplex voice agent using LiveKit WebRTC SFU, Silero VAD v5, Whisper Large v3, Groq LLMs, and localized Kokoro-82M ONNX streaming TTS across 7+ languages.',
    summary:
      'Sub-second real-time multilingual voice AI pipeline with multi-key failover, instant barge-in detection, multithreaded Kokoro-82M CPU TTS inference, and custom Japanese G2P normalization via pykakasi and jaconv.',
    role: 'Creator & Architect',
    problem:
      'Turn-based voice bots suffer awkward multi-second stalls, break down on instant user barge-in, and mispronounce Japanese scripts with hosted proprietary TTS lock-in.',
    context:
      'Built across TypeScript frontend (`yuki-voice-agent.vercel.app`) and Python real-time WebRTC/ONNX audio pipeline (`Rafi-SBM/koe-Yuki`).',
    contributions: [
      'Engineered a full-duplex real-time voice agent on LiveKit WebRTC SFU, Silero VAD v5, Whisper Large v3, and Groq-hosted LLMs achieving sub-second latency with multi-key failover and instant barge-in.',
      'Developed a localized Kokoro-82M ONNX streaming TTS engine with multithreaded CPU optimization, automated language routing across 7+ languages, and custom Japanese G2P normalization using pykakasi and jaconv.'
    ],
    teamContext: 'Solo voice AI engineering project.',
    architectureSummary:
      'LiveKit WebRTC SFU -> Silero VAD v5 barge-in -> Whisper Large v3 -> Groq LLM failover -> Kokoro-82M ONNX streaming TTS.',
    architectureModules: [
      {
        title: 'LiveKit WebRTC & Silero VAD Barge-In',
        detail: 'Low-latency full-duplex audio transport interrupting active synthesis cleanly when the speaker talks over playback.'
      },
      {
        title: 'Kokoro-82M ONNX Multilingual & Japanese G2P',
        detail: 'Local CPU-optimized ONNX speech synthesis across 7+ languages with pykakasi/jaconv Japanese phoneme normalization.'
      }
    ],
    decisions: [
      {
        decision: 'Self-hosted Kokoro-82M ONNX streaming TTS over metered cloud voice APIs',
        rationale: 'Eliminates external TTS round-trip latency and preserves custom Japanese pronunciation normalization.',
        tradeoff: 'Requires multithreaded CPU tuning in deployment containers.'
      }
    ],
    challenges: [
      {
        challenge: 'Japanese kanji/kana reading normalization before phoneme synthesis',
        solution: 'Chained pykakasi and jaconv G2P normalization ahead of Kokoro-82M phonemization.'
      }
    ],
    outcomes: [
      'Achieved sub-second interaction latency across 7+ languages with live Vercel frontend and open-source GitHub repository (`koe-Yuki`).'
    ],
    tech: ['LiveKit WebRTC', 'Silero VAD v5', 'Whisper Large v3', 'Kokoro-82M ONNX', 'Groq', 'pykakasi', 'Next.js'],
    highlights: [
      { label: 'Latency', value: 'Sub-Second Duplex' },
      { label: 'Speech Engine', value: 'Kokoro-82M ONNX (7+ Langs)' }
    ],
    visualEvidence: [],
    links: [
      { label: 'Launch Yuki Voice Agent', url: 'https://yuki-voice-agent.vercel.app', kind: 'live' },
      { label: 'Inspect GitHub Repository', url: 'https://github.com/Rafi-SBM/koe-Yuki', kind: 'github' }
    ],
    keywords: ['yuki', 'voice ai', 'livekit', 'webrtc', 'kokoro', 'onnx', 'whisper', 'japanese']
  },
  {
    slug: 'ai-metaweb-tech',
    number: '23',
    title: 'AI & MetaWeb Tech - Advisory & MySENn Web',
    shortTitle: 'AI & MetaWeb Tech',
    tier: 'engineering',
    classification: 'Public Open-Source Project',
    category: 'E-Commerce & Web Systems',
    status: 'Production - Live',
    timeframe: 'Dec 2025',
    tagline:
      'Commercial TypeScript/Next.js web platform engineered for AI & MetaWeb Technologies and its MySENn multi-agency Special Education Needs initiative.',
    summary:
      'End-to-end client architecture, design engineering, and Vercel domain production launch (`aiandmetatech.co.uk`) delivered during freelance advisory engagements.',
    role: 'Lead Full-Stack Freelancer',
    problem:
      'Presenting enterprise AI engineering and consent-led multi-agency SEND software clearly across desktop and mobile stakeholders.',
    context: 'Completed freelance production engagement deployed cleanly with custom UK domain routing.',
    contributions: [
      'Architected responsive TypeScript/Next.js marketing and product storytelling views.',
      'Shipped custom domain Vercel deployment and open frontend repository.'
    ],
    teamContext: 'Led frontend web engineering for client stakeholders.',
    architectureSummary: 'Responsive Next.js + TypeScript web architecture hosted on Vercel custom domain.',
    architectureModules: [
      {
        title: 'Responsive Studio & MySENn Showcase',
        detail: 'Clean editorial layout structure optimized for clarity and fast mobile loading.'
      }
    ],
    decisions: [
      {
        decision: 'Lean static/SSR Next.js delivery with strict TypeScript contracts',
        rationale: 'Ensures rapid page loads and clean long-term handoff.',
        tradeoff: 'Minimal backend dependencies needed.'
      }
    ],
    challenges: [
      {
        challenge: 'Tight freelance launch window from brief to live UK production domain',
        solution: 'Composed modular reusable page sections for fast stakeholder sign-off.'
      }
    ],
    outcomes: ['Live production site (`www.aiandmetatech.co.uk`) paired with open repo (`AI-and-MetaWeb-Tech`).'],
    tech: ['TypeScript', 'Next.js', 'React', 'Vercel'],
    highlights: [
      { label: 'Type', value: 'Client Production Build' },
      { label: 'Domain', value: 'aiandmetatech.co.uk' }
    ],
    visualEvidence: [],
    links: [
      { label: 'Visit Live Site', url: 'https://www.aiandmetatech.co.uk', kind: 'live' },
      { label: 'Inspect GitHub Repository', url: 'https://github.com/Rafi-SBM/AI-and-MetaWeb-Tech', kind: 'github' }
    ],
    keywords: ['metaweb', 'mysenn', 'freelance', 'typescript', 'nextjs', 'web architecture']
  },

  // =========================================================================
  // TIER 3: PROJECT ARCHIVE (Hackathons, Experiments & Early Builds)
  // =========================================================================
  {
    slug: 'dilsedaan',
    number: '24',
    title: 'DilSeDaan - Blockchain Donation Prototype',
    shortTitle: 'DilSeDaan',
    tier: 'archive',
    classification: 'Experimental Prototype',
    classificationLabel: 'Experimental Prototype - Public Archive Repository',
    category: 'Archive & Prototypes',
    status: 'Archive - Prototype',
    timeframe: '2025',
    tagline:
      'Early full-stack blockchain prototype pairing 4 Solidity (^0.8.19) OpenZeppelin contracts, Express/MongoDB/Razorpay APIs, Socket.io alerts, and a React 18 + Ethers v6 client.',
    summary:
      'University/hackathon transparency prototype exploring milestone-locked charity disbursements across smart contracts and fiat/crypto rails, deployed locally on Hardhat chainId 1337 and configured for Polygon Mumbai testnets.',
    role: 'Blockchain & Full-Stack Prototype Developer',
    problem:
      'Charitable donation drives often lack transparent milestone release rules and public auditability between donor pledges and campaign fund disbursements.',
    context:
      'Archived open-source learning/prototype repository (`Rafi-SBM/DilSeDaan-Block-Chain`) uniting smart contracts, MongoDB campaign metadata, Razorpay payment test webhooks, and MetaMask interactions.',
    contributions: [
      'Authored 4 Solidity (^0.8.19) OpenZeppelin smart contracts: DilSeDaanContract, CharityDonationContract, MilestoneContract, and AuditContract.',
      'Built the Express/TypeScript/MongoDB backend integrating Razorpay test hooks and Socket.io campaign notifications alongside a Vite/React 18 + Ethers v6 web UI.',
      'Validated local Hardhat test deployment (`chainId: 1337`) and verified that sample rupee/meal impact statistics in README docs are illustrative placeholders rather than live production metrics.'
    ],
    teamContext: 'Solo/academic Web3 prototype build (`Rafi-SBM/DilSeDaan-Block-Chain`).',
    architectureSummary:
      'Vite + React 18 (Ethers v6 / MetaMask) -> Express + TypeScript + MongoDB + Razorpay + Socket.io -> 4 Solidity Contracts on Hardhat 1337 / Testnet.',
    architectureModules: [
      {
        title: 'Four-Contract Solidity Suite (^0.8.19 + OpenZeppelin)',
        detail:
          'Separates campaign registry, donation escrow, milestone voting/release, and public audit log emitters across DilSeDaanContract, CharityDonationContract, MilestoneContract, and AuditContract.'
      },
      {
        title: 'Express + MongoDB + Razorpay + Socket.io API',
        detail:
          'Handles campaign documents, fiat payment gateway test callbacks, and real-time donation feed broadcasts.'
      }
    ],
    decisions: [
      {
        decision: 'Keep DilSeDaan cleanly categorized in Tier 3 Archive with explicit testnet scope',
        rationale:
          'Preserves smart-contract engineering evidence while remaining transparent that checked-in deployment JSON points to local Hardhat chainId 1337 / testnets without real production TVL.',
        tradeoff:
          'Placed in Tier 3 Archive alongside earlier prototypes rather than competing with production distributed AI systems.'
      }
    ],
    challenges: [
      {
        challenge: 'Bridging synchronous EVM contract confirmations with off-chain UI state',
        solution:
          'Used Socket.io backend listeners paired with MongoDB indices so the React + Ethers v6 UI displays receipt state without heavy chain polling.'
      }
    ],
    outcomes: [
      'Complete 4-contract Solidity + MERN/Ethers prototype archived on GitHub (`Rafi-SBM/DilSeDaan-Block-Chain`).',
      'Local Hardhat (`chainId: 1337`) deployment verified; illustrative README campaign figures omitted intentionally.'
    ],
    tech: ['Solidity ^0.8.19', 'OpenZeppelin', 'Hardhat', 'Ethers v6', 'React 18 / Vite', 'Express / MongoDB', 'Razorpay'],
    highlights: [
      { label: 'Contracts', value: '4 Solidity Modules' },
      { label: 'Network Scope', value: 'Hardhat 1337 / Testnet' },
      { label: 'Tier', value: 'Archive Prototype' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/dilsedaan-architecture.svg'),
        caption:
          'DilSeDaan prototype architecture linking React 18 / Ethers v6, Express/MongoDB/Razorpay/Socket.io, and 4 OpenZeppelin Solidity contracts.'
      }
    ],
    links: [
      { label: 'Inspect GitHub Repository', url: 'https://github.com/Rafi-SBM/DilSeDaan-Block-Chain', kind: 'github' }
    ],
    keywords: ['dilsedaan', 'solidity', 'blockchain', 'ethers', 'hardhat', 'archive']
  },
  {
    slug: 'neeli-editorial',
    number: '25',
    title: 'Neelibhringadi Editorial & PDP Experiments',
    shortTitle: 'Neeli Editorial',
    tier: 'archive',
    classification: 'Experimental Prototype',
    category: 'E-Commerce & Web Systems',
    status: 'Production - Live',
    timeframe: '2026',
    tagline:
      'High-craft editorial product storytelling and modular Shopify PDP components for Neelibhringadi Keram.',
    summary:
      'Paired luxury editorial storytelling (`neeli-editorial.vercel.app`) with conversion-focused Shopify PDP components without heavy app scripts.',
    role: 'Agentic AI Intern - Frontend Engineering',
    problem: 'Traditional herbal formulations need stronger ingredient provenance alongside clean e-commerce checkout UX.',
    context: 'Developed at Kerala Ayurveda Ltd.',
    contributions: ['Engineered editorial prototype and modular PDP components using vanilla JS and Shopify Liquid.'],
    teamContext: 'Kerala Ayurveda Ltd. commerce team collaboration.',
    architectureSummary: 'Editorial storytelling experiment paired with lightweight Shopify Liquid PDP tabs.',
    architectureModules: [],
    decisions: [],
    challenges: [],
    outcomes: ['Live editorial prototype and clean canonical Shopify product page reference.'],
    tech: ['Next.js', 'Shopify Liquid', 'Vanilla JS', 'CSS'],
    highlights: [{ label: 'Tier', value: 'Archive / Commerce' }],
    visualEvidence: [],
    links: [
      { label: 'View Editorial Prototype', url: 'https://neeli-editorial.vercel.app/', kind: 'live' },
      { label: 'Canonical Shopify PDP', url: 'https://keralaayurveda.com/products/neelibringadi-keram', kind: 'external' }
    ],
    keywords: ['neeli', 'editorial', 'shopify', 'pdp', 'kerala ayurveda']
  },
  {
    slug: 'mind-sensei',
    number: '26',
    title: 'Mind-Sensei - Focus & Cognitive Drill',
    shortTitle: 'Mind-Sensei',
    tier: 'archive',
    classification: 'Public Open-Source Project',
    category: 'Archive & Prototypes',
    status: 'Archive - Prototype',
    timeframe: '2025',
    tagline:
      'Lightweight cognitive training and focus-drill web experiment built in Next.js/TypeScript.',
    summary:
      'Experimental web prototype exploring minimalist study cadence and distraction-free cognitive drills.',
    role: 'Creator',
    problem: 'Experimented with ultra-light browser focus workflows.',
    context: 'Part of the Sensei web utility series.',
    contributions: ['Built TypeScript SPA and deployed via Vercel.'],
    teamContext: 'Solo experiment.',
    architectureSummary: 'Client-side TypeScript web app.',
    architectureModules: [],
    decisions: [],
    challenges: [],
    outcomes: ['Live archived prototype (`mind-sensei.vercel.app`).'],
    tech: ['Next.js', 'TypeScript', 'React', 'Vercel'],
    highlights: [{ label: 'Tier', value: 'Archive' }],
    visualEvidence: [],
    links: [
      { label: 'Launch Prototype', url: 'https://mind-sensei.vercel.app', kind: 'live' },
      { label: 'GitHub Repo', url: 'https://github.com/Rafi-SBM/Mind-Sensei', kind: 'github' }
    ],
    keywords: ['mind-sensei', 'prototype', 'typescript']
  },
  {
    slug: 'type-sensei',
    number: '27',
    title: 'Type-Sensei - Keystroke Precision Drill',
    shortTitle: 'Type-Sensei',
    tier: 'archive',
    classification: 'Public Open-Source Project',
    category: 'Archive & Prototypes',
    status: 'Archive - Prototype',
    timeframe: '2025',
    tagline:
      'Browser typing precision and WPM feedback prototype companion to Shortcut Sensei.',
    summary: 'Focused keyboard-fluency drill tracking accuracy and cadence directly in browser.',
    role: 'Creator',
    problem: 'Quick keyboard fluency warmups for engineering workflows.',
    context: 'Experimental companion utility.',
    contributions: ['Implemented responsive TypeScript typing engine and live telemetry.'],
    teamContext: 'Solo experiment.',
    architectureSummary: 'Client-side keystroke timing engine.',
    architectureModules: [],
    decisions: [],
    challenges: [],
    outcomes: ['Live archived prototype (`type-sensei.vercel.app`).'],
    tech: ['TypeScript', 'Web UI', 'Vercel'],
    highlights: [{ label: 'Tier', value: 'Archive' }],
    visualEvidence: [],
    links: [
      { label: 'Launch Prototype', url: 'https://type-sensei.vercel.app', kind: 'live' },
      { label: 'GitHub Repo', url: 'https://github.com/Rafi-SBM/Type-Sensei', kind: 'github' }
    ],
    keywords: ['type-sensei', 'typing', 'keyboard', 'archive']
  },
  {
    slug: 'ama-vidyalaya-sih',
    number: '28',
    title: 'Ama Vidyalaya - SIH Rural EdTech Prototype',
    shortTitle: 'Ama Vidyalaya (SIH)',
    tier: 'archive',
    classification: 'Team Hackathon Project',
    category: 'Archive & Prototypes',
    status: 'Archive - Prototype',
    timeframe: '2024 · SIH Hackathon',
    tagline:
      'Gamified rural learning platform prototype for Nursery-Class 12 built during Smart India Hackathon 2024.',
    summary:
      'Early hackathon exploration combining Odisha cultural modules, interactive games, quizzes, and student progress tracking.',
    role: 'Team Contributor',
    problem: 'Accessible interactive digital education tools for rural school students.',
    context: 'Smart India Hackathon 2024 team entry.',
    contributions: ['Built interactive learning modules and progression views under hackathon sprint conditions.'],
    teamContext: 'Hackathon team prototype.',
    architectureSummary: 'Gamified multi-grade education SPA prototype.',
    architectureModules: [],
    decisions: [],
    challenges: [],
    outcomes: ['Archived public hackathon codebase (`Rafi-SBM/Project_SIH`).'],
    tech: ['JavaScript', 'HTML/CSS', 'Gamified Learning'],
    highlights: [{ label: 'Tier', value: 'Hackathon Archive' }],
    visualEvidence: [],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/Rafi-SBM/Project_SIH', kind: 'github' }
    ],
    keywords: ['sih', 'ama vidyalaya', 'hackathon', 'edtech']
  },
  {
    slug: 'sugar-circuit',
    number: '29',
    title: 'Sugar-Circuit UI Motion Sandbox',
    shortTitle: 'Sugar-Circuit',
    tier: 'archive',
    classification: 'Public Open-Source Project',
    category: 'Archive & Prototypes',
    status: 'Archive - Prototype',
    timeframe: '2025',
    tagline:
      'Exploratory TypeScript UI motion and interactive circuit sandbox preserved from early experimentation.',
    summary: 'Early TypeScript interface prototype preserved as part of iterative engineering practice.',
    role: 'Creator',
    problem: 'Rapid prototyping of expressive canvas and DOM motion primitives.',
    context: 'Personal exploratory sandbox.',
    contributions: ['Authored exploratory TypeScript sandbox repository (`Sugar-Circuit`).'],
    teamContext: 'Solo experiment.',
    architectureSummary: 'Standalone exploratory web sandbox.',
    architectureModules: [],
    decisions: [],
    challenges: [],
    outcomes: ['Archived open-source repo on GitHub.'],
    tech: ['TypeScript', 'Motion', 'Web UI'],
    highlights: [{ label: 'Tier', value: 'Archive' }],
    visualEvidence: [],
    links: [
      { label: 'Sugar-Circuit Repo', url: 'https://github.com/Rafi-SBM/Sugar-Circuit', kind: 'github' }
    ],
    keywords: ['sugar-circuit', 'experiment', 'motion']
  }
];

export const flagshipProjects = curatedProjects.filter((p) => p.tier === 'flagship');
export const engineeringProjects = curatedProjects.filter((p) => p.tier === 'engineering');
export const archiveProjects = curatedProjects.filter((p) => p.tier === 'archive');

export const CASE_STUDY_PROJECTS = curatedProjects.filter(
  (p) => p.tier === 'flagship' || p.tier === 'engineering' || p.architectureModules.length > 0
);
export const CASE_STUDY_SLUGS = CASE_STUDY_PROJECTS.map((p) => p.slug);

export function getProjectBySlug(slug: string): CuratedProject | undefined {
  return curatedProjects.find((p) => p.slug === slug);
}

export function getAdjacentCaseStudies(slug: string): {
  prev: CuratedProject | null;
  next: CuratedProject | null;
} {
  const idx = CASE_STUDY_PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? CASE_STUDY_PROJECTS[idx - 1] : null,
    next: idx < CASE_STUDY_PROJECTS.length - 1 ? CASE_STUDY_PROJECTS[idx + 1] : null
  };
}
