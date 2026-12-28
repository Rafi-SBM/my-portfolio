export {
  BASE_PATH,
  SITE_ORIGIN,
  SITE_URL,
  getAsset,
  RESUME_PATH,
  PROFILE_PATH,
  PROFILE_SM_PATH,
  OG_COVER_PATH
} from './content/assets';
import { getAsset } from './content/assets';

export interface FeaturedSystem {
  index: string;
  eyebrow: string;
  title: string;
  summary: string;
  status: string;
  stats: { label: string; val: string }[];
  details: [string, string, string];
  tech: string[];
  github?: string;
  visual: 'chimera' | 'family' | 'poll' | 'phoenix';
}

export const featured: FeaturedSystem[] = [
  {
    index: '01',
    eyebrow: 'NASA SPACE APPS 2025 // SPACE BIOLOGY',
    title: 'Project Chimera',
    summary:
      'A 5-agent research orchestration prototype (Librarian, Cartographer, Analyst, Communicator, Orchestrator) synthesizing consensus, contradictions, and knowledge gaps across 607 NASA space biology publications.',
    status: 'RESEARCH PROJECT',
    stats: [
      { label: 'Agent Topology', val: '5 Autonomous Roles' },
      { label: 'Corpus Coverage', val: '607 NASA Studies' },
      { label: 'Validation Approach', val: 'Persona + Graph' }
    ],
    details: [
      'Sequential 5-agent Python orchestration across Librarian, Cartographer, Analyst, Communicator, and Orchestrator roles',
      'Neo4j knowledge graph and SQLAlchemy persistence linking spaceflight biology publications',
      'Persona-tailored evidence briefs (Scientist, Architect, Manager) with optional JWT chat memory'
    ],
    tech: ['Python', 'FastAPI', 'LangChain', 'Google Gemini', 'Neo4j', 'React / Streamlit'],
    github: 'https://github.com/Rafi-SBM/Project-Chimera',
    visual: 'chimera'
  },
  {
    index: '02',
    eyebrow: 'PRIVATE MULTIMODAL MEMORY // BROWSER-FIRST',
    title: 'Know Your Parents',
    summary:
      'A 100% browser-side family story archive built with React 19, Vite, Dexie/IndexedDB, and optional on-device Transformers.js transcription - evolving beyond an earlier local FastAPI/NetworkX GraphRAG research prototype.',
    status: 'RESEARCH PROTOTYPE',
    stats: [
      { label: 'Current Runtime', val: 'React + Dexie/IDB' },
      { label: 'Audio Privacy', val: 'Local Transformers.js' },
      { label: 'Prior Prototype', val: 'GraphRAG Experiment' }
    ],
    details: [
      'MIT browser-first vault persisting oral histories, stories, and photos in IndexedDB with zero backend or cloud keys',
      'Optional client-side speech transcription downloads public model weights locally via @huggingface/transformers',
      'Follows an earlier experimental NetworkX GraphRAG prototype exploring citation grounding and query refusal limits'
    ],
    tech: ['React 19', 'TypeScript', 'Vite', 'Dexie / IndexedDB', '@huggingface/transformers', 'Zod'],
    github: 'https://github.com/Rafi-SBM/Know-your-Parents',
    visual: 'family'
  },
  {
    index: '03',
    eyebrow: 'IIT ROPAR INTERNSHIP // REAL-TIME SPEECH AI',
    title: 'Live Poll Automation Platform',
    summary:
      'A full-stack meeting intelligence pipeline that listens to streaming audio, transcribes speaker dialogues via Whisper, and triggers contextual real-time audience polls with zero manual intervention.',
    status: 'RESEARCH INTERNSHIP',
    stats: [
      { label: 'Pipeline Throughput', val: 'Sub-second Streaming' },
      { label: 'Protocol Stack', val: 'Bidirectional WS' },
      { label: 'Monorepo Stack', val: 'Turborepo + Next.js' }
    ],
    details: [
      'Real-time streaming audio ingestion with automatic voice activity detection',
      'Dual-LLM consensus architecture evaluating question relevancy and engagement',
      'Turborepo monorepo with high-concurrency WebSocket broadcast engine'
    ],
    tech: ['React', 'Node.js', 'FastAPI', 'Whisper AI', 'WebSockets', 'Turborepo', 'MongoDB'],
    github: 'https://github.com/Rafi-SBM/poll-automation',
    visual: 'poll'
  },
  {
    index: '04',
    eyebrow: 'AUTONOMOUS PYTHON RUNTIME // SELF-HEALING',
    title: 'Project Phoenix',
    summary:
      'A 7-module Python autonomous self-healing architecture pairing EventBus coordination, 4-tier agent memory, anomaly/mismatch detection, self-correction feedback loops, and rollback mechanisms with Docker/K8s CI.',
    status: 'EXPERIMENTAL PROTOTYPE',
    stats: [
      { label: 'Core Engine', val: '7 Python Modules' },
      { label: 'Decision Modes', val: '4 Risk Strategies + RL' },
      { label: 'Demo Scope', val: '5-Fault Simulation' }
    ],
    details: [
      'EventBus, MessageQueue, StateManager, and 4-tier ShortTerm/LongTerm/Episodic/Semantic memory',
      'Self-Correction Engine and Q-Learning adaptation across rule, ML, hybrid, and rollback recovery actions',
      'FastAPI control surface plus pytest and Docker/Kubernetes CI test harnesses'
    ],
    tech: ['Python', 'FastAPI', 'Self-Healing Core', 'Pytest / Chaos', 'Docker / K8s', 'Ollama'],
    github: 'https://github.com/Rafi-SBM/project-phoenix',
    visual: 'phoenix'
  }
];

export interface ProjectTool {
  name: string;
  tagline: string;
  highlight: string;
  tech: string[];
  url?: string;
  github?: string;
}

