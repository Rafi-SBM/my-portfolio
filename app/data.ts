const isProd = process.env.NODE_ENV === 'production';
export const BASE_PATH = isProd ? '/my-portfolio' : '';
export const getAsset = (path: string) => `${BASE_PATH}${path.startsWith('/') ? path : '/' + path}`;

export const RESUME_PATH = getAsset('/Resume_Rafi.S.B.M.pdf');
export const PROFILE_PATH = getAsset('/media/profile-rafi.webp');
export const EMAIL_ADDRESS = 's.b.m.rafi01@gmail.com';
export const GITHUB_URL = 'https://github.com/Rafi-SBM';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/rafi-s-b-m/';

export type CaseStudyCategory = 'all' | 'ai-systems' | 'fullstack-infra' | 'commerce-content';

export interface CaseStudyDiagram {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  role: string;
  organization: string;
  period: string;
  category: Exclude<CaseStudyCategory, 'all'>;
  categoryLabel: string;
  environment: 'Production' | 'Production & R&D';
  problem: string;
  context: string;
  contribution: string;
  approach: string;
  decisions: string[];
  challenges: string[];
  outcomes: string[];
  tech: string[];
  liveUrl?: string;
  liveLabel?: string;
  sourceUrl?: string;
  relatedLinks?: { label: string; url: string }[];
  diagrams?: CaseStudyDiagram[];
  diagramType: 'jaithraya' | 'prakul' | 'rag' | 'vaidyam' | 'shopify' | 'tts' | 'poll';
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'jaithraya',
    num: '01',
    title: 'Jaithraya — AI Career & Application Platform',
    subtitle: 'End-to-end job discovery, eligibility screening, LLM résumé tailoring, and distributed worker pipelines.',
    role: 'Founding AI Engineer',
    organization: 'Jaithraya',
    period: 'October 2026 – Present',
    category: 'fullstack-infra',
    categoryLabel: 'Applied AI & Distributed Systems',
    environment: 'Production',
    problem:
      'International candidates navigating the U.S. job market (F-1, OPT, STEM-OPT, and H-1B) waste hundreds of hours filtering out roles that do not match their visa eligibility or tailoring résumés manually for each application.',
    context:
      'Jaithraya pairs automated job discovery and AI-assisted résumé tailoring with human application specialists who submit applications on behalf of candidates and record verifiable confirmation screenshots.',
    contribution:
      'As Founding AI Engineer, I own technical architecture, full-stack product engineering, distributed background job orchestration, PostgreSQL schema evolution, LLM workflows, cost controls, production infrastructure, and engineering delivery.',
    approach:
      'Separated interactive user workflows from asynchronous scraping, eligibility evaluation, and LLM résumé generation using PostgreSQL for durable state and Redis-backed BullMQ queues for isolated, retryable worker execution.',
    decisions: [
      'Used BullMQ over Redis with idempotent job keys, bounded concurrency, and dead-letter inspection so long-running discovery and LLM generation jobs recover cleanly from transient upstream failures.',
      'Modeled eligibility checks as deterministic rule gates before invoking LLM tailoring, preventing unnecessary token spend on roles that fail visa or experience constraints.',
      'Structured prompt templates and model routing by task complexity to keep generation latency predictable and LLM unit economics sustainable.',
      'Built transactional PostgreSQL migrations and operational telemetry so both customer dashboards and internal specialist workflows share a single reliable source of truth.',
    ],
    challenges: [
      'Coordinating bursts of asynchronous background jobs without overwhelming database connection pools or hitting external LLM rate limits.',
      'Ensuring generated résumés stay strictly grounded in each candidate’s verified background without fabricating skills or dates.',
      'Maintaining high reliability across third-party job listings whose schemas and availability change frequently.',
    ],
    outcomes: [
      'Production platform serving international job seekers with live application tracking, confirmation evidence, and human-in-the-loop submission workflows.',
      'Predictable background processing, automated retry safety, and controlled per-application LLM inference costs.',
    ],
    tech: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'BullMQ', 'LLM Workflows', 'Render', 'System Architecture'],
    liveUrl: 'https://www.jaithraya.com/',
    liveLabel: 'Visit Jaithraya',
    diagramType: 'jaithraya',
  },
  {
    id: 'prakul',
    num: '02',
    title: 'PraKul — AI-Assisted BAMS Learning Platform',
    subtitle: 'Curriculum-mapped Ayurveda medical study system combining NCISM notes, Sanskrit shloka breakdowns, and active recall.',
    role: 'Co-Author & AI Product Engineer',
    organization: 'Atharva Ayurtech Healthcare & Panchakarma Center',
    period: '2026',
    category: 'ai-systems',
    categoryLabel: 'Applied AI & EdTech',
    environment: 'Production',
    problem:
      'Bachelor of Ayurvedic Medicine and Surgery (BAMS) students study dense classical Sanskrit texts alongside modern medical curricula, often lacking structured digital tools that connect shloka grammar, clinical concepts, and exam recall.',
    context:
      'Created under Atharva Ayurtech Healthcare & Panchakarma Center alongside Founder & Chief Academic Author Prof. (Dr.) Prasanna Kulkarni (BAMS, MD Ay, MS Data Science), Dr. Jyoti Kulkarni, and Pranjali K, with Rafi S.B.M credited as co-author.',
    contribution:
      'Contributed individually to frontend web architecture, curriculum-mapped navigation, interactive study workflows, responsive reading typography, and structured Schema.org academic metadata.',
    approach:
      'Organized medical subjects along the NCISM syllabus hierarchy and paired structured chapter notes with word-by-word Sanskrit shloka deconstructions, visual infographics, and interactive recall modes.',
    decisions: [
      'Structured content around authoritative physician-authored material rather than open-ended ungrounded generation so clinical accuracy remains intact.',
      'Designed fast client-side navigation and theme-aware reading typography tailored to long study sessions across mobile and desktop.',
      'Added structured Schema.org academic metadata and clean canonical routing for discoverability.',
    ],
    challenges: [
      'Presenting bilingual Sanskrit transliteration, Devanagari/IAST phrasing, and structured clinical breakdowns cleanly on narrow mobile viewports.',
      'Balancing AI-assisted Socratic study interactions with strict fidelity to classical Ayurvedic texts.',
    ],
    outcomes: [
      'Live public platform supporting BAMS learners across multiple professional years with structured notes, infographics, and interactive study suites.',
    ],
    tech: ['Next.js', 'TypeScript', 'React', 'Applied AI', 'Structured Schema', 'Responsive Reading UI'],
    liveUrl: 'https://prakul.co.in/',
    liveLabel: 'Visit PraKul',
    diagramType: 'prakul',
  },
  {
    id: 'ayurveda-rag',
    num: '03',
    title: 'Ayurvedic Agentic RAG Knowledge Engine',
    subtitle: 'Dual-index hybrid retrieval (Dense Vector + BM25) with Reciprocal Rank Fusion over 35+ traditional Ayurvedic texts.',
    role: 'Agentic AI Intern',
    organization: 'Kerala Ayurveda Ltd.',
    period: 'January 2026 – October 2026',
    category: 'ai-systems',
    categoryLabel: 'Agentic AI & Retrieval',
    environment: 'Production & R&D',
    problem:
      'Purely semantic vector search often misses exact Sanskrit botanical and formulation names (e.g. specific kashayams or classical verse references), while pure keyword search misses clinical paraphrases.',
    context:
      'Developed during my tenure at Kerala Ayurveda Ltd. to ground clinical research and internal knowledge retrieval across 35+ classical Ayurvedic treatises and modern medical reference texts.',
    contribution:
      'Owned the document ingestion pipeline, OCR cleanup, semantic chunking, dual-index retrieval engine, Reciprocal Rank Fusion (RRF) ranking, OpenAI-compatible SSE streaming endpoint, and evaluation tracing.',
    approach:
      'Combined dense vector retrieval with sparse BM25 lexical indexing, fused results via RRF, stripped OCR/publisher noise before synthesis, and exposed tool-calling traces over an OpenAI-compatible FastAPI interface.',
    decisions: [
      'Paired dense embeddings with BM25 sparse search using Reciprocal Rank Fusion (1 / (60 + rank)) to preserve exact Sanskrit terminology alongside semantic meaning.',
      'Implemented pre-synthesis noise stripping to remove OCR artifacts and volume metadata before LLM context assembly.',
      'Instrumented query latency, token cost, and source citation traces with Opik so retrieval quality could be inspected empirically.',
    ],
    challenges: [
      'Handling scanned multi-column Sanskrit/English treatises with noisy OCR headers, footnotes, and inconsistent diacritics.',
      'Preventing unsupported medical extrapolations by enforcing source-grounded citations and clinical tool-calling boundaries.',
    ],
    outcomes: [
      'Delivered an OpenAI-compatible RAG API with inspectable retrieval traces across 35+ Ayurvedic texts for clinical R&D workflows.',
    ],
    tech: ['Python', 'FastAPI', 'Upstash Vector', 'BM25', 'Reciprocal Rank Fusion', 'OCR Pipelines', 'Opik Tracing'],
    diagramType: 'rag',
  },
  {
    id: 'tts-blogs',
    num: '04',
    title: 'Neural Audio Narration Platform (tts-blogs)',
    subtitle: 'Zero-recurring-cost serverless article-to-audio engine with three-tier caching and 60fps word-level synchronization.',
    role: 'Agentic AI Intern',
    organization: 'Kerala Ayurveda Ltd.',
    period: '2026',
    category: 'fullstack-infra',
    categoryLabel: 'Edge Caching & Audio Systems',
    environment: 'Production',
    problem:
      'Commercial neural TTS APIs incur recurring per-character billing at scale, while naive client playback lacks synchronized word highlighting and instant repeat-visit caching.',
    context:
      'Engineered for the Kerala Ayurveda editorial blog hub so readers can listen to long-form wellness articles seamlessly on mobile and desktop without ongoing speech API subscription costs.',
    contribution:
      'Designed and implemented the entire architecture: Shopify Liquid data attributes, browser cache key versioning, Vercel Edge CDN caching, serverless synthesis chunking, word-boundary alignment, and custom Web Audio UI.',
    approach:
      'Built a three-tier cache hierarchy (Browser `localStorage` → Vercel Edge CDN with 1-year `s-maxage` → Serverless `/tmp` + Map) keyed by article ID, `updated_at` timestamp, and SHA-256 content hash.',
    decisions: [
      'Used deterministic content hashing + `updated_at` version parameters (`?id=&hash=&v=&voice=`) so article edits automatically bust stale edge caches without manual invalidation.',
      'Split long articles into semantic chunks up to 2,500 characters, merged MP3 streams, and aligned speech boundary offsets for `requestAnimationFrame` 60fps highlight synchronization.',
      'Used binary search over boundary timestamps (`O(log n)`) with a 75ms look-ahead and seek lock to keep word tracking responsive during user scrubbing.',
    ],
    challenges: [
      'Synchronizing word-level timestamps cleanly across concatenated multi-chunk MP3 synthesis responses.',
      'Avoiding Safari and mobile browser autoplay/memory limits while caching base64 audio payloads cleanly.',
    ],
    outcomes: [
      'Eliminated recurring third-party TTS API fees while delivering instant repeat playback from browser cache and edge-cached responses across global PoPs.',
    ],
    tech: ['TypeScript', 'Node.js', 'Shopify Liquid', 'Vercel Edge CDN', 'Web Audio API', 'SHA-256 Cache Keys'],
    diagrams: [
      {
        src: getAsset('/media/tts-blogs/diagram-01.webp'),
        alt: 'Read-Aloud TTS Caching Flow sequence diagram showing Reader, Browser, EdgeCDN, and TTSProxy',
        caption: '01 — Three-hop read-aloud caching flow from browser hit to Edge CDN and serverless synthesis.',
      },
      {
        src: getAsset('/media/tts-blogs/diagram-02.webp'),
        alt: 'Full system sequence diagram from Shopify Liquid template through 60fps word highlight playback',
        caption: '02 — End-to-end 18-step sequence from Liquid metadata injection to 60fps word sync.',
      },
      {
        src: getAsset('/media/tts-blogs/diagram-03.webp'),
        alt: 'Cache invalidation flow triggered by Shopify article updated_at timestamp changes',
        caption: '03 — Non-destructive cache invalidation via Shopify updated_at and content hash versioning.',
      },
      {
        src: getAsset('/media/tts-blogs/diagram-04.webp'),
        alt: 'Three-tier cache architecture diagram spanning client localStorage, Vercel Edge CDN, and TTS runtime',
        caption: '04 — Three-tier cache architecture and word-boundary alignment pipeline.',
      },
      {
        src: getAsset('/media/tts-blogs/diagram-05.webp'),
        alt: 'Technical specification table detailing cache keys, TTLs, invalidation triggers, and 60fps binary search sync',
        caption: '05 — Production specification: cache keys, TTL policies, and O(log n) word-sync runtime.',
      },
    ],
    diagramType: 'tts',
  },
  {
    id: 'vaidyam',
    num: '05',
    title: 'Vaidyam — Zero-to-Launch Shopify Storefront',
    subtitle: 'Full storefront architecture, custom Liquid sections, and launch execution built from scratch.',
    role: 'Agentic AI Intern',
    organization: 'Kerala Ayurveda Ltd.',
    period: '2026',
    category: 'commerce-content',
    categoryLabel: 'E-Commerce Engineering',
    environment: 'Production',
    problem:
      'Launching a dedicated commerce storefront required clean custom merchandising templates, fast mobile performance, and maintainable theme architecture without bloated third-party app overhead.',
    context:
      'Owned storefront engineering for Vaidyam from an empty repository through production launch readiness during my work with Kerala Ayurveda Ltd.',
    contribution:
      'Built custom Shopify Liquid templates, modular section schemas, responsive CSS layout primitives, storefront navigation, and mobile checkout usability.',
    approach:
      'Implemented reusable Liquid section blocks with semantic markup, deferred non-critical JavaScript, and responsive media sizing to keep storefront pages fast on Indian mobile networks.',
    decisions: [
      'Relied on native Liquid sections and lightweight vanilla JS rather than heavy third-party Shopify page-builder apps.',
      'Structured theme presets and section schemas so content and merchandising teams can update copy and product groupings safely.',
    ],
    challenges: [
      'Coordinating product data taxonomy, variant states, and cross-browser mobile responsiveness on tight launch timelines.',
    ],
    outcomes: [
      'Delivered a complete, maintainable Shopify storefront from initial setup through launch.',
    ],
    tech: ['Shopify Liquid', 'JavaScript', 'HTML5 / CSS3', 'Responsive Design', 'Storefront UX'],
    diagramType: 'vaidyam',
  },
  {
    id: 'shopify-pdp-ecosystem',
    num: '06',
    title: 'Shopify PDP Engineering, Content Hub & Clinical Tools',
    subtitle: 'Modular Liquid PDP architecture, 3-app blog ecosystem, referral infrastructure, Yoga sequencer, and Dosha finder.',
    role: 'Agentic AI Intern',
    organization: 'Kerala Ayurveda Ltd.',
    period: 'January 2026 – October 2026',
    category: 'commerce-content',
    categoryLabel: 'Commerce & Clinical Wellness UX',
    environment: 'Production',
    problem:
      'Legacy product pages and fragmented editorial content slowed page rendering, obscured clinical evidence, and lacked guided diagnostic entry points for wellness shoppers.',
    context:
      'Across a multi-project product push at Kerala Ayurveda Ltd., I redesigned flagship Product Detail Pages (PDPs), built a 3-part content hub, implemented referral infrastructure, and shipped interactive Yoga and Dosha assessment web apps.',
    contribution:
      'Engineered modular PDP templates (including Neelibhringadi Keram), authored the 1-month Content Hub PRD and built the Hub/Reader/Search apps, built referral flows, and shipped both the Therapeutic Yoga Sequencer and 40-question Adaptive Dosha Finder.',
    approach:
      'Replaced monolithic templates with modular components, stripped unnecessary third-party scripts, compressed the 300-question CCRAS Dosha survey into a 40-question adaptive model, and enforced medical contraindication guardrails in the Yoga sequencer.',
    decisions: [
      'Implemented clinical exclusion rules in the Yoga platform (e.g. swapping inversions for hypertension, disc issues, or pregnancy) before sequence output.',
      'Built an interactive SVG Tri-Dosha constitution radar and circadian Dinacharya guidance directly in the client.',
      'Separated the luxury Neelibhringadi editorial prototype cleanly when product teams chose a conversion-focused PDP over editorial storytelling.',
    ],
    challenges: [
      'Aligning medical reviewers, designers, and merchandising stakeholders across clinical safety and conversion requirements.',
      'Maintaining fast mobile interactions across rich imagery and multi-step diagnostic questionnaires.',
    ],
    outcomes: [
      'Shipped production PDPs, content hub, referral infrastructure, and live interactive wellness companions.',
    ],
    tech: ['Shopify Liquid', 'Next.js', 'React', 'Vanilla JS', 'SVG Visualization', 'Medical Guardrails'],
    liveUrl: 'https://keralaayurveda.com/products/neelibringadi-keram',
    liveLabel: 'View Live Flagship PDP',
    relatedLinks: [
      { label: 'Yoga Platform', url: 'https://yoga-app-indol.vercel.app/' },
      { label: 'Dosha Finder', url: 'https://dosha-finder-kal.vercel.app/' },
      { label: 'Editorial Experiment', url: 'https://neeli-editorial.vercel.app/' },
    ],
    diagramType: 'shopify',
  },
  {
    id: 'iit-ropar-poll',
    num: '07',
    title: 'Real-Time Speech-to-Poll Automation Platform',
    subtitle: 'Live Whisper transcription, LLM poll synthesis, and bidirectional WebSocket audience broadcasting.',
    role: 'Summer Intern',
    organization: 'DLED — IIT Ropar',
    period: 'May 2025 – July 2025',
    category: 'ai-systems',
    categoryLabel: 'Real-Time Speech AI',
    environment: 'Production & R&D',
    problem:
      'Lecturers and meeting hosts lose audience engagement because pausing a live talk to type interactive poll questions breaks conversational momentum.',
    context:
      'Built during my summer research internship with the DLED lab at IIT Ropar to turn continuous spoken lectures or discussions into instant, context-aware polls.',
    contribution:
      'Architected MERN-stack frontend interfaces, low-latency state management, Whisper streaming audio transcription integration, LangChain/Ollama LLM poll generation workflows, and Turborepo monorepo structure.',
    approach:
      'Streamed segmented live audio to Whisper for transcription, evaluated topic transitions via structured LLM prompts, and broadcast generated polls over WebSockets to connected participant clients.',
    decisions: [
      'Used bidirectional WebSockets for instant host approval and live vote aggregation without polling overhead.',
      'Structured shared types and workspace apps inside a Turborepo monorepo for clean separation between host studio, participant view, and inference worker.',
      'Evaluated local LLM workflows via Ollama alongside cloud models for latency and privacy flexibility.',
    ],
    challenges: [
      'Preventing duplicate or off-topic polls when speakers pause mid-sentence or revisit earlier slides.',
      'Keeping state synchronized across concurrent participant clients during rapid voting bursts.',
    ],
    outcomes: [
      'Delivered an end-to-end working speech-to-poll system with real-time participant response visualization and MongoDB persistence.',
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Whisper', 'LangChain', 'Ollama', 'WebSockets', 'Turborepo'],
    sourceUrl: 'https://github.com/Rafi-SBM',
    diagramType: 'poll',
  },
];

