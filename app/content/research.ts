export type VerificationStatus = 'PROPOSED' | 'IN PROGRESS' | 'EXPLORATORY';

export interface ResearchObjective {
  id: string;
  title: string;
  description: string;
  status: VerificationStatus;
}

export interface ConnectomeDatasetRef {
  name: string;
  organism: string;
  scale: string;
  consortium: string;
  relevance: string;
  statusNote: string;
  url: string;
}

export interface RoadmapMilestone {
  phase: string;
  title: string;
  status: VerificationStatus;
  deliverable: string;
}

export interface ResearchReference {
  authors: string;
  year: string;
  title: string;
  venue: string;
  roleInLab: string;
  url?: string;
}

export interface ExperimentLogEntry {
  id: string;
  date: string;
  title: string;
  hypothesis: string;
  status: VerificationStatus;
  observation: string;
  relatedJournalSlug?: string;
}

export const activeResearchProgram = {
  title: 'Self-Healing, Reproducible Circuit Analysis for Versioned Connectomes',
  subtitle:
    'Bridging fault-tolerant software systems and computational neuroscience toward long-horizon structural circuit reproducibility and ethical digital memory.',
  tag: 'ACTIVE RESEARCH DIRECTION · DIGITAL IMMORTALITY MISSION',
  disclaimer:
    'Scientific rigor notice: Work below distinguishes exploratory prototypes from open hypotheses. Neither digital immortality nor consciousness transfer is achieved or claimed here; this lab investigates computational foundations for long-lived, verifiable neural and personal-memory abstractions.',
  scientificBackground: [
    'Modern volume electron microscopy (EM) and automated segmentation have crossed a watershed threshold - from millimeter-scale mammalian cortex reconstructions (MICrONS, H01) to whole-brain synaptic wiring diagrams in Drosophila melanogaster (FlyWire).',
    'Crucially, connectomes are not static files. Human proofreading communities and automated redetection runs continuously split merged neurites, merge fragmented branches, and update synapse tables across numbered releases (for example, materialization snapshots and versioned proofread releases).',
    'In neuroscience and computational biology labs, downstream circuit analyses - motif counts, hub centrality tables, inhibitory/excitatory balance checks, and biophysical sub-circuit exports - are still largely written as fragile scripts bound to one release snapshot. When the connectome advances a version, scripts either crash on changed root IDs or, worse, silently report stale statistics without provenance diffs.'
  ],
  researchProblem:
    'How can multi-stage connectome circuit analysis workflows become version-aware, deterministically reproducible, and selectively self-healing - so structural proofreading edits trigger localized invariant checks, schema repair, and partial DAG recomputation instead of silent scientific drift or expensive full-pipeline restarts?',
  objectives: [
    {
      id: 'RO-01',
      title: 'Content-Addressed Connectome Snapshot & Diff Layer',
      description:
        'Represent connectome releases as immutable graph snapshots with deterministic root-ID lineage diffs (splits, merges, synapse deltas) so every downstream metric carries cryptographic version provenance.',
      status: 'IN PROGRESS'
    },
    {
      id: 'RO-02',
      title: 'Contract-Guarded Circuit Analysis DAGs',
      description:
        'Express motif extraction, pathway traversal, and cell-type aggregation as typed DAG stages carrying explicit pre/post numerical invariants (degree conservation, neurotransmitter sign bounds).',
      status: 'PROPOSED'
    },
    {
      id: 'RO-03',
      title: 'Bounded Self-Healing Pipeline Remediation',
      description:
        'Adapt AST fault-localization and sandboxed rollback gates (explored earlier in Project Phoenix) so broken analysis operators across connectome schema shifts can propose, test, and verify localized repairs without mutating ground-truth data.',
      status: 'PROPOSED'
    },
    {
      id: 'RO-04',
      title: 'Connection to Lifelong Digital Immortality & Personal Archives',
      description:
        'Contrast biological structural connectomics with personal semantic memory graphs (explored in Know Your Parents): establishing formal boundaries between high-integrity memory substrates, reproducible cognitive abstractions, and subjective consciousness.',
      status: 'EXPLORATORY'
    }
  ] as ResearchObjective[],
  methodology: [
    {
      step: '01',
      stage: 'Versioned Graph Snapshot & Lineage Diff',
      detail:
        'Index edge-list deltas between release v_t and v_{t+1} (split/merge lineage logs + synapse confidence thresholds) before executing any analysis node.'
    },
    {
      step: '02',
      stage: 'Selective Subgraph Invalidation',
      detail:
        'Determine which analysis stages intersect modified neuron root IDs or annotation taxonomies, isolating unchanged subgraphs for deterministic cache reuse.'
    },
    {
      step: '03',
      stage: 'Sandbox-Gated Repair & Verification',
      detail:
        'When a schema or operator error occurs under a new release, run bounded adapter synthesis inside an isolated validation sandbox against invariant assertions; never promote unverified outputs.'
    },
    {
      step: '04',
      stage: 'Provenance-Sealed Reproducibility Bundle',
      detail:
        'Emit an immutable experiment artifact recording dataset release hash, operator AST hash, statistical assertions, and falsification notes.'
    }
  ],
  datasets: [
    {
      name: 'FlyWire Whole-Brain Drosophila Connectome',
      organism: 'Drosophila melanogaster (Adult Female Whole Brain)',
      scale: '~140,000 neurons · 50M+ chemical synapses',
      consortium: 'FlyWire Consortium / Princeton Neuroscience (Dorkenwald et al., Nature 2024)',
      relevance:
        'Primary open-access benchmark for studying community proofreading versions, root-ID lineage evolution, and whole-brain circuit motif stability across materialization snapshots.',
      statusNote: 'Public external dataset (read/reference target)',
      url: 'https://codex.flywire.ai/'
    },
    {
      name: 'H01 Human Temporal Cortex Reconstruction',
      organism: 'Homo sapiens (Temporal Cortex, 1 mm³ Fragment)',
      scale: '1.4 PB EM · ~57,000 cells · ~150M synapses',
      consortium: 'Harvard Lichtman Lab & Google Research (Shapson-Coe et al., Science 2024)',
      relevance:
        'High-density human cortical structural reference demonstrating ultra-scale storage, multi-synaptic rare connections, and schema demands at petabyte scale.',
      statusNote: 'Public external dataset (reference target)',
      url: 'https://h01-release.storage.googleapis.com/landing.html'
    },
    {
      name: 'MICrONS Cortical mm³ Connectome',
      organism: 'Mus musculus (Visual Cortex)',
      scale: 'Sub-cellular EM + matched functional two-photon calcium imaging',
      consortium: 'Allen Institute, Baylor College of Medicine & Princeton University',
      relevance:
        'Ideal testbed for cross-version stability between anatomical wiring edits and downstream functional circuit hypotheses.',
      statusNote: 'Public external dataset (reference target)',
      url: 'https://www.microns-explorer.org/'
    }
  ] as ConnectomeDatasetRef[],
  roadmap: [
    {
      phase: 'Phase I · Literature & Lineage Formalism',
      title: 'Formalize version-delta taxonomy & invariant suites over FlyWire release schemas',
      status: 'IN PROGRESS',
      deliverable: 'Reproducible schema diff specification & failure-mode catalog'
    },
    {
      phase: 'Phase II · Proof-of-Concept DAG Runner',
      title: 'Build deterministic Python/NetworkX subgraph invalidation & provenance hash engine',
      status: 'PROPOSED',
      deliverable: 'Open-source CLI & reproducible benchmark notebooks on public subgraphs'
    },
    {
      phase: 'Phase III · Bounded Self-Healing Operator Gate',
      title: 'Integrate Project Phoenix-style AST operator adaptation with strict falsification gates',
      status: 'PROPOSED',
      deliverable: 'Controlled stress-test across simulated & real materialization breaks'
    },
    {
      phase: 'Phase IV · Cognitive & Memory Continuity Bridge',
      title: 'Document shared formalisms between structural circuit stability and ethical personal memory graphs',
      status: 'EXPLORATORY',
      deliverable: 'Open research monograph on Digital Immortality limits & substrate ethics'
    }
  ] as RoadmapMilestone[],
  openQuestions: [
    'When automated proofreading merges or splits an axonal arbor, where should a pipeline refuse automatic repair and mandate human neurobiologist review?',
    'How much apparent motif variation in early connectome studies reflects proofreading completeness bias rather than genuine biological wiring diversity?',
    'Why static structural connectomes remain fundamentally incomplete models of dynamic brain states (missing neuromodulators, synaptic strength plasticity, glia, and metabolic state) - and why confusing static graphs with subjective consciousness is scientifically unsound.',
    'What cryptographic consent, revocation, and longevity standards must exist before personal memory archives are built to outlive their authors?'
  ],
  references: [
    {
      authors: 'Dorkenwald, S., Matsliah, A., Yu, S.C., McKellar, C. et al. (FlyWire Consortium)',
      year: '2024',
      title: 'Neuronal wiring diagram of an adult brain',
      venue: 'Nature',
      roleInLab: 'Primary open whole-brain versioned connectome benchmark.'
    },
    {
      authors: 'Shapson-Coe, A., Januszewski, M., Berger, D.R., Pope, A., Wu, Y., Blakely, T., Lichtman, J.W. et al.',
      year: '2024',
      title: 'A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution',
      venue: 'Science',
      roleInLab: 'Reference baseline for petabyte-scale human cortical structure & multi-synaptic motifs.'
    },
    {
      authors: 'MICrONS Consortium (Bae, J.A., Baptiste, M., Bishop, C.A., Bodor, A.L. et al.)',
      year: '2021 / Ongoing',
      title: 'Functional connectomics spanning multiple areas of mouse visual cortex',
      venue: 'Allen Institute / bioRxiv / Nature Package',
      roleInLab: 'Motivation for co-versioning anatomical edits alongside functional physiological models.'
    },
    {
      authors: 'Bell, G., Gemmell, J.',
      year: '2009',
      title: 'Total Recall: How the E-Memory Revolution Will Change Everything (MyLifeBits)',
      venue: 'Dutton / Microsoft Research',
      roleInLab: 'Early systems lineage for personal lifelong multimodal capture.'
    },
    {
      authors: 'Rothblatt, M.',
      year: '2014',
      title: 'Virtually Human: The Promise - and the Peril - of Digital Immortality',
      venue: 'St. Martin’s Press',
      roleInLab: 'Philosophical & ethical framing on mindfiles, consent, and identity.'
    }
  ] as ResearchReference[],
  experimentLogs: [
    {
      id: 'EXP-003',
      date: '2026-12-18',
      title: 'Taxonomy of Analysis Breakages Across Connectome Materialization Deltas',
      hypothesis:
        'Structural splits and merges across public connectome snapshots invalidate cell-type lookup joins silently before raising explicit runtime exceptions.',
      status: 'IN PROGRESS',
      observation:
        'Drafted invariance checklist comparing hard schema crashes vs silent motif count shifts under split/merge root-ID remapping; benchmark runner spec in design.',
      relatedJournalSlug: 'why-versioned-connectomes-break-circuit-pipelines'
    },
    {
      id: 'EXP-002',
      date: '2026-11-24',
      title: 'Bounded AST Remediation Safety Envelope (Carry-over from Project Phoenix)',
      hypothesis:
        'Unconstrained LLM hot-patching introduces regressions unless gated by deterministic property invariants and isolated rollback.',
      status: 'EXPLORATORY',
      observation:
        'Evaluated AST repair failure modes in prototype software harnesses; confirmed patch localization + pre-post assertion gates are mandatory before applying self-healing to scientific pipelines.',
      relatedJournalSlug: 'postmortem-why-self-healing-ast-needs-sandbox-gates'
    },
    {
      id: 'EXP-001',
      date: '2026-04-12',
      title: 'Citation-Locked GraphRAG Over Oral History Archives (Know Your Parents)',
      hypothesis:
        'Pairing NetworkX relational distances with strict refusal filters eliminates fabricated family facts without cloud telemetry.',
      status: 'EXPLORATORY',
      observation:
        'Local-first prototype validated structured refusal boundaries on out-of-scope sensitive queries while preserving direct verbatim transcript provenance.',
      relatedJournalSlug: 'graphrag-citation-guardrails-personal-memory-archives'
    }
  ] as ExperimentLogEntry[]
};