export const additionalProjects: ProjectTool[] = [
  {
    name: 'Jaithraya',
    tagline:
      'Proprietary production platform for visa-friendly job discovery, tailored résumés, distributed asynchronous worker pipelines, and human-assisted application tracking.',
    highlight: 'Proprietary Production System - Founding AI Engineer',
    tech: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'BullMQ'],
    url: 'https://www.jaithraya.com/'
  },
  {
    name: 'PraKul',
    tagline:
      'Digital learning ecosystem for Ayurveda education engineered solely end-to-end (Next.js 16 Turborepo, Prisma/PostgreSQL, SM-2 deterministic study engine, Three.js 3D labs & Razorpay passes) with academic direction from Prof. (Dr.) Prasanna Kulkarni, Dr. Jyoti Kulkarni & Pranjali K.',
    highlight: 'Sole Engineer · End-to-End Architecture',
    tech: ['Next.js 16', 'TypeScript', 'Turborepo', 'Prisma / PostgreSQL', 'Three.js', 'Clerk'],
    url: 'https://prakul.co.in/'
  },
  {
    name: 'Vaidyam',
    tagline:
      'Production Shopify storefront architected from zero to launch during my Kerala Ayurveda internship, covering custom Liquid sections, merchandising, and release execution.',
    highlight: 'Zero-to-Launch Commerce Build',
    tech: ['Shopify', 'Liquid', 'JavaScript', 'CSS']
  },
  {
    name: 'Edge CDN MP3 Streaming (tts-blogs)',
    tagline:
      'Serverless article-to-audio narration pipeline converting long-form editorial articles into cached MP3 streams across Vercel Edge CDN with synchronized reading playback.',
    highlight: 'Three-Tier Edge Audio Caching',
    tech: ['Vercel Serverless', 'Edge CDN', 'Web Audio API', 'MP3 Chunking']
  },
  {
    name: 'Shortcut Sensei',
    tagline:
      'Gamified interactive platform to master productivity shortcuts with 2,300+ shortcuts, leaderboards, quizzes, and live performance analytics.',
    highlight: '2,300+ Shortcuts · Gamified Engine',
    tech: ['React', 'Firebase', 'HTML/CSS', 'Node.js'],
    url: 'https://shortcut-sensei-1305f.web.app/pages/user/login_page_firebase.html',
    github: 'https://github.com/Rafi-SBM/Shortcut-Sensei-build'
  },
  {
    name: 'PySan',
    tagline:
      '100% client-side in-browser static analysis visualizer for Python package dependencies, bloat analysis, and security removal recommendations.',
    highlight: '100% In-Browser AST Parser',
    tech: ['React 19', 'TypeScript', 'Vite', 'TailwindCSS'],
    url: 'https://rafi-sbm.github.io/PySan',
    github: 'https://github.com/Rafi-SBM/PySan'
  },
  {
    name: 'Memo no Sekai (メモの世界)',
    tagline:
      'Secure, distraction-free note-taking application engineered with client-side AES encryption and offline-first PWA local storage.',
    highlight: 'Client-Side AES Encryption · Offline PWA',
    tech: ['JavaScript', 'AES Encryption', 'PWA', 'Local Storage'],
    github: 'https://github.com/Rafi-SBM/Memo_no_Sekai'
  }
];

export interface KalArchitectureSection {
  title: string;
  desc: string;
}

export interface KalProjectItem {
  id: string;
  num: string;
  title: string;
  tagline: string;
  category: string;
  badge: string;
  metrics: string[];
  summary: string;
  architecture: KalArchitectureSection[];
  tech: string[];
  link?: string;
  linkText?: string;
  github?: string;
  isFlagship?: boolean;
  images?: string[];
}