export interface ExperienceEntry {
  title: string;
  organization: string;
  location: string;
  period: string;
  badge: string;
  summary: string;
  highlights: string[];
  skills: string[];
  link?: { label: string; url: string };
  hasDossierButton?: boolean;
}

export interface FreelanceEntry {
  clientName: string;
  role: string;
  period: string;
  badge: string;
  summary: string;
  workStreams: {
    title: string;
    description: string;
    metric?: string;
    link?: string;
    linkLabel?: string;
    skills: string[];
  }[];
  skills: string[];
}

export interface MentorEntry {
  mentorName: string;
  mentorRole: string;
  program: string;
  institution: string;
  period: string;
  badge: string;
  summary: string;
  learnings: string[];
  philosophy: string;
  tags: string[];
}

export type ExperienceTrackId = 'work' | 'freelance' | 'leadership' | 'mentors';

export const experienceTracks: { id: ExperienceTrackId; label: string; count: number; focus: string }[] = [
  { id: 'work', label: 'Work Experience', count: 3, focus: 'Founding engineering, applied AI, and research internships' },
  { id: 'freelance', label: 'Freelance & Data', count: 2, focus: 'Client web platforms and large-scale structured datasets' },
  { id: 'leadership', label: 'Leadership', count: 4, focus: 'Academic representation, technical fests, and language communities' },
  { id: 'mentors', label: 'Mentorship', count: 1, focus: 'First-principles algorithms and theoretical computer science' },
];

