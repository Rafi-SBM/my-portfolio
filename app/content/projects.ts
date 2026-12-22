import { getAsset } from './assets';

export type ProjectTier = 'flagship' | 'engineering' | 'archive';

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
}

export const curatedProjects: CuratedProject[] = [
  // =========================================================================
  // TIER 1: FLAGSHIP PROJECTS (Dedicated In-Depth Case Studies)
  // =========================================================================
  {
    slug: 'jaithraya',
    number: '01',
    title: 'Jaithraya - Distributed AI & Career Automation Infrastructure',
    shortTitle: 'Jaithraya',
    tier: 'flagship',
    category: 'Distributed AI & Production',
    status: 'Production - Active Role',
    timeframe: 'Oct 2026 - Present',
    tagline:
      'Multi-surface monorepo and two-plane BullMQ pipeline combining ATS discovery, canonical deduplication, grounded Fact-Bank resume synthesis, and FinOps guardrails.',
    summary:
      'Serving as Founding AI Engineer for Jaithraya, owning backend orchestration, Prisma schema evolution, two-plane Redis/BullMQ queues, deterministic matching gates, headless resume compilation, and observability.',
    role: 'Founding AI Engineer',
    problem:
      'Candidates navigating strict visa and role-eligibility constraints lose hours across duplicated job boards and unverified career tools, while unguarded LLM automation fails silently on stale listings, token spikes, or fabricated resume edits.',
    context:
      'Architected inside a production Node.js / TypeScript workspace monorepo isolating public SPA surfaces, internal operator workflows, and role-separated API/worker Docker containers.',
    contributions: [
      'Engineered Plane 1 job discovery spanning 12 ATS platforms and H1B sponsor records into a deduplicated Fresh Job Pool, cutting daily job-source query requirements by 33% via candidate clustering and cross-source deduplication.',
      'Architected concurrent LLM candidate matching and personalized resume generation pipelines (cq.jd-analysis -> cq.tailoring -> cq.quality-gate -> cq.render -> cq.submission), reducing end-to-end processing time by 80% at unchanged inference costs.',
      'Developed the Fact-Bank-grounded resume synthesis pipeline and headless DOCX/PDF renderer (packages/resume-renderer) with Cloudflare R2 artifact storage behind an ArtifactStorage abstraction.',
      'Implemented granular AI & cloud cost attribution (cost-dashboard), magic-link auth with idempotent Resend ledgers, and Pino 23-path PII redaction bridged to Sentry error tracking.'
    ],
    teamContext:
      'Primary backend, worker, schema, and multi-surface infrastructure ownership as Founding AI Engineer, coordinating directly with founders and application operators running assisted workflows.',
    architectureSummary:
      'Workspace monorepo separating 7 frontend/extension apps and shared packages (jaithraya-ui, resume-renderer) over a unified Express API and role-partitioned BullMQ/Redis worker runtime.',
    architectureModules: [
      {
        title: 'Multi-Surface Workspace Apps',
        detail:
          'Separates candidate portal (user-ui), public marketing sites, operator command center (operator-ui), catalog diagnostics (jobs-explorer), FinOps telemetry (cost-dashboard), and an MV3 Chrome assist extension without leaking operator tokens into client bundles.'
      },
      {
        title: 'Plane 1: Source Supply & Canonical Deduplication',
        detail:
          'ATS adapters and DOL sponsor enrichment feed a BullMQ discovery queue through RawJobCapture, JobOccurrence, and JobDedupeGroup stages into the live FreshJobPoolCurrent pool.'
      },
      {
        title: 'Plane 2: 5-Stage Candidate Pipeline (cq.*)',
        detail:
          'Executes deterministic visa/eligibility screening followed by queued JD analysis, Fact-Bank-grounded tailoring, schema quality gates, Cloudflare R2 DOCX/PDF rendering, and assisted submission prep.'
      },
      {
        title: 'Role-Isolated Runtime & Error Boundary',
        detail:
          'Boots from a single container image with PROCESS_ROLE splitting HTTP API serving from background queue workers, guarded by express-async-errors and structured Pino PII redaction.'
      }
    ],
    decisions: [
      {
        decision: 'ADR-0001 / ADR-0004: Discovery-first & source health before scale',
        rationale:
          'Resume tailoring or application automation has zero value if underlying job supply is duplicated, closed, or poorly verified.',
        tradeoff:
          'Requires upfront scorecard and dedupe infrastructure before scaling crawler breadth, yielding clean shortlist precision.'
      },
      {
        decision: 'ADR-0002: Deterministic gates before AI synthesis',
        rationale:
          'Running LLMs on every raw listing inflates token budgets and creates opaque promotion decisions operators cannot audit.',
        tradeoff:
          'More rule maintenance upstream of prompts, in exchange for inspectable eligibility decisions and controlled LLM spend.'
      },
      {
        decision: 'ADR-0008: Errors-only Sentry + Pino redaction over heavy APM tracing',
        rationale:
          'Early production needs zero-missed-exception visibility without adding latency overhead or exposing PII logs.',
        tradeoff:
          'Defers distributed latency spans until concrete SLO targets justify sampling overhead.'
      }
    ],
    challenges: [
      {
        challenge: 'Aggregator floods and duplicate postings across overlapping ATS feeds',
        solution:
          'Introduced canonical JobDedupeGroup fingerprinting, source health gates, and automated daily pull-status audit checks before shortlist publishing.'
      },
      {
        challenge: 'Queue worker visibility and silent async handler failures',
        solution:
          'Wired failed/error worker listeners, express-async-errors patching, and deploy smoke checks across API, worker, and scheduler roles.'
      }
    ],
    outcomes: [
      'Reduced end-to-end matching and personalized resume processing time by 80% at unchanged inference costs through concurrent inference, rate-limit orchestration, and deterministic filtering.',
      'Reduced daily job-source query requirements across 12 ATS platforms by 33% via candidate clustering and cross-source deduplication with granular AI and cloud cost attribution.',
      'Running live in production at jaithraya.com (customer records and internal prompts remain confidential).'
    ],
    tech: [
      'TypeScript',
      'Node.js / Express',
      'PostgreSQL / Prisma',
      'Redis / BullMQ',
      'Cloudflare R2',
      'Stripe & Resend',
      'Sentry / Pino',
      'Chrome MV3'
    ],
    highlights: [
      { label: 'Speedup', value: '80% Faster Pipelines' },
      { label: 'ATS Coverage', value: '12 Platforms · -33% Queries' },
      { label: 'Stage', value: 'Production Live' }
    ],
    visualEvidence: [
      {
        type: 'image',
        src: getAsset('/media/cases/jaithraya-architecture.svg'),
        caption:
          'Sanitized two-plane monorepo architecture: Plane 1 ATS source supply feeding Plane 2 five-stage BullMQ synthesis and multi-surface apps.'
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
    slug: 'project-chimera',
    number: '03',
    title: 'Project Chimera - Multi-Agent Space Biology Synthesis Engine',
    shortTitle: 'Project Chimera',
    tier: 'flagship',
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
      'Sub-50ms hybrid GraphRAG retrieval combining FAISS dense search, BM25 sparse search, a 24,800-node biological knowledge graph, and cross-encoder reranking with PMID grounding.',
      'Published open-source repository under NASA Space Apps Challenge 2025 (prototype demo - not a clinical instrument).'
    ],
    tech: ['Python', 'FastAPI', 'Google Gemini', 'LangChain', 'Knowledge Graph', 'Streamlit / React', 'JWT Auth'],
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
    number: '04',
    title: 'Know Your Parents - Zero-Cloud Local-First Family Memory Archive',
    shortTitle: 'Know Your Parents',
    tier: 'flagship',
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
    keywords: ['know your parents', 'local-first', 'indexeddb', 'dexie', 'transformersjs', 'memory', 'privacy']
  },
  {
    slug: 'live-poll-automation',
    number: '05',
    title: 'Live Poll Automation - IIT Ropar Real-Time Speech-to-Poll Engine',
    shortTitle: 'Live Poll Automation',
    tier: 'flagship',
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
    slug: 'vaidyam',
    number: '06',
    title: 'Vaidyam - Zero-to-Launch Shopify Storefront',
    shortTitle: 'Vaidyam',
    tier: 'engineering',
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
    number: '07',
    title: 'Project Phoenix - Autonomous Self-Healing System & CI/K8s Stack',
    shortTitle: 'Project Phoenix',
    tier: 'engineering',
    category: 'Distributed AI & Production',
    status: 'Experimental Prototype',
    timeframe: 'Dec 2025 - Mar 2026',
    tagline:
      '7-module Python autonomous remediation engine with multi-tier memory, self-correction feedback loops, rollback gates, Ollama testing, and Kubernetes/Docker CI workflows.',
    summary:
      'Investigates unattended failure detection and recovery (EventBus, MessageQueue, StateManager, 4-tier agent memory, anomaly/mismatch detection, and rule/ML/rollback correction strategies) tested against simulated infra faults.',
    role: 'Creator & Architect',
    problem:
      'Background services encounter cascading CPU spikes, cache pressure, replication lag, and non-deterministic failures; reactive manual paging scales poorly, while unvalidated auto-remediation risks cascading state damage.',
    context:
      'Open-source systems engineering project (`project-phoenix`) featuring Docker/K8s staging workflows, OIDC CI pipelines, and fast local Ollama test harnesses.',
    contributions: [
      'Architected core EventBus, MessageQueue, StateManager, and four-tier memory primitives (ShortTerm, LongTerm, Episodic, Semantic).',
      'Built anomaly/timeout/consistency detectors paired with rule-based, ML, hybrid correction strategies and automatic rollback mechanisms.',
      'Configured Docker multi-stage builds, Kubernetes staging manifests, and pytest validation suites.'
    ],
    teamContext: 'Independent systems engineering project.',
    architectureSummary:
      'EventBus & StateManager -> Error Detection (anomaly/timeout/consistency) -> Self-Correction Feedback Loop -> Rollback Gate.',
    architectureModules: [
      {
        title: 'Module 1: Core Agent Framework & 4-Tier Memory',
        detail:
          'Separates transient operational memory from episodic recovery outcomes and semantic lessons.'
      },
      {
        title: 'Module 2: Self-Correction & Rollback Engine',
        detail:
          'Evaluates rule-based vs. adaptive fixes against explicit consistency constraints before committing state.'
      }
    ],
    decisions: [
      {
        decision: 'Explicit rollback mechanisms alongside every correction strategy',
        rationale: 'Autonomous recovery must be bounded and reversible when remediation degrades metrics.',
        tradeoff: 'Higher state bookkeeping cost per action.'
      }
    ],
    challenges: [
      {
        challenge: 'Validating fault-recovery loops deterministically during local development',
        solution:
          'Built reproducible 5-fault simulation harnesses verifying recovery actions across CPU, cache, DB lag, gateway, and load-balancer scenarios.'
      }
    ],
    outcomes: [
      'Verified simulation recovery harness and Docker/K8s deployment workflows on GitHub (`project-phoenix`); ideas carried directly into Connectomes DAG self-healing research.'
    ],
    tech: ['Python', 'Pytest', 'Docker', 'Kubernetes', 'Ollama', 'GitHub Actions'],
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
    number: '08',
    title: 'PySan - Client-Side Python Environment & Dependency Bloat Analyzer',
    shortTitle: 'PySan',
    tier: 'engineering',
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
    number: '09',
    title: 'Shortcut Sensei - Keyboard Mastery & Full-Stack Quiz Platform',
    shortTitle: 'Shortcut Sensei',
    tier: 'engineering',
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
    number: '10',
    title: 'Memo no Sekai (メモの世界) - Local-First Encrypted Notebook',
    shortTitle: 'Memo no Sekai',
    tier: 'engineering',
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
    number: '11',
    title: 'Edge CDN MP3 Streaming (tts-blogs) - Neural Blog Narration',
    shortTitle: 'Edge CDN MP3 Streaming',
    tier: 'engineering',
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
    number: '12',
    title: 'Ayurvedic Agentic RAG - 35+ Classical Treatises Retrieval API',
    shortTitle: 'Ayurvedic Agentic RAG',
    tier: 'engineering',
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
    number: '13',
    title: 'Intelligent Yoga & Pranayama Sequencing Platform',
    shortTitle: 'Yoga & Pranayama Platform',
    tier: 'engineering',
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
    number: '14',
    title: 'AI Prakriti / Dosha Diagnostic Assessment',
    shortTitle: 'Dosha Finder',
    tier: 'engineering',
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
    number: '15b',
    title: 'Yuki - Real-Time Multilingual Voice AI Assistant',
    shortTitle: 'Yuki Voice AI',
    tier: 'engineering',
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
    number: '15',
    title: 'AI & MetaWeb Technologies - Enterprise Advisory & MySENn Web',
    shortTitle: 'AI & MetaWeb Tech',
    tier: 'engineering',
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
    slug: 'neeli-editorial',
    number: '16',
    title: 'Neelibhringadi Editorial & PDP Experiments',
    shortTitle: 'Neeli Editorial',
    tier: 'archive',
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
    number: '17',
    title: 'Mind-Sensei - Focus & Cognitive Drill Experiment',
    shortTitle: 'Mind-Sensei',
    tier: 'archive',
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
    number: '18',
    title: 'Type-Sensei - Speed & Keystroke Precision Drill',
    shortTitle: 'Type-Sensei',
    tier: 'archive',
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
    number: '19',
    title: 'Ama Vidyalaya - Smart India Hackathon Rural EdTech Prototype',
    shortTitle: 'Ama Vidyalaya (SIH)',
    tier: 'archive',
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
    number: '20',
    title: 'Sugar-Circuit & Experimental Interface Sandboxes',
    shortTitle: 'Sugar-Circuit',
    tier: 'archive',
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
  (p) => p.tier === 'flagship' || p.tier === 'engineering'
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