export const kalProjects: KalProjectItem[] = [
  {
    id: 'yoga-app',
    num: '01',
    title: 'Intelligent Yoga & Pranayama Recommendation Platform',
    tagline: 'Real-Time Therapeutic Sequence Synthesis with Clinical Safety Guardrails',
    category: 'Clinical AI & Biomechanics Engine',
    badge: 'Flagship Clinical AI • Production Live',
    metrics: [
      '242 Classical Asanas Mapped',
      '32 Contraindication Categories',
      'Deterministic 10-Step Engine',
      'Live Audio-Visual Breath Pacing Engine'
    ],
    summary:
      'Dynamic therapeutic yoga and breathing sequence generator that evaluates user health conditions, chronic ailments, flexibility levels, and medical contraindications from classical texts to assemble personalized, biomechanically safe routines.',
    architecture: [
      {
        title: 'Database & Knowledge Modeling',
        desc: 'Structured database schema of 242 classical asanas, pranayamas, and mudras mapped to anatomical focus points (lumbar, thoracic, cervical, pelvic, hamstring), doshic impact (Vata/Pitta/Kapha pacification), and classical contraindications.'
      },
      {
        title: 'Multi-Condition Safety Guardrail Matrix',
        desc: 'Algorithmic exclusion matrix evaluating user health profiles (e.g. hypertension, lumbar disc herniation, glaucoma, pregnancy trimesters, cervical spondylosis) that automatically swaps out high-risk inversions/forward bends for safe restorative alternatives.'
      },
      {
        title: 'Dynamic Routine Sequencing State Machine',
        desc: 'Assembles custom sequences following classical Ayurvedic progression: Sukshma Vyayama (micro-warmups) → Sthiti (standing stability) → Asana (seated/prone/supine) → Pranayama (breath control) → Shavasana (neuromuscular integration) scaled to 10m, 20m, or 45m time budgets.'
      },
      {
        title: 'Real-Time Pranayama Pacing Engine',
        desc: 'Built an interactive visual breathing pacing clock controlling the four stages of Pranayama: Puraka (Inhale) → Antar Kumbhaka (Internal Retention) → Rechaka (Exhale) → Bahya Kumbhaka (External Retention) with millisecond-precise cadence timing.'
      }
    ],
    tech: ['Next.js', 'React', 'Ayurvedic Biomechanics DB', 'Clinical Safety Matrix', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    link: 'https://yoga-app-indol.vercel.app/',
    linkText: 'Launch Live Yoga Platform',
    isFlagship: true
  },
  {
    id: 'ayurveda-api',
    num: '02',
    title: 'Ayurveda AI Assistant & Dual-Index RAG API (ayurveda-api)',
    tagline: 'Dual-Index Hybrid Retrieval (Dense Vector + BM25) with Reciprocal Rank Fusion & SSE Streaming',
    category: 'Enterprise LLMs & Dual-Index Hybrid RAG',
    badge: 'OpenAI-Compatible API • Dense + Sparse BM25',
    metrics: [
      '35+ Classical Treatises + 27 Clinical Texts',
      'DeepEval / Ragas Groundedness Scoring',
      'OpenAI SSE Streaming + Tool Call Traces',
      'Opik Tracing Telemetry (Latency & Cost)'
    ],
    summary:
      'High-precision OpenAI-compatible intelligence API combining 35+ classical Ayurvedic treatises and 27 modern clinical medical textbooks with dual-index hybrid search (Dense embeddings + BM25 sparse vectors) ranked via Reciprocal Rank Fusion (RRF).',
    architecture: [
      {
        title: 'FastAPI / OpenAI-Compatible Core (src/app.py)',
        desc: 'Built standard /v1/chat/completions endpoint supporting Server-Sent Events (SSE) streaming, reasoning traces (tool_calls), and inline annotation citations for seamless drop-in OpenAI SDK compatibility.'
      },
      {
        title: 'Dual-Index Hybrid Retrieval Pipeline (src/retrieval.py)',
        desc: 'Parallel semantic dense retrieval (Upstash Vector with OpenRouter embeddings) and sparse lexical retrieval (BM25 keyword search) across 35+ classical treatises (Charaka, Sushruta, Ashtanga Hridaya) and 27 modern clinical medicine textbooks.'
      },
      {
        title: 'Reciprocal Rank Fusion (RRF)',
        desc: 'Merges dense semantic and sparse keyword result vectors using mathematical rank scoring (score = 1 / (60 + rank)), dramatically reducing hallucination while capturing exact classical Sanskrit medicinal terms.'
      },
      {
        title: 'Noise-Stripping Pre-Synthesis Engine',
        desc: 'Strips internal chunk IDs, volume numbers, publisher metadata, and OCR artifacts before prompt injection, maximizing the prompt signal-to-noise ratio.'
      },
      {
        title: 'Live Biomedical Web Fallback (SearXNG)',
        desc: 'Dynamically queries PubMed, WHO, NIH, and CDC for contemporary medical trials when queries involve modern drug-herb interactions.'
      },
      {
        title: 'Opik Tracing & Automated Evaluation',
        desc: 'Telemetry instrumentation tracking end-to-end token latency, prompt cost, and hallucination scores per query completion.'
      }
    ],
    tech: ['FastAPI', 'Python 3.11', 'Upstash Vector', 'BM25 Sparse Index', 'Reciprocal Rank Fusion', 'OpenRouter', 'Opik Tracing', 'SearXNG'],
    isFlagship: true
  },
  {
    id: 'shopify-pdp',
    num: '03',
    title: 'Shopify Flagship Product Detail Page (PDP) Architecture',
    tagline: 'Modular Shopify Liquid PDP & Vaidyam Zero-to-Launch Storefront Engineering',
    category: 'Production E-Commerce Architecture',
    badge: 'Production Shopify PDP & Storefront',
    metrics: [
      'Quarter-over-Quarter PDP Revenue Impact (Q2 vs Q1 2026)',
      'Vaidyam Storefront Built 0 -> 1',
      'Modular Liquid Component Architecture',
      'Mobile Checkout Conversion Dock'
    ],
    summary:
      'Engineered a modular, conversion-oriented Shopify Product Detail Page (PDP) architecture for Neelibhringadi Keram and flagship formulations, alongside building the Vaidyam Shopify storefront from initial setup to launch.',
    architecture: [
      {
        title: 'Flagship PDP & Vaidyam Storefront Delivery',
        desc: 'Built reusable product detail experiences for Neelibhringadi Keram and core formulations, plus architected and launched the Vaidyam storefront from scratch.'
      },
      {
        title: 'Modular Shopify Liquid Component System',
        desc: 'Replaced monolithic theme templates with a modular component architecture featuring asynchronous clinical evidence tabs, doctor recommendation widgets, and ingredient breakdowns.'
      },
      {
        title: 'Conversion Rate Optimization (CRO) Dock',
        desc: 'Engineered a sticky mobile purchase dock with variant selection, bundle upsells, and streamlined checkout routing.'
      },
      {
        title: 'Lightweight Native Performance',
        desc: 'Replaced heavy third-party Shopify app scripts with vanilla JavaScript, lazy-loaded WebP media, and edge-cached Liquid fragments.'
      }
    ],
    tech: ['Shopify Liquid', 'Vanilla JavaScript', 'Conversion Rate Optimization', 'Core Web Vitals', 'Shopify CDN', 'HTML5/CSS3'],
    link: 'https://keralaayurveda.com/products/neelibringadi-keram',
    linkText: 'View Live Neelibhringadi PDP',
    isFlagship: true
  },
  {
    id: 'dosha-finder',
    num: '04',
    title: 'AI Prakriti / Dosha Diagnostic Finder',
    tagline: 'Algorithmic 86% Questionnaire Compression (300 → 40 Questions) with Real-Time Dosha Vectorization',
    category: 'Diagnostic AI & Psychometric Assessment',
    badge: 'Adaptive Diagnostic Engine • 86% Less Friction',
    metrics: [
      '300 → 40 Questions (86% Friction Reduction)',
      '3-Axis Mathematical Vector Scoring (V-P-K)',
      'Interactive SVG Constitution Radar',
      'Instant Personalized Dinacharya Guidelines'
    ],
    summary:
      'Algorithmic diagnostic engine that streamlined the national standard 300-question Ayurvedic questionnaire down to a 40-question adaptive assessment to accurately diagnose primary and secondary Dosha (Vata/Pitta/Kapha) constitution ratios.',
    architecture: [
      {
        title: 'Algorithmic Questionnaire Compression',
        desc: 'Reduced the traditional 300-question Central Council for Research in Ayurvedic Sciences (CCRAS) questionnaire down to an intelligent 40-question adaptive assessment while preserving diagnostic accuracy.'
      },
      {
        title: 'Tri-Dosha Mathematical Scoring Model',
        desc: 'Normalizes responses across Sharirika (physical anatomy), Agni/Koshtha (metabolism & digestion), and Manasika (psychological temperament) into a 3-axis normalized vector representing primary and secondary Prakriti ratios.'
      },
      {
        title: 'Dynamic SVG Radar Visualization',
        desc: 'Interactive client-side SVG radar chart that visually displays the user\'s Vata-Pitta-Kapha equilibrium in real-time.'
      },
      {
        title: 'Algorithmic Dinacharya Generator',
        desc: 'Instantly generates personalized dietary dos/don\'ts, herbal regimen suggestions, and circadian lifestyle habits based on the computed constitution.'
      }
    ],
    tech: ['Next.js', 'React', 'Psychometric Scoring Algorithms', 'Interactive SVG Radar', 'Tailwind CSS', 'Vercel'],
    link: 'https://dosha-finder-kal.vercel.app/',
    linkText: 'Launch Live Dosha Finder'
  },
  {
    id: 'tts-blogs',
    num: '05',
    title: 'Zero-Cost Serverless Audio/TTS Engine (tts-blogs)',
    tagline: 'Zero-Cost Enterprise Article-to-Audio Narration Pipeline with Edge MP3 Chunk Caching',
    category: 'Edge Serverless & Audio Streaming Pipeline',
    badge: '0₹ Infrastructure Cost • Vercel Edge CDN',
    metrics: [
      '0₹ Cloud API Recurring Expenses',
      'Vercel Global Edge CDN Distribution',
      'Semantic Text Tokenizer & Chunking Pipeline',
      'Custom HTML5 Waveform & Speed Controller'
    ],
    summary:
      'Automated zero-cost text-to-speech audio narration pipeline for enterprise blog posts, converting text articles into voice streams distributed via Vercel\'s global CDN with zero recurring cloud expenses.',
    architecture: [
      {
        title: '0₹ Infrastructure Architecture',
        desc: 'Completely eliminates expensive third-party speech API subscriptions (ElevenLabs, Google Cloud TTS) by engineering a custom headless serverless synthesis pipeline running on free-tier edge compute.'
      },
      {
        title: 'Semantic Sentence Chunking & Streaming',
        desc: 'Tokenizes long-form blog articles by semantic sentence boundaries, synthesizes audio segments asynchronously, and concatenates them into optimized MP3 streams.'
      },
      {
        title: 'Edge CDN Asset Distribution',
        desc: 'Caches synthesized MP3 audio segments directly across Vercel\'s global Edge CDN, delivering instant sub-50ms playback to client browsers worldwide with zero backend load.'
      },
      {
        title: 'Custom Web Audio Client Player',
        desc: 'Features real-time audio waveform visualizer, variable playback rate multipliers (0.75x, 1.0x, 1.25x, 1.5x, 2.0x), timestamp bookmarking, and native mobile media session integration.'
      }
    ],
    tech: ['TypeScript', 'Node.js', 'Vercel Serverless Functions', 'Edge CDN', 'Web Audio API', 'MP3 Chunking Engine'],
    isFlagship: true,
    images: [
      getAsset('/media/tts-blogs/diagram-01.webp'),
      getAsset('/media/tts-blogs/diagram-02.webp'),
      getAsset('/media/tts-blogs/diagram-03.webp'),
      getAsset('/media/tts-blogs/diagram-04.webp'),
      getAsset('/media/tts-blogs/diagram-05.webp')
    ]
  },
  {
    id: 'neeli-editorial',
    num: '06',
    title: 'Neelibhringadi Keram Luxury Editorial Experience',
    tagline: 'Cinematic Magazine-Grade Digital Editorial Experiment for Neelibhringadi Keram',
    category: 'Luxury Editorial Design & Storytelling',
    badge: 'Bespoke High-Fashion Web Experiment',
    metrics: [
      'Bespoke Haute Horlogerie & Fashion Aesthetic',
      'Parallax Macro Botanical Journey',
      'Interactive Kshirapakavidhi Process Breakdown',
      'Playfully Discarded: "Too Ultra-Premium for E-Commerce"'
    ],
    summary:
      'High-fashion digital editorial experimentation for Neelibhringadi Keram featuring bespoke typography, macro ingredient photography, and cinematic scroll journeys (playfully discarded for production because it looked too ultra-luxury).',
    architecture: [
      {
        title: 'High-Fashion Editorial Art Direction',
        desc: 'Engineered an avant-garde digital magazine layout for Neelibhringadi Keram featuring bespoke serif typography, gold-accented luxury palettes, and silky staggered animations.'
      },
      {
        title: 'Interactive Kshirapakavidhi Preparation Story',
        desc: 'Interactive scroll journey visualizing the authentic Ayurvedic preparation technique: slow-boiling hand-picked herbs in goat milk and virgin coconut oil for days.'
      },
      {
        title: 'Botanical Macro Zoom Experience',
        desc: 'Interactive ingredient inspector breaking down Neeli (Indigofera tinctoria), Bhringaraja (Eclipta alba), Amla (Indian Gooseberry), and Gunja (Abrus precatorius) with high-resolution parallax zoom.'
      },
      {
        title: 'Design Verdict',
        desc: 'Playfully discarded by e-commerce product managers because it felt "way too ultra-luxury and bespoke" compared to conventional e-commerce shopping funnels!'
      }
    ],
    tech: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Editorial Grid System', 'Vercel'],
    link: 'https://neeli-editorial.vercel.app/',
    linkText: 'View Live Editorial Experience'
  },
  {
    id: 'blog-revamp',
    num: '07',
    title: 'Kerala Ayurveda Content Hub & Blog Portal Revamp',
    tagline: '1-Month Flagship Initiative: End-to-End PRD, Cross-Team Leadership, and 3-App Content Platform Rollout',
    category: 'Content Platform & Discovery Hub',
    badge: '1-Month Full Platform Revamp • Production',
    metrics: [
      '1-Month PRD to Production Rollout',
      '3 Integrated Sub-Apps (Hub, Reader, Search)',
      'Cross-Functional Medical & Design Leadership',
      'Automated SEO Metadata & Schema Markup'
    ],
    summary:
      '1-month flagship initiative leading the complete product research, PRD authoring, medical & design team syncs, and full frontend development of Kerala Ayurveda\'s content ecosystem: Landing Page, Article Reader, and Search Hub.',
    architecture: [
      {
        title: 'Full Product Cycle Leadership',
        desc: 'Owned the 1-month initiative from initial PRD authoring, competitive research, and medical team alignment to production engineering.'
      },
      {
        title: '3 Interconnected Sub-Applications',
        desc: 'Content Discovery Hub: Dynamic categorization by health goal (Gut Health, Immunity, Skin/Hair, Sleep, Detox) with featured editorial spotlights. Medical Article Reader: Distraction-free reading experience with estimated read time, table of contents scrollspy, doctor reviewer credentials, and contextual herbal formulation recommendations. Instant Algorithmic Search: Real-time client-side search filtering by ailment, ingredient, dosha, and reading duration.'
      },
      {
        title: 'SEO & Structured Data Dominance',
        desc: 'Automated JSON-LD medical schema markup, OpenGraph dynamic preview generators, and semantic HTML5 structuring for top organic ranking.'
      }
    ],
    tech: ['Next.js', 'React', 'PRD Authoring', 'Medical Schema Markup', 'Algorithmic Search', 'Tailwind CSS'],
    link: 'https://keralaayurveda.com/',
    linkText: 'Kerala Ayurveda Content Hub'
  }
];

export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  type: string;
  badge?: string;
  metric?: string;
  summary: string;
  achievements: string[];
  skills?: string[];
  link?: string;
  linkText?: string;
}