export const workExperiences: ExperienceEntry[] = [
  {
    title: 'Founding AI Engineer',
    organization: 'Jaithraya',
    location: 'India (Remote)',
    period: 'October 2026 – Present',
    badge: 'Full-Time · Founding Engineering',
    summary:
      'Leading full-stack AI engineering and production infrastructure for a career technology platform helping international job seekers in the U.S. discover eligible roles, tailor résumés, and track human-assisted applications.',
    highlights: [
      'Own product architecture and end-to-end delivery across AI-powered job discovery, visa/role eligibility screening, matching, and LLM-powered résumé generation.',
      'Design distributed background processing pipelines using PostgreSQL, Redis, and BullMQ with idempotency, retry policies, and failure isolation.',
      'Manage production infrastructure, database migrations, deployment pipelines, operational monitoring, and system reliability.',
      'Implement LLM cost controls, prompt grounding guardrails, technical planning, and code review standards across customer and internal tools.',
    ],
    skills: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'BullMQ', 'LLM Systems', 'Infrastructure', 'Technical Leadership'],
    link: { label: 'jaithraya.com', url: 'https://www.jaithraya.com/' },
  },
  {
    title: 'Agentic AI Intern',
    organization: 'Kerala Ayurveda Ltd.',
    location: 'Bengaluru, India',
    period: 'January 2026 – October 2026',
    badge: 'Applied AI & Product Engineering',
    summary:
      'Built AI-enabled clinical wellness tools and commerce experiences from concept to launch, combining hybrid RAG research with end-to-end Shopify and Next.js engineering.',
    highlights: [
      'Engineered and launched the Vaidyam Shopify storefront from zero to production launch, and redesigned modular Shopify Product Detail Pages (PDPs).',
      'Built a hybrid Agentic RAG pipeline over 35+ traditional Ayurvedic texts using OCR extraction, semantic chunking, dense+BM25 retrieval, and clinical tool calling.',
      'Shipped a personalized therapeutic Yoga platform with medical contraindication guardrails and an adaptive 40-question digital Dosha assessment.',
      'Built a zero-recurring-cost neural text-to-speech blog narration experience, referral infrastructure, and product positioning research.',
    ],
    skills: ['Next.js', 'Agentic RAG', 'FastAPI', 'Shopify Liquid', 'Edge Caching', 'OCR Chunking', 'Product R&D'],
    hasDossierButton: true,
  },
  {
    title: 'Summer Intern',
    organization: 'DLED — IIT Ropar',
    location: 'Punjab, India (Remote)',
    period: 'May 2025 – July 2025',
    badge: 'Research Internship',
    summary:
      'Researched and built a real-time speech-to-poll automation platform translating live spoken discussions into interactive classroom and meeting polls.',
    highlights: [
      'Built a full-stack MERN + Turborepo application integrating OpenAI Whisper live audio transcription with LLM-based poll question synthesis.',
      'Implemented bidirectional WebSocket communication for real-time host moderation, audience poll broadcasting, and live vote aggregation.',
      'Experimented with LangChain agents, Ollama local models, RAG retrieval patterns, and MongoDB state persistence.',
    ],
    skills: ['MERN Stack', 'Whisper AI', 'LangChain', 'Ollama', 'WebSockets', 'Turborepo', 'MongoDB'],
  },
];