export type JournalCategory =
  | 'Research Note'
  | 'Systems Engineering'
  | 'Applied AI'
  | 'Failure & Lessons';

export interface JournalSectionBlock {
  heading: string;
  paragraphs: string[];
}

export interface JournalEntry {
  slug: string;
  title: string;
  category: JournalCategory;
  publishedAt: string;
  readingTime: string;
  summary: string;
  tags: string[];
  relatedProjectSlugs: string[];
  takeaways: string[];
  sections: JournalSectionBlock[];
}

export const journalEntries: JournalEntry[] = [
  {
    slug: 'why-versioned-connectomes-break-circuit-pipelines',
    title: 'Why Versioned Connectomes Break Reproducible Circuit Analysis Pipelines',
    category: 'Research Note',
    publishedAt: '2026-12-18',
    readingTime: '6 min read',
    summary:
      'Large EM connectomes change across proofreading releases. Without content-addressed lineage diffs and contract invariants, downstream circuit analyses fail silently.',
    tags: ['Connectomics', 'Reproducibility', 'Self-Healing Systems', 'Graph Versioning'],
    relatedProjectSlugs: ['project-phoenix', 'project-chimera', 'know-your-parents'],
    takeaways: [
      'A connectome release is a mutable evolutionary snapshot - splits, merges, and synapse updates rewrite root IDs continuously.',
      'Silent scientific drift (stale IDs dropping quietly in joins) is more dangerous than an explicit runtime exception.',
      'Combining content-addressed snapshot lineage with invariant-gated DAG repair turns brittle scripts into auditable science.'
    ],
    sections: [
      {
        heading: '1. Connectomes Are Living Datasets, Not Static PDFs',
        paragraphs: [
          'The landmark releases of FlyWire, MICrONS, and H01 demonstrated that automated EM segmentation plus human proofreading can map tens of thousands of neurons and tens of millions of synapses. Yet the first published release of any connectome is rarely the final truth: proofreading teams keep refining truncated arbors, separating false merges, and revising cell-type annotations.',
          'For downstream computational neuroscientists, that creates an awkward engineering problem. Analysis scripts written against release N break or - much worse - silently drop updated neurons when executed against release N+1.'
        ]
      },
      {
        heading: '2. Why Naive Scripts Either Crash or Drift Silently',
        paragraphs: [
          'Hardcoded neuron root IDs behave like unversioned primary keys in an unstable database. If an inner join filters out deprecated IDs without warning, summary distributions of hub degree or motif prevalence shift without throwing any error.',
          'My active research direction explores separating an immutable, diff-aware Connectome Snapshot Layer from typed analysis operators carrying explicit conservation and sanity invariants.'
        ]
      },
      {
        heading: '3. Bringing Self-Healing Verification Into Scientific DAGs',
        paragraphs: [
          'In earlier prototype work on Project Phoenix, we saw that unbounded AI patching is unsafe - yet localized AST adaptation gated by strict test invariants works well when schema assumptions shift. Applying that principle carefully to versioned connectome workflows offers a pragmatic path: localize breakage to affected subgraphs, resolve lineage IDs transparently, and refuse promotion unless scientific assertions pass.'
        ]
      }
    ]
  },
  {
    slug: 'idempotency-bullmq-llm-cost-control-production-pipelines',
    title: 'Idempotency, BullMQ & LLM Budget Discipline in Distributed Discovery Pipelines',
    category: 'Systems Engineering',
    publishedAt: '2026-11-29',
    readingTime: '5 min read',
    summary:
      'Architectural lessons from running high-volume asynchronous ingestion, deterministic eligibility screening, and structured document synthesis on PostgreSQL, Redis, and BullMQ.',
    tags: ['Distributed Systems', 'BullMQ', 'PostgreSQL', 'Redis', 'LLM Engineering'],
    relatedProjectSlugs: ['jaithraya'],
    takeaways: [
      'Filter noisily and deterministically before paying for a single LLM token.',
      'Canonical deduplication keys in PostgreSQL + Redis prevent duplicate worker storms across overlapping scrape runs.',
      'Strict JSON schema validation and bounded retries isolate flaky upstream model latency from user-facing UX.'
    ],
    sections: [
      {
        heading: '1. Never Put Unfiltered Firehoses Straight Into an LLM',
        paragraphs: [
          'When engineering a production career discovery platform, raw job feeds contain duplicates, expired posts, mismatched visa eligibility, and inconsistent formatting. Routing every raw record straight into generative inference wastes budget and degrades candidate trust.',
          'At Jaithraya, placing deterministic normalization, canonical deduplication, and explicit eligibility rules upstream of semantic evaluation keeps expensive reasoning reserved for genuinely viable matches.'
        ]
      },
      {
        heading: '2. Why Boring Queue Primitives Win in Early Production',
        paragraphs: [
          'PostgreSQL paired with Redis and BullMQ gives small founding engineering teams inspectable state transitions, dead-letter visibility, concurrency caps, and idempotent job keys without black-box orchestration lock-in.',
          'Every pipeline run becomes measurable: how many items entered, how many duplicates dropped, what passed structural gates, and where downstream generation succeeded or failed.'
        ]
      }
    ]
  },
  {
    slug: 'graphrag-citation-guardrails-personal-memory-archives',
    title: 'GraphRAG & Citation Guardrails for Ethical Personal Memory Archives',
    category: 'Applied AI',
    publishedAt: '2026-10-14',
    readingTime: '5 min read',
    summary:
      'Lessons from Know Your Parents: why personal memory systems require immutable source provenance, relational graph distance, and explicit refusal boundaries instead of persona roleplay.',
    tags: ['GraphRAG', 'Memory Systems', 'Digital Immortality', 'Privacy'],
    relatedProjectSlugs: ['know-your-parents'],
    takeaways: [
      'Fine-tuning biographical facts directly into LLM weights destroys consent revocability and encourages hallucinated memories.',
      'Combining NetworkX relational hops with timestamped oral-recording hashes keeps answers verifiable.',
      'Honesty about what memory archives cannot do - simulating biological consciousness - keeps the engineering ethically grounded.'
    ],
    sections: [
      {
        heading: '1. Memories Belong in Auditable Graphs, Not Opaque Weights',
        paragraphs: [
          'If someone entrusts their family history, voice recordings, and life milestones to software, they deserve the right to inspect exact quotes, trace dates, and delete records cleanly. Baking memories into model weights violates both transparency and consent.',
          'In Know Your Parents, separating local faster-whisper transcription and OCR ingestion from a NetworkX + ChromaDB GraphRAG index guarantees every answer cites an exact primary snippet.'
        ]
      },
      {
        heading: '2. Respecting Privacy Boundaries & Philosophical Limits',
        paragraphs: [
          'Good retrieval is only half the system; explicit refusal rules blocking private credentials, financial details, or speculative fabrication matter just as much. Equally important is intellectual honesty: building enduring memory preservation infrastructure is deeply worthwhile without ever pretending an archive possesses conscious experience.'
        ]
      }
    ]
  },
  {
    slug: 'postmortem-why-self-healing-ast-needs-sandbox-gates',
    title: 'Failure Note: Why Unbounded AST Hot-Patching Fails Without Sandbox Gates',
    category: 'Failure & Lessons',
    publishedAt: '2026-08-22',
    readingTime: '4 min read',
    summary:
      'Engineering postmortem from Project Phoenix on why syntactic patch plausibility is a trap - and how isolated Docker sandboxes and rollback invariants became mandatory.',
    tags: ['Self-Healing', 'AST', 'Failure Postmortem', 'Verification'],
    relatedProjectSlugs: ['project-phoenix'],
    takeaways: [
      'LLMs frequently patch a stack trace by swallowing or altering surrounding invariants unless constrained.',
      'Static syntax checks pass many subtle semantic regressions.',
      'Restricting patch blast radius + gating promotion behind isolated test harnesses turns dangerous magic into inspectable recovery.'
    ],
    sections: [
      {
        heading: '1. What Went Wrong in Early Repair Prototypes',
        paragraphs: [
          'Early iterations of Project Phoenix attempted to repair uncaught runtime exceptions directly from stack traces and source context. While small syntax and null-guard errors patched cleanly, broader refactors occasionally bypassed business checks simply to stop the immediate crash.',
          'In an unattended runtime, silencing an assertion is far worse than failing loudly.'
        ]
      },
      {
        heading: '2. The Architectural Fix: Narrow Blast Radius + Mandatory Rollback',
        paragraphs: [
          'Introducing deterministic sandbox verification before any hot-swap, alongside explicit diff size caps and audit logging, reframed self-healing as bounded remediation - a lesson I am now extending carefully to scientific data pipelines in versioned connectomics.'
        ]
      }
    ]
  },
  {
    slug: 'five-stage-hybrid-retrieval-classical-biomedical-corpora',
    title: 'Hybrid Dense + BM25 + RRF Retrieval Across Classical & Biomedical Corpora',
    category: 'Applied AI',
    publishedAt: '2026-06-19',
    readingTime: '5 min read',
    summary:
      'Comparing lessons across Project Chimera (space biology) and Kerala Ayurveda RAG (classical treatises): why exact nomenclature breaks pure vector embeddings.',
    tags: ['Information Retrieval', 'BM25', 'Reciprocal Rank Fusion', 'RAG'],
    relatedProjectSlugs: ['project-chimera', 'ayurveda-rag-api'],
    takeaways: [
      'Exact gene names (`SOD2`), Sanskrit herb compounds, and classical chapter markers defeat pure dense embedding retrieval.',
      'Reciprocal Rank Fusion merges sparse BM25 precision with semantic recall reliably with zero extra tuning fragility.',
      'Pre-synthesis cleanup of OCR artifacts improves downstream citation accuracy substantially.'
    ],
    sections: [
      {
        heading: '1. Where Pure Dense Vector Search Breaks Down',
        paragraphs: [
          'Across both NASA OSDR space-biology literature (Project Chimera) and 35+ classical Ayurvedic treatises (Kerala Ayurveda RAG), rare domain tokens carry decisive meaning. Semantic embeddings flatten subtle spelling distinctions between related formulations or gene isoforms.',
          'Pairing sparse BM25 lexical scoring with dense vectors via Reciprocal Rank Fusion consistently surfaced exact technical passages without sacrificing natural-language query flexibility.'
        ]
      },
      {
        heading: '2. Cleaning Context Before It Reaches the Prompt',
        paragraphs: [
          'Scanned treatises bring volume headers, OCR noise, and publisher footers inside chunks. Stripping structural noise right before prompt assembly boosted citation signal-to-noise cleanly while lowering unnecessary context tokens.'
        ]
      }
    ]
  }
];

export const JOURNAL_CATEGORIES: ('All' | JournalCategory)[] = [
  'All',
  'Research Note',
  'Systems Engineering',
  'Applied AI',
  'Failure & Lessons'
];

export function getJournalEntryBySlug(slug: string): JournalEntry | undefined {
  return journalEntries.find((e) => e.slug === slug);
}

export function getAdjacentJournalEntries(slug: string): {
  prev: JournalEntry | null;
  next: JournalEntry | null;
} {
  const idx = journalEntries.findIndex((e) => e.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? journalEntries[idx - 1] : null,
    next: idx < journalEntries.length - 1 ? journalEntries[idx + 1] : null
  };
}