export interface MentorLearningItem {
  mentorName: string;
  mentorRole: string;
  program: string;
  institution: string;
  period: string;
  hours: string;
  badge: string;
  summary: string;
  coreLearnings: string[];
  keyPhilosophy: string;
  tags: string[];
}

export interface FreelanceWorkStream {
  title: string;
  description: string;
  metrics?: string;
  skills: string[];
  link?: string;
  linkText?: string;
}

export interface FreelanceClientItem {
  clientName: string;
  role: string;
  period: string;
  badge: string;
  summary: string;
  workStreams: FreelanceWorkStream[];
  skills: string[];
}

export type JourneyTrackId = 'experience' | 'freelance' | 'leadership' | 'mentors';

export interface JourneyTrack {
  id: JourneyTrackId;
  label: string;
  tagline: string;
  badge: string;
  count: number;
}

export const journeyTracks: JourneyTrack[] = [
  { id: 'experience', label: 'Work Experience', tagline: 'Founding Engineering, Applied AI & Research', badge: '01 // Industry & Research', count: 3 },
  { id: 'freelance', label: 'Freelancing', tagline: 'Full-Stack Platforms & Scaled Data Engineering', badge: '02 // Client Delivery & Big Data', count: 3 },
  { id: 'leadership', label: 'Leadership', tagline: 'Organizing Teams & Driving Innovation', badge: '03 // Leadership & Impact', count: 4 },
  { id: 'mentors', label: 'Learnings from Mentors', tagline: 'Mastery & First-Principles CS Training', badge: '04 // Mentorship & Mastery', count: 1 }
];