export const freelanceExperiences: FreelanceEntry[] = [
  {
    clientName: 'AI & MetaWeb Technologies',
    role: 'Lead Full-Stack Web Architect',
    period: '2024 – Present',
    badge: 'Client Product Delivery',
    summary:
      'Designed and delivered client-facing web platforms focused on clean architecture, responsive layouts, and reliable deployment.',
    workStreams: [
      {
        title: 'AI & MetaWeb Technologies Production Portal',
        description:
          'Built and deployed a responsive company website showcasing AI capabilities and technical services with clean typography and Vercel deployment.',
        link: 'https://ai-and-metaweb-tech-nine.vercel.app/',
        linkLabel: 'Visit Live Site',
        skills: ['Next.js', 'React', 'Responsive CSS', 'Vercel'],
      },
      {
        title: 'MySENn Web Application',
        description:
          'Architected full-stack web workflows for MySENn, focusing on clear user flows, responsive layout behavior, and maintainable frontend components.',
        skills: ['React', 'Full-Stack UI', 'Performance'],
      },
    ],
    skills: ['Next.js', 'React', 'TypeScript', 'UI Architecture', 'Vercel'],
  },
  {
    clientName: 'EdTech & Enterprise Data Engineering',
    role: 'Data Engineer & Quantitative Analyst',
    period: '2024 – Present',
    badge: 'Structured Datasets & ETL',
    summary:
      'Built schema-normalized acquisition pipelines, entity enrichment workflows, and demographic performance analysis for institutional clients.',
    workStreams: [
      {
        title: 'Indian Higher-Education Dataset (53,000+ Institutions)',
        description:
          'Constructed a structured dataset covering 53,000+ colleges across India with normalized attributes for fees, cutoffs, accreditations, and programs.',
        metric: '53,000+ normalized institutions',
        skills: ['Python', 'ETL Pipelines', 'Schema Normalization'],
      },
      {
        title: 'Corporate Directory Verification Pipeline',
        description:
          'Built compliant data extraction and verification pipelines to structure publicly available corporate contact directories.',
        skills: ['Python', 'Compliant ETL', 'Data Verification'],
      },
      {
        title: 'Rural vs. Urban Workforce Demographic Analytics',
        description:
          'Analyzed employee performance metrics across rural and urban banking branches segmented by age, tenure, gender, and regional cohorts.',
        skills: ['Pandas', 'Quantitative Analysis', 'Cohort Modeling'],
      },
    ],
    skills: ['Python', 'Pandas', 'ETL Pipelines', 'Data Normalization', 'Statistical Analysis'],
  },
];