export const freelanceExperience: FreelanceClientItem[] = [
  {
    clientName: 'PraKul (Atharva Ayurtech)',
    role: 'Sole Software Engineer (End-to-End Architecture)',
    period: 'Oct 2026 - Present',
    badge: 'Live BAMS & Ayurveda EdTech Platform',
    summary:
      'Engineered solely end-to-end as a Turborepo + Next.js 16 platform uniting classical Sanskrit workspaces, deterministic spaced repetition, and Three.js 3D anatomy labs.',
    skills: ['Next.js 16', 'React 19', 'TypeScript', 'Turborepo', 'Prisma 6', 'PostgreSQL', 'Three.js'],
    workStreams: [
      {
        title: 'PraKul BAMS Web Platform & Monorepo Architecture',
        description:
          'Built @prakul/web alongside internal workspace packages (@prakul/design-tokens, @prakul/chanting, @prakul/shloka-sagara), Prisma/PostgreSQL schema scoping, Clerk auth, and Razorpay learning-pass webhooks.',
        link: 'https://prakul.co.in/',
        linkText: 'Visit PraKul',
        skills: ['Next.js 16', 'Turborepo', 'Prisma 6', 'PostgreSQL']
      },
      {
        title: 'Deterministic Learning Engine & Three.js 3D Labs',
        description:
          'Implemented pure SM-2 recommendation logic tied to verified NCISM competencies and rebuilt interactive /anat-physio and /sharira-darshana Three.js 3D anatomical labs behind explicit safety gates.',
        skills: ['SM-2 Spaced Repetition', 'Three.js 3D Labs', 'Vitest', 'Playwright']
      }
    ]
  },
  {
    clientName: 'AI & MetaWeb Technologies',
    role: 'Lead Full-Stack Web Architect',
    period: 'Jul 2026 - Sep 2026',
    badge: 'Production Web & AI Systems',
    summary:
      'Engineered and delivered bespoke digital platforms with focus on reactive architectures, modern animation systems, and production reliability.',
    skills: ['Next.js', 'React', 'Tailwind CSS', 'Vercel', 'UI/UX Engineering', 'Web Performance'],
    workStreams: [
      {
        title: 'AI and MetaWeb Technologies Production Platform',
        description:
          'Engineered and deployed a responsive, high-performance company portal featuring modern typography, dynamic animations, and interactive AI service showcases.',
        link: 'https://ai-and-metaweb-tech-nine.vercel.app/',
        linkText: 'Live Platform',
        skills: ['Next.js', 'React', 'Tailwind CSS', 'Vercel Deployment']
      },
      {
        title: 'MySENn Digital Web Application',
        description:
          'Architected and built the full-stack web infrastructure for MySENn, focusing on streamlined user workflows, clean responsive interfaces, and optimized load performance.',
        skills: ['Full-Stack Development', 'React', 'Modern UI Architecture', 'Web Performance']
      }
    ]
  },
  {
    clientName: 'EdTech & Enterprise Data Engineering',
    role: 'Lead Data Engineer & Quantitative Analyst',
    period: 'Apr 2026 - Present',
    badge: '53K+ Scaled Datasets & Analytics',
    summary:
      'Engineered end-to-end data acquisition pipelines, legal compliance scrapers, and demographic workforce analytics for institutional decision support.',
    skills: ['Python', 'Data Engineering', 'Web Scraping', 'Demographic Analytics', 'Pandas', 'Statistical Modeling'],
    workStreams: [
      {
        title: 'Comprehensive Indian Colleges Dataset (53k+ Institutions)',
        description:
          'Constructed an exhaustive national dataset covering 53,000+ colleges across India with rich multidimensional attributes, fee structures, cutoffs, accreditations, and program offerings.',
        metrics: '53,000+ Normalized Entities',
        skills: ['Schema Normalization', 'Python', 'ETL Pipelines', 'Data Cleansing']
      },
      {
        title: 'Executive & Corporate HR Intelligence Pipeline',
        description:
          'Engineered an automated data extraction and enrichment engine to source and verify executive HR contact data (names, personal & corporate emails) using compliant web scrapers, verified AI enrichment APIs, and legally sourced directories.',
        metrics: 'Verified Corporate & Personal Directory',
        skills: ['Compliant Scraping', 'AI Data Enrichment', 'Legal Means ETL', 'Data Verification']
      },
      {
        title: 'Bank Employee Performance & Demographic Analytics (Rural vs Urban)',
        description:
          'Conducted quantitative workforce analytics for a reputable bank, filtering and analyzing employee performance across Rural vs Urban demographics based on age, gender, regional responsibilities, and YoY growth/decline percentage metrics.',
        metrics: 'Demographic & Performance Variance Modeling',
        skills: ['Quantitative Analysis', 'Banking Metrics', 'Demographic Segmentation', 'Performance Variance']
      }
    ]
  }
];

export const workExperience: ExperienceItem[] = [
  {
    title: 'Founding AI Engineer',
    company: 'Jaithraya',
    location: 'Newark, Delaware, USA (Remote)',
    period: 'Oct 2026 - Present',
    type: 'Full-time',
    badge: 'Founding Engineering & Distributed AI',
    link: 'https://www.jaithraya.com/',
    linkText: 'Visit Jaithraya',
    summary:
      'Leading end-to-end engineering of a production AI-powered recruitment platform, owning system architecture, technical strategy, cloud infrastructure, team leadership, and product delivery.',
    achievements: [
      'Architected concurrent LLM candidate matching and grounded résumé tailoring pipelines with deterministic pre-filtering and rate-limit orchestration to substantially cut end-to-end processing turnaround without inflating inference cost.',
      'Engineered scalable multi-platform ATS discovery, candidate clustering, and cross-source deduplication pipelines to eliminate duplicate scraping and improve match quality.',
      'Designed distributed PostgreSQL, Redis, and BullMQ background execution with idempotent retries, granular AI/cloud cost attribution, and data integrity guarantees.',
      'Drive technical planning, code reviews, and release delivery across candidate workflows and internal operational tooling.'
    ],
    skills: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'BullMQ', 'LLM Cost Optimization', 'AWS / Cloud', 'System Design']
  },
  {
    title: 'Agentic AI Intern',
    company: 'Kerala Ayurveda Ltd.',
    location: 'Bengaluru, India',
    period: 'Jan 2026 - Oct 2026',
    type: 'Internship',
    badge: 'Enterprise AI & Healthcare',
    summary:
      'Combined Commerce & Product Engineering with Applied AI & Intelligent Systems across production Shopify PDPs, Vaidyam 0->1 storefront, edge TTS read-aloud blogs, clinical RAG, and deterministic wellness tools.',
    achievements: [
      'Shipped redesigned production Shopify PDPs that supported quarter-over-quarter PDP-attributed revenue growth in 2026.',
      'Built and launched the Vaidyam Shopify storefront from 0 -> 1 alongside an end-to-end production blog featuring synchronized highlighting, CDN-cached edge TTS audio, and auto-regeneration on article updates.',
      'Re-engineered a practitioner-designed Dosha assessment from ~300 questions to 40 with senior Ayurvedic doctors, and built an agentic RAG system over 35+ classical treatises and 27 clinical texts evaluated with DeepEval/Ragas.',
      'Designed a personalized Ashtanga yoga platform powered by a 10-step deterministic engine spanning 242 asanas and 32 contraindication categories.'
    ],
    skills: ['Next.js', 'Agentic RAG', 'DeepEval / Ragas', 'Shopify Liquid', 'Edge TTS', 'Product R&D']
  },
  {
    title: 'Summer Intern',
    company: 'IIT Ropar - VLED Labs',
    location: 'Punjab, India (Remote)',
    period: 'May 2025 - Jul 2025',
    type: 'Research Internship',
    badge: 'Real-Time Speech AI & LLMs',
    metric: 'Sub-second Streaming',
    summary:
      'Built end-to-end classroom intelligence systems translating live spoken lectures into real-time interactive audience polls.',
    achievements: [
      'Engineered a real-time MERN academic polling platform with responsive frontend workflows and low-latency WebSocket state synchronization.',
      'Developed a 2-stage AI speech-to-poll pipeline (Whisper transcription -> LLM generation) converting live classroom speech into contextual poll questions in real time.',
      'Gained hands-on research and experimentation experience with RAG pipelines, Ollama, LangChain agents, and prompt engineering.',
      'Structured modular workspaces inside a Turborepo monorepo paired with MongoDB persistence and live presenter controls.'
    ],
    skills: ['MERN Stack', 'Whisper AI', 'LangChain Agents', 'RAG Pipelines', 'Ollama', 'WebSockets', 'Turborepo']
  }
];

export const leadershipExperience: ExperienceItem[] = [
  {
    title: 'Class Representative (Academic Leadership)',
    company: 'VVIT CSE Department',
    location: 'Guntur, India',
    period: 'Nov 2023 – Apr 2026',
    type: 'Academic Leadership',
    badge: 'Conferred Dec 31, 2024',
    metric: 'Best CR Award',
    summary:
      'Serving as the primary academic liaison between student engineers and departmental faculty, enhancing the overall learning environment.',
    achievements: [
      'Conferred the Best Class Representative Award, presented formally by the College Principal (December 31, 2024)',
      'Facilitating seamless communication between students and faculty, addressing concerns, and coordinating academic activities to enhance the learning experience.',
      'Coordinating curriculum feedback, academic schedule updates, and student welfare initiatives across engineering batches.',
      'Representing student interests in departmental academic councils and technical review sessions.'
    ],
    skills: ['Academic Coordination', 'Faculty-Student Liaison', 'Student Welfare', 'Crisis Resolution']
  },
  {
    title: 'ACM Officer & Technical Lead (Spardha 2k24)',
    company: 'VVIT ACM Student Chapter',
    location: 'Guntur, India',
    period: 'Apr 2024 – Apr 2025',
    type: 'Technical Leadership',
    badge: 'Spardha 2k24 Lead',
    metric: '6.5K+ Participants • 20 Officers / 150 Volunteers',
    summary:
      'Led technical problem curation, competitive programming challenges, and logistical execution for major university fests.',
    achievements: [
      'Directed technical contest operations for Spardha 2k24 (flagship university fest with 6,500+ participants managed by 20 officers and 150 volunteers).',
      'Authored the toughest competitive programming problem statements and automated evaluation rubrics for Spardha 2k24.',
      'Managed cross-functional student teams, event schedules, and structured event communication flows using Microsoft Suite and Google Workspace tools.',
      'Orchestrated hackathons, code sprints, and technical workshops to foster competitive programming culture on campus.'
    ],
    skills: ['Technical Problem Design', 'Event Operations', 'Volunteer Management', 'Automated Rubrics']
  },
  {
    title: 'IIC Volunteer (Innovation & Outreach)',
    company: "Institution's Innovation Council (IIC - MHRD / VVIT)",
    location: 'Guntur, India',
    period: 'Nov 2023 – Apr 2026',
    type: 'Institutional Innovation',
    badge: 'MHRD Innovation Cell',
    metric: 'Campus Ecosystem & Incubation',
    summary:
      'Driving student engagement in innovation, organizing technical initiatives, and bridging academia with startup incubation ecosystems.',
    achievements: [
      'Designed and delivered high-impact hackathons, webinars, and guest lectures, driving student engagement in innovation while managing outreach, coordination, and on-ground execution.',
      'Represented the council on incubation visits to different institutes and universities, interacting with startup founders and exploring real-world projects, bringing those insights back to strengthen the entrepreneurship ecosystem on campus.',
      'Collaborated with student founders and faculty mentors to facilitate prototype development, design-thinking workshops, and startup ideation sprints.'
    ],
    skills: ['Hackathon Organizing', 'Incubation Outreach', 'Startup Ecosystem', 'Guest Lecture Curation']
  },
  {
    title: 'Foreign Language Club Coordinator',
    company: 'University Innovation Fellows / VVIT Foreign Language Club',
    location: 'Guntur, India',
    period: 'Oct 2023 – Apr 2026',
    type: 'Cultural Leadership',
    badge: 'UIF & Cultural Exchange',
    metric: 'Multilingual Community',
    summary:
      'Leading cultural exchange, multilingual learning, and inclusive student peer-mentoring programs.',
    achievements: [
      'Organized and led engaging language practice sessions, games, and cultural activities to help students explore Japanese, Korean, French, and other foreign languages.',
      'Mentored new members and coordinated a team of volunteer tutors, fostering an inclusive, collaborative environment for language enthusiasts at VVIT.',
      'Facilitated cross-cultural understanding, linguistic workshops, and international career readiness sessions.'
    ],
    skills: ['Multilingual Education', 'Community Building', 'Peer Mentoring', 'Cultural Exchange']
  }
];