export const leadershipExperiences: ExperienceEntry[] = [
  {
    title: 'Class Representative — Best CR Award',
    organization: 'VVIT Computer Science & Engineering',
    location: 'Guntur, India',
    period: 'November 2023 – April 2026',
    badge: 'Conferred Dec 31, 2024 by College Principal',
    summary:
      'Served as primary academic liaison between CSE students and departmental faculty, earning the Best Class Representative Award.',
    highlights: [
      'Awarded Best Class Representative formally by the College Principal on December 31, 2024.',
      'Coordinated curriculum feedback, academic schedules, and student welfare initiatives across batches.',
      'Represented student cohorts in departmental academic councils and technical review meetings.',
    ],
    skills: ['Academic Liaison', 'Student Representation', 'Coordination'],
  },
  {
    title: 'ACM Officer & Technical Lead (Spardha 2K24)',
    organization: 'VVIT ACM Student Chapter',
    location: 'Guntur, India',
    period: 'April 2024 – April 2025',
    badge: '6,500+ Participants · 20 Officers · 150 Volunteers',
    summary:
      'Directed technical contest design and operational execution for VVIT’s flagship university technology fest.',
    highlights: [
      'Authored competitive programming problem sets and automated grading rubrics for Spardha 2K24.',
      'Coordinated technical contest operations for 6,500+ participants alongside 20 officers and 150 student volunteers.',
      'Organized campus hackathons, coding sprints, and technical peer workshops.',
    ],
    skills: ['Problem Design', 'Contest Operations', 'Team Coordination'],
  },
  {
    title: 'Innovation & Outreach Volunteer',
    organization: "Institution's Innovation Council (IIC — MHRD / VVIT)",
    location: 'Guntur, India',
    period: 'November 2023 – April 2026',
    badge: 'MHRD Innovation Cell',
    summary:
      'Supported campus hackathons, startup incubation visits, and design-thinking sprints.',
    highlights: [
      'Co-organized hackathons, webinars, and technical guest talks to build student prototyping culture.',
      'Participated in inter-institute incubation visits, interviewing early-stage founders and sharing lessons with student teams.',
    ],
    skills: ['Hackathon Operations', 'Incubation Outreach', 'Mentoring'],
  },
  {
    title: 'Foreign Language Club Coordinator',
    organization: 'VVIT Foreign Language Club / UIF',
    location: 'Guntur, India',
    period: 'October 2023 – April 2026',
    badge: 'Multilingual Peer Community',
    summary:
      'Led peer-learning sessions and cultural exchange programs centered on Japanese, Korean, and French.',
    highlights: [
      'Facilitated weekly Japanese practice sessions, cultural activities, and study groups alongside volunteer tutors.',
      'Connected language study with Japanese engineering culture and Kaizen principles.',
    ],
    skills: ['Japanese Peer Mentoring', 'Cultural Exchange', 'Community Leadership'],
  },
];

export const mentorExperiences: MentorEntry[] = [
  {
    mentorName: 'Prof. C. Pandu Rangan',
    mentorRole: 'Theoretical Computer Scientist & Former Head of CSE, IIT Madras',
    program: 'Advanced Data Structures & Algorithms Masterclass',
    institution: 'IIT Madras (Online Master Series)',
    period: 'May 2025 – July 2025 · 135+ Hours (45 Consecutive Days)',
    badge: 'First-Principles CS Training',
    summary:
      'Completed 45 consecutive days of daily 3-hour intensive study in algorithm design, mathematical proofs, and computational complexity.',
    learnings: [
      'Trained rigorously in graph algorithms, network flows, bipartite matching, dynamic programming, and NP-completeness proofs.',
      'Learned to reason from provable invariants and space-time trade-offs rather than pattern-matching memorized solutions.',
      'Reinforced academic rigor alongside earning recognition as an NPTEL Discipline Star invited to IIT Madras.',
    ],
    philosophy:
      'Mastery comes from deconstructing complex, intractable problems into provable invariants and first-principles structure.',
    tags: ['Graph Theory', 'Network Flows', 'Dynamic Programming', 'Complexity Proofs', 'Invariant Thinking'],
  },
];

export interface ResearchPrototype {
  id: 'chimera' | 'know-your-parents' | 'phoenix' | 'koe-yuki';
  num: string;
  label: string;
  title: string;
  tagline: string;
  status: string;
  summary: string;
  architecturePoints: string[];
  tech: string[];
  repoUrl: string;
  liveUrl?: string;
  simulationTitle: string;
  simulationDisclaimer: string;
}