export const mentorLearnings: MentorLearningItem[] = [
  {
    mentorName: 'Prof. C. Pandu Rangan',
    mentorRole: 'Pioneering Theoretical Computer Scientist & Former Head of CSE, IIT Madras',
    program: 'Advanced DSA Master Class & Algorithmic Mentorship',
    institution: 'IIT Madras (Online Master Series)',
    period: 'May 2025 – July 2025',
    hours: '135+ Hours • 45 Consecutive Days',
    badge: 'Mastery Under Legend',
    summary:
      'Intensive 135+ hour masterclass in advanced algorithm design, computational complexity, and mathematical problem-solving under legendary IIT Madras Professor C. Pandu Rangan.',
    coreLearnings: [
      'Completed 45 consecutive days of daily 3-hour rigorous training in graph algorithms, advanced dynamic programming, flow networks, and NP-completeness.',
      'Studied directly under a pioneering Indian computer scientist with decades of theoretical computer science research and world-renowned contributions to algorithms.',
      'Applied advanced algorithmic patterns, space-time invariant analysis, and mathematical proofs to competitive programming and high-throughput system design.',
      'Deepened mastery in network flows, bipartite matching, amortized complexity analysis, string algorithms, and combinatorial optimization.'
    ],
    keyPhilosophy:
      '"Mastery is not about memorizing code solutions - it is about deconstructing complex, intractable problems into provable invariants and first-principles mathematical structures."',
    tags: ['Graph Theory', 'Dynamic Programming', 'Flow Networks', 'Complexity Proofs', 'Theoretical CS', 'Optimization']
  }
];

export const experience: ExperienceItem[] = [
  ...workExperience,
  ...leadershipExperience
];

export interface HackathonItem {
  id: string;
  title: string;
  badge: string;
  period: string;
  location: string;
  role: string;
  highlight: string;
  description: string;
  stats?: { label: string; val: string }[];
  images: string[];
}

export const hackathons: HackathonItem[] = [
  {
    id: 'google-agentic',
    title: 'Google Cloud Agentic AI Hackathon',
    badge: 'Grand Finalist (Top Finalist / 57,000+ Participants)',
    period: 'Nov 2025',
    location: 'Bengaluru, India',
    role: 'Lead Architect & Agent Engineer',
    highlight: 'Guinness World Record Hackathon Event',
    description:
      'Engineered an enterprise agentic workflow orchestrating automated multimodal analysis, real-time code verification, and grounded synthesis, competing among 57,000+ developers globally in a Guinness World Record setting event.',
    stats: [
      { label: 'Participants', val: '57K+' },
      { label: 'Standing', val: 'Grand Finalist' },
      { label: 'Platform', val: 'Google Cloud' }
    ],
    images: [
      getAsset('/media/hackathons/google-agentic/01.webp'),
      getAsset('/media/hackathons/google-agentic/02.webp'),
      getAsset('/media/hackathons/google-agentic/03.webp'),
      getAsset('/media/hackathons/google-agentic/04.webp'),
      getAsset('/media/hackathons/google-agentic/05.webp'),
      getAsset('/media/hackathons/google-agentic/06.webp'),
      getAsset('/media/hackathons/google-agentic/07.webp'),
      getAsset('/media/hackathons/google-agentic/08.webp')
    ]
  },
  {
    id: 'nasa-space-apps',
    title: 'NASA Space Apps Challenge 2025',
    badge: 'Global Problem Solver & Bioscience Lead',
    period: 'Oct 2025',
    location: 'Global',
    role: 'Lead AI Systems Engineer',
    highlight: 'Deep Space Radiation & Biology AI',
    description:
      'Architected Project Chimera: a 5-agent research orchestration prototype (Librarian, Cartographer, Analyst, Communicator, Orchestrator) using FastAPI, LangChain, Google Gemini, Neo4j, and React / Streamlit to synthesize consensus, contradictions, and research gaps across 607 space biology publications.',
    stats: [
      { label: 'Challenge', val: 'NASA Global' },
      { label: 'Architecture', val: '5-Agent Graph' },
      { label: 'Domain', val: 'Space Biology' }
    ],
    images: [
      getAsset('/media/hackathons/nasa-space-apps/01.webp'),
      getAsset('/media/hackathons/nasa-space-apps/02.webp'),
      getAsset('/media/hackathons/nasa-space-apps/03.webp'),
      getAsset('/media/hackathons/nasa-space-apps/04.webp'),
      getAsset('/media/hackathons/nasa-space-apps/05.webp'),
      getAsset('/media/hackathons/nasa-space-apps/06.webp')
    ]
  },
  {
    id: 'anveeshana',
    title: 'Anveeshana National Science & Engineering Fair',
    badge: 'National Project Demonstrator & Lead Presenter',
    period: 'Jan 2025',
    location: 'Hyderabad, India',
    role: 'Lead Project Demonstrator',
    highlight: 'National Science & Engineering Innovation',
    description:
      'Demonstrated high-impact engineering solutions and represented institutional innovations before expert juries at the prestigious Anveeshana National Fair.',
    stats: [
      { label: 'Scope', val: 'National Level' },
      { label: 'Category', val: 'Engineering Fair' },
      { label: 'Role', val: 'Lead Presenter' }
    ],
    images: [
      getAsset('/media/hackathons/anveeshana/01.webp'),
      getAsset('/media/hackathons/anveeshana/02.webp'),
      getAsset('/media/hackathons/anveeshana/03.webp'),
      getAsset('/media/hackathons/anveeshana/04.webp'),
      getAsset('/media/hackathons/anveeshana/05.webp')
    ]
  },
  {
    id: 'design-venture',
    title: 'Design Venture Hackathon 2024',
    badge: 'Design Innovation Lead & Product Architect',
    period: 'Aug 2024',
    location: 'Andhra Pradesh, India',
    role: 'Product Designer & UI Engineer',
    highlight: 'Design Thinking & Rapid Prototyping',
    description:
      'Engineered end-to-end interactive prototypes focusing on user accessibility, human-computer interaction, and high-fidelity product workflows.',
    stats: [
      { label: 'Focus', val: 'Design Thinking' },
      { label: 'Execution', val: '36h Sprint' },
      { label: 'Outcome', val: 'Functional Prototype' }
    ],
    images: [
      getAsset('/media/hackathons/design-venture/01.webp'),
      getAsset('/media/hackathons/design-venture/02.webp'),
      getAsset('/media/hackathons/design-venture/03.webp'),
      getAsset('/media/hackathons/design-venture/04.webp')
    ]
  }
];

export const certifications = [
  {
    name: 'Google Cloud Data Analytics Professional',
    issuer: 'Google',
    year: '2025',
    level: 'Professional',
    link: 'https://www.credly.com/badges/edd1de30-cf84-4b83-b88f-99268fddf9d9'
  },
  {
    name: 'AWS Academy Cloud Architect',
    issuer: 'Amazon Web Services',
    year: '2024',
    level: 'Professional',
    link: 'https://www.credly.com/badges/363b4966-c4d1-480f-b6c2-ce71b9c7ddf5/print'
  },
  {
    name: 'Cloud Computing (Top 5% in India)',
    issuer: 'NPTEL & IIT Kharagpur',
    year: '2024',
    level: 'Elite Silver',
    link: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24CS118S105580332703877751'
  },
  {
    name: 'Prompt Engineering & Programming with OpenAI',
    issuer: 'Columbia University (COLUMBIA+)',
    year: '2025',
    level: 'Professional',
    link: 'https://badges.plus.columbia.edu/47239b1d-d790-4f49-9901-e6a156f8237b#acc.PzibpMqd'
  },
  {
    name: 'Blockchain Applications',
    issuer: 'NPTEL & IIT Kharagpur',
    year: '2025',
    level: 'Elite',
    link: 'https://internalapp.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS08S64600226504209712'
  },
  {
    name: 'Gemini Certified University Student',
    issuer: 'Google Gemini',
    year: '2025',
    level: 'Specialized',
    link: 'https://edu.google.accredible.com/8e15cc88-d0f9-4c85-9731-a31a5e3d5046?key=e2dddbc1aef97b03143d482fbf92d9a076c578b7e6697c08ada84d7f711b77cf'
  },
  {
    name: 'Japanese Language Culture I',
    issuer: 'NPTEL & IIT Kanpur',
    year: '2023',
    level: 'Elite Silver',
    link: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL23HS120S63630138820060960'
  },
  {
    name: 'Japanese Language Culture II',
    issuer: 'NPTEL & IIT Kanpur',
    year: '2023',
    level: 'Elite Silver',
    link: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL23HS123S83630100020060960'
  },
  {
    name: 'Business Japanese & Business Manner (Top 5 in India)',
    issuer: 'NPTEL & IIT Madras',
    year: '2024',
    level: 'Elite Silver',
    link: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24HS99S43580042202624814'
  },
  {
    name: 'Data Analytics with Python',
    issuer: 'NPTEL & IIT Roorkee',
    year: '2025',
    level: 'Elite Silver',
    link: 'https://internalapp.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS17S124600250504209712'
  },
  {
    name: 'Programming in Java',
    issuer: 'NPTEL & IIT Kharagpur',
    year: '2024',
    level: 'Elite',
    link: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24CS43S105630491630362764'
  },
  {
    name: 'Frontend Development',
    issuer: 'Great Learning',
    year: '2024',
    level: 'Professional',
    link: 'https://www.mygreatlearning.com/certificate/FRRTXWFA'
  },
  {
    name: 'Foundations of User Experience (UX) Design',
    issuer: 'Google (Coursera)',
    year: '2024',
    level: 'Professional',
    link: 'https://www.coursera.org/account/accomplishments/verify/SROBW748L210'
  },
  {
    name: 'English for Career Development',
    issuer: 'University of Pennsylvania',
    year: '2025',
    level: 'Professional',
    link: 'https://www.coursera.org/account/accomplishments/verify/5KRVHCUAWT4O'
  },
  {
    name: 'Responsible & Safe AI Systems',
    issuer: 'NPTEL',
    year: '2025',
    level: 'NPTEL Certified',
    link: 'https://onlinecourses.nptel.ac.in/'
  },
  {
    name: 'International B2B Marketing',
    issuer: 'Coursera',
    year: '2025',
    level: 'Professional',
    link: 'https://coursera.org/verify/507ECO233YVY'
  }
];

export const skills = {
  'Agentic Systems & AI': [
    'LangGraph & Multi-Agent Swarms',
    'GraphRAG & Semantic Knowledge Graphs',
    'FastAPI & Pydantic Validation',
    'Hybrid Dense + Sparse BM25 & RRF Retrieval',
    'OpenAI Whisper & Streaming Audio AI',
    'Autonomous Self-Correction & RL Loops',
    'Local LLMs (Ollama, HuggingFace)'
  ],
  'Full-Stack Architecture': [
    'Next.js 15 (App Router, SSR/SSG) & React 19',
    'TypeScript & Web Workers / Streams',
    'Shopify Liquid, Hydrogen & Storefront APIs',
    'Turborepo Monorepo Architecture',
    'WebSockets & Real-time Event Loops',
    'Python Static Analysis & Code Safety (PySan / libcst)',
    'TanStack Query & State Architecture',
    'Vanilla CSS System & Glassmorphism'
  ],
  'Cloud, DevOps & Data': [
    'AWS (EC2)',
    'Google Cloud Platform (GCP & Vertex AI)',
    'PostgreSQL, MongoDB & SQLite',
    'Redis (Caching, Rate Limiting & Queues)',
    'BullMQ Background Jobs & Retry Design',
    'Render Deployment & PostgreSQL Operations',
    'CI/CD Pipelines & GitHub Actions',
    'Vercel Edge Network & Serverless',
    'Core Web Vitals (CWV) & LCP Optimization'
  ],
  'Languages & Methodologies': [
    'Python & TypeScript / JavaScript',
    'Java & C',
    'SQL, Bash & Shell Scripting',
    'Kaizen Incremental Engineering',
    'RESTful & GraphQL API Standards',
    'Git Version Control & PR Workflows',
    'System Design & Technical Architecture',
    'Engineering Leadership & Code Review',
    'Production Reliability & LLM Cost Optimization'
  ]
};