export const researchPrototypes: ResearchPrototype[] = [
  {
    id: 'chimera',
    num: '01',
    label: 'NASA Space Apps 2025 · Multi-Agent Research',
    title: 'Project Chimera',
    tagline: '5-agent LangGraph orchestration prototype for space-biology literature synthesis.',
    status: 'Research Prototype · Simulated Demo Below',
    summary:
      'Built for the NASA Space Apps Challenge 2025 to explore how structured multi-agent state graphs can cross-reference spaceflight radiation and mitochondrial oxidative stress studies from PubMed.',
    architecturePoints: [
      'Models five distinct agent roles (Librarian, Cartographer, Socratic Critic, Analyst, Communicator) inside a deterministic LangGraph StateGraph.',
      'Includes an explicit verification loop where the Socratic Critic checks retrieved claims against source citations before synthesis.',
      'Built with Python, LangGraph, FastAPI, ChromaDB, and PubMed / OSDR connectors.',
    ],
    tech: ['Python', 'LangGraph', 'FastAPI', 'ChromaDB', 'PubMed API', 'Ollama'],
    repoUrl: 'https://github.com/Rafi-SBM/Project-Chimera',
    simulationTitle: 'Illustrative 5-Agent StateGraph Walkthrough',
    simulationDisclaimer: 'Simulated demonstration — plays back an example 5-stage reasoning trace; no live LLM backend is called from this static page.',
  },
  {
    id: 'know-your-parents',
    num: '02',
    label: 'Human Memory · Local-First GraphRAG',
    title: 'Know Your Parents',
    tagline: 'Privacy-first family archive and GraphRAG prototype running entirely in the browser / on-device.',
    status: 'Research Prototype · Live Static App',
    summary:
      'An open-source, zero-backend family story archive designed to preserve oral recordings, photographs, timelines, and kinship relationships without sending private family records to third-party servers.',
    architecturePoints: [
      'No account, no backend database, no analytics, and full JSON archive export/import portability.',
      'Combines lexical search, vector similarity, and graph relationship traversal with strict source citation and out-of-bounds query refusal.',
      'Optional offline speech transcription downloads public model weights locally so audio never leaves the device.',
    ],
    tech: ['TypeScript', 'React', 'Local GraphRAG', 'IndexedDB', 'Offline Whisper', 'MIT License'],
    repoUrl: 'https://github.com/Rafi-SBM/Know-your-Parents',
    liveUrl: 'https://know-your-parents.vercel.app',
    simulationTitle: 'Sample Family Memory Graph & Guardrail Explorer',
    simulationDisclaimer: 'Simulated demonstration — uses fictional sample records to illustrate citation provenance and privacy refusal boundaries.',
  },
  {
    id: 'phoenix',
    num: '03',
    label: 'Runtime Resilience · AST Exploration',
    title: 'Project Phoenix',
    tagline: 'Experimental self-healing runtime investigating AST fault diagnosis and sandboxed patch verification.',
    status: 'Experimental Prototype · Simulated Demo Below',
    summary:
      'Explores how automated agents can inspect uncaught runtime tracebacks, localize failing AST nodes, generate candidate fixes, and validate them inside isolated sandboxes before applying patches.',
    architecturePoints: [
      'Captures structured stack context and maps error sites onto parsed AST nodes.',
      'Separates candidate patch synthesis from isolated sandbox test verification and rollback checkpoints.',
      'Studies observability and failure-mode boundaries for autonomous remediation loops.',
    ],
    tech: ['Python', 'TypeScript', 'AST Analysis', 'Sandboxed Verification', 'Observability'],
    repoUrl: 'https://github.com/Rafi-SBM/project-phoenix',
    simulationTitle: 'Illustrative Exception-to-Sandbox Recovery Trace',
    simulationDisclaimer: 'Simulated demonstration — steps through an illustrative exception diagnosis and sandbox test sequence.',
  },
  {
    id: 'koe-yuki',
    num: '04',
    label: 'Multilingual Voice AI · Real-Time Transport',
    title: 'koe-Yuki (声・雪)',
    tagline: 'Multilingual voice agent combining LiveKit transport, Groq Whisper/LLM inference, and Kokoro speech synthesis.',
    status: 'Personal Demo · Verified 3-Caller Capacity',
    summary:
      'Full-stack voice conversation system supporting English, Japanese, Mandarin Chinese, Hindi, Spanish, French, and Italian speech with packaged Kokoro voice previews and documented capacity testing.',
    architecturePoints: [
      'Pairs a Next.js voice interface with LiveKit real-time WebRTC audio transport and a Python voice worker.',
      'Integrates Groq Whisper STT + LLM inference with Kokoro TTS and Upstash rate/capacity controls.',
      'Includes documented hosting limits, deployment verification, and multi-caller capacity gates.',
    ],
    tech: ['Next.js', 'Python', 'LiveKit', 'Groq Whisper', 'Kokoro TTS', 'Upstash Redis'],
    repoUrl: 'https://github.com/Rafi-SBM/koe-Yuki',
    liveUrl: 'https://yuki-voice-agent.vercel.app',
    simulationTitle: '8-Language Voice Transport Pipeline',
    simulationDisclaimer: 'Interactive pipeline overview — inspects the real audio transport, inference, and voice preview stages documented in Rafi-SBM/koe-Yuki.',
  },
];

export interface OpenSourceTool {
  name: string;
  tagline: string;
  focus: string;
  tech: string[];
  liveUrl?: string;
  repoUrl: string;
}

export const openSourceTools: OpenSourceTool[] = [
  {
    name: 'Mind-Sensei',
    tagline: 'Local-first cognitive training PWA for focus, working memory, reaction control, and numeric pattern logic with adaptive difficulty and offline caching.',
    focus: 'Offline PWA · Adaptive Cognitive Training',
    tech: ['Next.js', 'TypeScript', 'Service Worker', 'Local Storage'],
    liveUrl: 'https://mind-sensei.vercel.app',
    repoUrl: 'https://github.com/Rafi-SBM/Mind-Sensei',
  },
  {
    name: 'PySan',
    tagline: '100% client-side Python dependency analyzer that reads Requires-Dist graphs so you can strip environment bloat without breaking load-bearing packages.',
    focus: 'In-Browser Dependency Graph · Zero Upload',
    tech: ['React', 'TypeScript', 'Vite', 'Python Metadata'],
    liveUrl: 'https://rafi-sbm.github.io/PySan/',
    repoUrl: 'https://github.com/Rafi-SBM/PySan',
  },
  {
    name: 'Memo no Sekai (メモの世界)',
    tagline: 'Quiet, local-first encrypted Markdown notebook stored in IndexedDB with structured search, zero telemetry, and device-only default persistence.',
    focus: 'Local-First Privacy · Encrypted Notebook',
    tech: ['TypeScript', 'IndexedDB', 'Web Crypto', 'Markdown'],
    repoUrl: 'https://github.com/Rafi-SBM/Memo_no_Sekai',
  },
  {
    name: 'Shortcut Sensei',
    tagline: 'Interactive keyboard shortcut trainer featuring 30+ application guides, quizzes, bookmarks, and dark-mode responsive workflows.',
    focus: 'Productivity · Interactive Learning',
    tech: ['JavaScript', 'HTML/CSS', 'Firebase'],
    liveUrl: 'https://shortcut-sensei-1305f.web.app/pages/user/login_page_firebase.html',
    repoUrl: 'https://github.com/Rafi-SBM/Shortcut-Sensei-build',
  },
];

export interface ImmortalityLayer {
  id: string;
  num: string;
  title: string;
  question: string;
  description: string;
  engineeringFocus: string[];
  groundedWork: string;
}

export const immortalityLayers: ImmortalityLayer[] = [
  {
    id: 'archives',
    num: '01',
    title: 'Multimodal Personal Archives',
    question: 'How do we capture a life before stories fade?',
    description:
      'Oral histories, voice recordings, handwritten notes, photographs, and life timelines are fragile and scattered. Preservation begins with lossless, consent-driven capture in open, human-readable formats.',
    engineeringFocus: [
      'Local-first storage with portable JSON/media exports and zero vendor lock-in',
      'Timestamped audio transcription paired with original primary recordings',
      'Explicit provenance metadata linking every statement to when and where it was recorded',
    ],
    groundedWork: 'Know Your Parents & Memo no Sekai',
  },
  {
    id: 'graphs',
    num: '02',
    title: 'Personal Knowledge Graphs',
    question: 'How do isolated artifacts become navigable memory?',
    description:
      'Raw files are passive; relationships carry meaning. Structuring people, places, milestones, recurring themes, and values into a graph makes personal history queryable across generations.',
    engineeringFocus: [
      'Hybrid lexical, vector, and graph-distance retrieval over episodic records',
      'Strict distinction between directly evidenced quotes and inferred connections',
      'Refusal boundaries that protect sensitive, unshared, or non-consented private facts',
    ],
    groundedWork: 'GraphRAG Experiments & Ayurvedic Dual-Index RAG',
  },
  {
    id: 'cognition',
    num: '03',
    title: 'Cognitive Modeling & Persona Representation',
    question: 'How can AI reflect someone’s voice without inventing falsehoods?',
    description:
      'Representing how a person reasoned, taught, or spoke requires modeling their heuristics and communication style while making clear to the listener what comes from archival evidence versus synthesis.',
    engineeringFocus: [
      'Grounded Socratic reasoning loops that cite source memories inline',
      'Multilingual voice preservation and natural prosody without deceptive impersonation',
      'Transparent uncertainty reporting when an archive contains no answer',
    ],
    groundedWork: 'Project Chimera Verification & koe-Yuki Voice Pipeline',
  },
  {
    id: 'stewardship',
    num: '04',
    title: 'Long-Term Preservation & Ethics',
    question: 'Who holds the keys over 20, 50, or 100 years?',
    description:
      'Hardware fails, file formats rot, and startups disappear. True archival longevity is as much about governance, open standards, encryption, and family stewardship as it is about storage.',
    engineeringFocus: [
      'Open, self-describing archive schemas that remain readable without proprietary runtimes',
      'Granular privacy tiers, posthumous consent rules, and revocable access controls',
      'Durable self-verifying integrity checks and multi-location backup workflows',
    ],
    groundedWork: 'Project Phoenix Resilience & Local-First Cryptography',
  },
];

export const philosophyDistinctions = [
  {
    term: 'Memory',
    definition: 'Externalized records of lived experience — recordings, writings, photographs, relationships, and timelines.',
    status: 'Engineerable today with rigorous archives and GraphRAG retrieval.',
  },
  {
    term: 'Identity',
    definition: 'Continuity of values, reasoning habits, language, and personal narrative across time.',
    status: 'Partially representable as a grounded persona model — never identical to the living person.',
  },
  {
    term: 'Consciousness',
    definition: 'First-person subjective experience and biological awareness.',
    status: 'Not achieved or transferred by current AI. Treating memory archives honestly means never pretending otherwise.',
  },
];

export interface HackathonEntry {
  id: string;
  title: string;
  badge: string;
  period: string;
  location: string;
  role: string;
  highlight: string;
  description: string;
  stats: { label: string; val: string }[];
  images: string[];
}

export const hackathons: HackathonEntry[] = [
  {
    id: 'google-agentic',
    title: 'Google Cloud Agentic AI Hackathon',
    badge: 'Grand Finalist · Top Finalist among 57,000+ Participants',
    period: 'November 2025',
    location: 'Bengaluru, India',
    role: 'Lead Architect & Agent Engineer',
    highlight: 'Guinness World Record Hackathon Event',
    description:
      'Engineered an enterprise agentic workflow orchestrating automated multimodal analysis, code verification, and grounded synthesis, selected as a Grand Finalist out of 57,000+ developers at Google Cloud, Google for Developers, FI & Hack2Skill.',
    stats: [
      { label: 'Participants', val: '57,000+' },
      { label: 'Standing', val: 'Grand Finalist' },
      { label: 'Venue', val: 'Bengaluru' },
    ],
    images: [
      getAsset('/media/hackathons/google-agentic/01.webp'),
      getAsset('/media/hackathons/google-agentic/02.webp'),
      getAsset('/media/hackathons/google-agentic/03.webp'),
      getAsset('/media/hackathons/google-agentic/04.webp'),
      getAsset('/media/hackathons/google-agentic/05.webp'),
      getAsset('/media/hackathons/google-agentic/06.webp'),
      getAsset('/media/hackathons/google-agentic/07.webp'),
      getAsset('/media/hackathons/google-agentic/08.webp'),
    ],
  },
  {
    id: 'nasa-space-apps',
    title: 'NASA Space Apps Challenge 2025',
    badge: 'Global Challenge Participant · Bioscience AI Lead',
    period: 'October 2025',
    location: 'Global',
    role: 'Lead AI Systems Engineer',
    highlight: 'Project Chimera · Space Biology',
    description:
      'Architected Project Chimera, a 5-agent LangGraph research prototype analyzing deep-space radiation effects on cellular biology across PubMed and NASA OSDR/GeneLab resources.',
    stats: [
      { label: 'Challenge', val: 'NASA Global' },
      { label: 'Topology', val: '5-Agent Graph' },
      { label: 'Domain', val: 'Space Biology' },
    ],
    images: [
      getAsset('/media/hackathons/nasa-space-apps/01.webp'),
      getAsset('/media/hackathons/nasa-space-apps/02.webp'),
      getAsset('/media/hackathons/nasa-space-apps/03.webp'),
      getAsset('/media/hackathons/nasa-space-apps/04.webp'),
      getAsset('/media/hackathons/nasa-space-apps/05.webp'),
      getAsset('/media/hackathons/nasa-space-apps/06.webp'),
    ],
  },
  {
    id: 'anveeshana',
    title: 'Anveeshana National Science & Engineering Fair',
    badge: 'National Project Demonstrator',
    period: 'January 2025',
    location: 'Hyderabad, India',
    role: 'Lead Project Demonstrator',
    highlight: 'National Engineering Exhibition',
    description:
      'Presented applied engineering prototypes and defended system architecture before technical juries at the national Anveeshana fair.',
    stats: [
      { label: 'Scope', val: 'National' },
      { label: 'Location', val: 'Hyderabad' },
      { label: 'Role', val: 'Lead Presenter' },
    ],
    images: [
      getAsset('/media/hackathons/anveeshana/01.webp'),
      getAsset('/media/hackathons/anveeshana/02.webp'),
      getAsset('/media/hackathons/anveeshana/03.webp'),
      getAsset('/media/hackathons/anveeshana/04.webp'),
      getAsset('/media/hackathons/anveeshana/05.webp'),
    ],
  },
  {
    id: 'design-venture',
    title: 'Design Venture Hackathon 2024',
    badge: 'Product Architect & UI Engineer',
    period: 'August 2024',
    location: 'Andhra Pradesh, India',
    role: 'Product Designer & Engineer',
    highlight: '36-Hour Rapid Prototyping Sprint',
    description:
      'Built an accessible end-to-end interactive product prototype during a 36-hour design-thinking and engineering sprint.',
    stats: [
      { label: 'Focus', val: 'HCI & UX' },
      { label: 'Format', val: '36h Sprint' },
      { label: 'Deliverable', val: 'Live Prototype' },
    ],
    images: [
      getAsset('/media/hackathons/design-venture/01.webp'),
      getAsset('/media/hackathons/design-venture/02.webp'),
      getAsset('/media/hackathons/design-venture/03.webp'),
      getAsset('/media/hackathons/design-venture/04.webp'),
    ],
  },
];

export const capabilityGroups = [
  {
    title: 'Applied & Agentic AI',
    items: [
      'LangGraph & Multi-Agent State Machines',
      'Hybrid RAG (Dense Vector + BM25 + RRF)',
      'GraphRAG & Personal Knowledge Graphs',
      'LLM Evaluation, Grounding & Cost Controls',
      'Whisper Streaming & Kokoro TTS Audio AI',
      'OCR Extraction & Semantic Chunking',
    ],
  },
  {
    title: 'Distributed Systems & Backend',
    items: [
      'PostgreSQL Schema Design & Migrations',
      'Redis Caching, Rate Limiting & Queues',
      'BullMQ Background Jobs & Retry Safety',
      'FastAPI, Node.js & Express APIs',
      'WebSockets & Server-Sent Events (SSE)',
      'Production Reliability & Monitoring',
    ],
  },
  {
    title: 'Product & Frontend Engineering',
    items: [
      'Next.js (App Router / Static Export) & React',
      'TypeScript & Accessible Semantic HTML',
      'Shopify Liquid & Storefront Engineering',
      'Core Web Vitals (LCP, CLS, INP) Tuning',
      'Vercel Edge Caching & Static Hosting',
      'Design Systems & Responsive CSS',
    ],
  },
  {
    title: 'Languages, Cloud & Craft',
    items: [
      'Python, TypeScript / JavaScript, SQL, Java, C',
      'Google Cloud Platform, AWS & Render',
      'Docker, GitHub Actions & CI/CD',
      'Turborepo Monorepos & Automated Testing',
      'Kaizen Incremental Engineering',
      'Japanese Language (Business & Culture)',
    ],
  },
];

export type CertificationDomain = 'all' | 'ai-cloud' | 'cs-data' | 'japanese-ux';

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  level: string;
  domain: Exclude<CertificationDomain, 'all'>;
  link?: string;
}

export const certifications: CertificationItem[] = [
  {
    name: 'Prompt Engineering & Programming with OpenAI',
    issuer: 'Columbia University (COLUMBIA+)',
    year: '2025',
    level: 'Professional',
    domain: 'ai-cloud',
    link: 'https://badges.plus.columbia.edu/47239b1d-d790-4f49-9901-e6a156f8237b#acc.PzibpMqd',
  },
  {
    name: 'Responsible & Safe AI Systems',
    issuer: 'NPTEL',
    year: '2025',
    level: 'NPTEL Certified',
    domain: 'ai-cloud',
  },
  {
    name: 'Google Cloud Data Analytics Professional',
    issuer: 'Google',
    year: '2025',
    level: 'Professional',
    domain: 'ai-cloud',
    link: 'https://www.credly.com/badges/edd1de30-cf84-4b83-b88f-99268fddf9d9',
  },
  {
    name: 'AWS Academy Cloud Architect',
    issuer: 'Amazon Web Services',
    year: '2024',
    level: 'Professional',
    domain: 'ai-cloud',
    link: 'https://www.credly.com/badges/363b4966-c4d1-480f-b6c2-ce71b9c7ddf5/print',
  },
  {
    name: 'Gemini Certified University Student',
    issuer: 'Google Gemini',
    year: '2025',
    level: 'Specialized',
    domain: 'ai-cloud',
    link: 'https://edu.google.accredible.com/8e15cc88-d0f9-4c85-9731-a31a5e3d5046?key=e2dddbc1aef97b03143d482fbf92d9a076c578b7e6697c08ada84d7f711b77cf',
  },
  {
    name: 'Cloud Computing (Top 5% in India)',
    issuer: 'NPTEL & IIT Kharagpur',
    year: '2024',
    level: 'Elite Silver',
    domain: 'cs-data',
    link: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24CS118S105580332703877751',
  },
  {
    name: 'Data Analytics with Python',
    issuer: 'NPTEL & IIT Roorkee',
    year: '2025',
    level: 'Elite Silver',
    domain: 'cs-data',
    link: 'https://internalapp.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS17S124600250504209712',
  },
  {
    name: 'Blockchain Applications',
    issuer: 'NPTEL & IIT Kharagpur',
    year: '2025',
    level: 'Elite',
    domain: 'cs-data',
    link: 'https://internalapp.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS08S64600226504209712',
  },
  {
    name: 'Programming in Java',
    issuer: 'NPTEL & IIT Kharagpur',
    year: '2024',
    level: 'Elite',
    domain: 'cs-data',
    link: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24CS43S105630491630362764',
  },
  {
    name: 'Business Japanese & Business Manner (Top 5 in India)',
    issuer: 'NPTEL & IIT Madras',
    year: '2024',
    level: 'Elite Silver',
    domain: 'japanese-ux',
    link: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24HS99S43580042202624814',
  },
  {
    name: 'Japanese Language Culture I',
    issuer: 'NPTEL & IIT Kanpur',
    year: '2023',
    level: 'Elite Silver',
    domain: 'japanese-ux',
    link: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL23HS120S63630138820060960',
  },
  {
    name: 'Japanese Language Culture II',
    issuer: 'NPTEL & IIT Kanpur',
    year: '2023',
    level: 'Elite Silver',
    domain: 'japanese-ux',
    link: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL23HS123S83630100020060960',
  },
  {
    name: 'Foundations of User Experience (UX) Design',
    issuer: 'Google (Coursera)',
    year: '2024',
    level: 'Professional',
    domain: 'japanese-ux',
    link: 'https://www.coursera.org/account/accomplishments/verify/SROBW748L210',
  },
  {
    name: 'Frontend Development',
    issuer: 'Great Learning',
    year: '2024',
    level: 'Professional',
    domain: 'cs-data',
    link: 'https://www.mygreatlearning.com/certificate/FRRTXWFA',
  },
  {
    name: 'English for Career Development',
    issuer: 'University of Pennsylvania',
    year: '2025',
    level: 'Professional',
    domain: 'japanese-ux',
    link: 'https://www.coursera.org/account/accomplishments/verify/5KRVHCUAWT4O',
  },
  {
    name: 'International B2B Marketing',
    issuer: 'Coursera',
    year: '2025',
    level: 'Professional',
    domain: 'japanese-ux',
    link: 'https://coursera.org/verify/507ECO233YVY',
  },
];
