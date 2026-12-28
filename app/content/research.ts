import { DRIFT_DOC_URL, PAPER_URL, RELEASE_URL, REPO_URL, RESULTS_URL, driftTable } from './versionDrift';

export type VerificationStatus =
  | 'COMPLETED'
  | 'IN PROGRESS'
  | 'BLOCKED'
  | 'PROPOSED'
  | 'EXPLORATORY';

export interface ResearchObjective {
  id: string;
  title: string;
  description: string;
  soFar: string;
  missing: string;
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
  evidence?: { label: string; url: string };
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
      soFar:
        "IDs can be mapped between FlyWire releases 630 and 783 from public files, and the cost of not doing it is measured.",
      missing: "Split and merge history. That needs access to CAVE, so for now the map shows where a neuron went but not what kind of edit moved it.",
      status: 'IN PROGRESS'
    },
    {
      id: 'RO-02',
      title: 'Contract-Guarded Circuit Analysis DAGs',
      description:
        'Express motif extraction, pathway traversal, and cell-type aggregation as typed DAG stages carrying explicit pre/post numerical invariants (degree conservation, neurotransmitter sign bounds).',
      soFar:
        "Queries run from a typed plan, and separate code checks the IDs, filters and synapse sums afterwards.",
      missing: "Motif extraction, and rules about the network itself such as limits on how far a neuron's connection count may move between releases.",
      status: 'IN PROGRESS'
    },
    {
      id: 'RO-03',
      title: 'Bounded Self-Healing Pipeline Remediation',
      description:
        'Adapt AST fault-localization and sandboxed rollback gates (explored earlier in Project Phoenix) so broken analysis operators across connectome schema shifts can propose, test, and verify localized repairs without mutating ground-truth data.',
      soFar:
        "Nothing for connectomes yet. The current tool stops and reports the problem.",
      missing: "The repair step, and a way to prove a repair is right. Phoenix showed that a fix can look correct and still be wrong.",
      status: 'PROPOSED'
    },
    {
      id: 'RO-04',
      title: 'Connection to Lifelong Digital Immortality & Personal Archives',
      description:
        'Contrast biological structural connectomics with personal semantic archives (Know Your Parents) and reconstructive critique-gated agent memory (ContextForge): establishing formal boundaries between high-integrity memory substrates, reproducible cognitive abstractions, and subjective consciousness.',
      soFar:
        "One shared problem is written down: a reference has to survive edits to the thing it points at.",
      missing: "Any experiment on the memory side. So far this is an argument, not a result.",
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
      deliverable:
        'Reproducible schema diff specification & failure-mode catalog. The first failure mode, stale IDs, is measured.'
    },
    {
      phase: 'Phase II · Proof-of-Concept DAG Runner',
      title: 'Build deterministic Python/NetworkX subgraph invalidation & provenance hash engine',
      status: 'IN PROGRESS',
      deliverable:
        'Open-source CLI & reproducible benchmark. The CLI is released as flywire-agent 0.2.0. Rerunning only the changed parts is not built.'
    },
    {
      phase: 'Phase II-b · Check Against Live CAVE',
      title: 'Compare the public-file ID map with the real edit history',
      status: 'BLOCKED',
      deliverable:
        'Waiting for a CAVE access token. Then: pull the edit history of the 21,957 stale IDs, label each as split or merge, and count where the public-file map was wrong.'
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
      authors: 'Dorkenwald, S., Matsliah, A., Sterling, A.R., Schlegel, P. et al.',
      year: '2024',
      title: 'Neuronal wiring diagram of an adult brain',
      venue: 'Nature 634, 124-138',
      roleInLab: 'The FlyWire connectome. All results on this page use it.',
      url: 'https://doi.org/10.1038/s41586-024-07558-y'
    },
    {
      authors: 'Schlegel, P., Yin, Y., Bates, A.S., Dorkenwald, S. et al.',
      year: '2024',
      title: 'Whole-brain annotation and multi-connectome cell typing of Drosophila',
      venue: 'Nature 634, 139-152',
      roleInLab: 'Cell types, and the public ID tables for releases 630 and 783.',
      url: 'https://doi.org/10.1038/s41586-024-07686-5'
    },
    {
      authors: 'Shiu, P.K., Sterne, G.R., Spiller, N. et al.',
      year: '2024',
      title: 'A Drosophila computational brain model reveals sensorimotor processing',
      venue: 'Nature 634, 210-219',
      roleInLab: 'Source of the synapse counts for release 630.',
      url: 'https://doi.org/10.1038/s41586-024-07763-9'
    },
    {
      authors: 'Dorkenwald, S., Schneider-Mizell, C.M., Brittain, D., Halageri, A. et al.',
      year: '2025',
      title: 'CAVE: Connectome Annotation Versioning Engine',
      venue: 'Nature Methods 22, 1112-1120',
      roleInLab: 'How neuron IDs and edit history work behind FlyWire, MICrONS and H01.',
      url: 'https://doi.org/10.1038/s41592-024-02426-z'
    },
    {
      authors: 'Yad, M.A.A., Nabila, N.T.',
      year: '2026',
      title:
        'Predictable drift and limits of stability prediction in connectome-constrained models of the fly compass',
      venue: 'arXiv:2610.29205 (preprint)',
      roleInLab: 'The closest related work: how real differences between reconstructions change a model.',
      url: 'https://arxiv.org/abs/2610.29205'
    },
    {
      authors: 'Shapson-Coe, A., Januszewski, M., Berger, D.R., Pope, A. et al.',
      year: '2024',
      title: 'A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution',
      venue: 'Science 384, eadk4858',
      roleInLab: 'The H01 human cortex dataset.',
      url: 'https://doi.org/10.1126/science.adk4858'
    },
    {
      authors: 'The MICrONS Consortium',
      year: '2025',
      title: 'Functional connectomics spanning multiple areas of mouse visual cortex',
      venue: 'Nature 640, 435-447',
      roleInLab: 'The MICrONS mouse cortex dataset.',
      url: 'https://doi.org/10.1038/s41586-025-08790-w'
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
      id: 'EXP-004',
      date: '2026-12-20',
      title: 'ContextForge Reconstructive Memory Smoke Benchmark (Seed 7)',
      hypothesis:
        'Replacing naive raw trajectory replay with utility-scored hybrid retrieval, accept/adapt/reject critique, and CoT-free redacted write-back prevents stale negative transfer after context shifts.',
      status: 'EXPLORATORY',
      observation:
        'In a deterministic seed-7 smoke harness across 34 pytest checks, raw_replay dropped to 50% completion with 2 negative transfers while reconstructive_memory preserved 100% completion with 0 negative transfers. The run with no memory at all also reached 100%, so this shows that bad memory hurts, not yet that good memory helps (scoped as an engineering smoke test, not brain-scale validation).',
      relatedJournalSlug: 'graphrag-citation-guardrails-personal-memory-archives',
      evidence: { label: 'Benchmark results in the repo', url: 'https://github.com/Rafi-SBM/contextforge/blob/main/benchmarks/context-switch-results.html' }
    },
    {
      id: 'EXP-003',
      date: '2026-12-28',
      title: 'Taxonomy of Analysis Breakages Across Connectome Materialization Deltas',
      hypothesis:
        'Structural splits and merges across public connectome snapshots invalidate cell-type lookup joins silently before raising explicit runtime exceptions.',
      status: 'COMPLETED',
      observation:
        "Tested on FlyWire releases 630 and 783. The hypothesis held. 17.1% of the old IDs are dead, the join raises no error, and 68.8% of the connections between cell types then look more than 10% different. With mapped IDs it is 0.6%. Of 4,515 cell types with two or more neurons, 1,673 lose some of them and still return a normal-looking answer.",
      relatedJournalSlug: 'old-neuron-ids-flywire-630-783',
      evidence: { label: 'Results file', url: RESULTS_URL }
    },
    {
      id: 'EXP-002',
      date: '2026-11-24',
      title: 'Bounded Remediation Safety Envelope (Carry-over from Project Phoenix)',
      hypothesis:
        'Unconstrained self-healing actions risk cascading state regressions unless gated by consistency constraints, rollback mechanisms, and isolated verification.',
      status: 'EXPLORATORY',
      observation:
        'Evaluated bounded remediation and rollback strategies in Python simulation harnesses (Project Phoenix); confirmed explicit invariant checks and rollback safety are mandatory before adapting self-healing to scientific pipelines.',
      relatedJournalSlug: 'postmortem-why-self-healing-ast-needs-sandbox-gates',
      evidence: { label: 'Code in the repo (no saved results)', url: 'https://github.com/Rafi-SBM/project-phoenix' }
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
      relatedJournalSlug: 'graphrag-citation-guardrails-personal-memory-archives',
      evidence: { label: 'Code in the repo (no saved results)', url: 'https://github.com/Rafi-SBM/Know-your-Parents' }
    }
  ] as ExperimentLogEntry[]
};

export type JournalCategory =
  | 'Research Note'
  | 'Systems Engineering'
  | 'Applied AI'
  | 'Failure & Lessons';

export interface JournalLinkRef {
  label: string;
  url: string;
}

export interface JournalSubsection {
  subheading: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: JournalLinkRef[];
}

export interface JournalSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: JournalLinkRef[];
  figure?: 'version-drift';
  table?: { caption: string; head: string[]; rows: string[][] };
  subsections?: JournalSubsection[];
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
    slug: 'old-neuron-ids-flywire-630-783',
    title: 'I Used Old Neuron IDs on a New Connectome. Most of the Brain Looked Rewired.',
    category: 'Research Note',
    publishedAt: '2026-12-28',
    readingTime: '5 min read',
    summary:
      'A list of FlyWire neuron IDs goes out of date with every release. I measured what happens if you use it anyway: no error, and 68.8% of the connections between cell types look changed.',
    tags: ['Connectomics', 'FlyWire', 'Reproducibility', 'Data Versioning'],
    relatedProjectSlugs: ['project-phoenix', 'know-your-parents'],
    takeaways: [
      '17.1% of the neuron IDs from release 630 no longer exist in release 783.',
      'With the old IDs, 68.8% of connections between cell types look more than 10% different. With mapped IDs, 0.6% do.',
      'The wiring barely changed. Almost all of the difference is a broken join.'
    ],
    sections: [
      {
        heading: '1. The problem',
        paragraphs: [
          'FlyWire is a map of every neuron in a fruit fly brain. People keep correcting it, and each time a neuron is edited it gets a new ID. So a list of IDs belongs to one release.',
          "Now take a script from last year, with a file of IDs next to it, and point it at the new data. The dead IDs match nothing and their rows disappear. There is no error. You get a table that looks fine.",
          'I wrote about this risk ten days ago without a number. This is the number.'
        ]
      },
      {
        heading: '2. What I compared',
        paragraphs: [
          'There are two public releases, 630 and 783. I counted synapses between every pair of cell types three ways: old IDs on the old data, old IDs on the new data, and IDs mapped to the new release on the new data.',
          'The mapping uses supervoxels. A supervoxel is a small piece of the image that never changes, and the public tables list one for each neuron. If the same piece shows up in both releases, it is the same neuron under a new name.'
        ]
      },
      {
        heading: '3. The result',
        paragraphs: [
          'These are the 28,354 connections that have at least 100 synapses in both releases.'
        ],
        table: driftTable,
        figure: 'version-drift'
      },
      {
        heading: '4. Why 17% dead IDs breaks 69% of the answers',
        paragraphs: [
          'Edits are not spread evenly. Big neurons get corrected more often, and big neurons carry most of the synapses. In the top tenth by output, 26% of the IDs changed.',
          'Many fly cell types are also small. Of the types with two or more neurons, 68% have exactly two, nearly always one on each side. Lose one ID and about half of the count is gone.'
        ]
      },
      {
        heading: '5. How I checked it',
        paragraphs: [
          'I computed everything a second time with separate code and got the same numbers. I also used the cell nucleus as an outside test. It plays no part in the mapping, and it matched for 17,576 of 17,578 moved neurons.',
          'My first version was wrong. The IDs have 18 digits, a join turned them into decimals, and 105,895 of them were rounded without a warning. I only noticed because the script checks that an unchanged ID maps to itself. If you work with these IDs, add that check.'
        ]
      },
      {
        heading: '6. What it does not show',
        paragraphs: [
          'This is one brain and one pair of releases. Only neurons with a cell type in the old release are counted, and most of the optic lobe had none yet. Good tools for updating IDs already exist, fafbseg for example. The result is about what it costs to skip that step.',
          'I did not find this measured anywhere for these two releases. If you know a paper that did it, please send it to me and I will link it here.'
        ],
        links: [
          { label: 'Full method and limits', url: DRIFT_DOC_URL },
          { label: 'Working paper', url: PAPER_URL },
          { label: 'Results file', url: RESULTS_URL },
          { label: 'Code, release 0.2.0', url: RELEASE_URL }
        ]
      },
      {
        heading: '7. If you have an old list',
        paragraphs: [
          'The tool I built for this has one command for it. It takes your list and two public tables, and marks every ID as unchanged, moved, not found, ambiguous or unknown. It never guesses, and it needs no account.',
          'Even without the tool: write the release number next to every list of IDs, save the supervoxel too, and count how many IDs matched before you trust the answer.'
        ],
        links: [{ label: 'flywire-agent on GitHub', url: REPO_URL }]
      }
    ]
  },
  {
    slug: 'flywire-microns-h01-versioning-compared',
    title: 'FlyWire, MICrONS and H01: The Same ID Problem in Three Sizes',
    category: 'Research Note',
    publishedAt: '2026-12-28',
    readingTime: '4 min read',
    summary:
      'All three big connectomes give a neuron a new ID when it is edited. They publish releases very differently, and that decides how fast your saved IDs go bad.',
    tags: ['Connectomics', 'FlyWire', 'MICrONS', 'H01', 'Data Versioning'],
    relatedProjectSlugs: [],
    takeaways: [
      'FlyWire has two public releases, MICrONS lists fourteen, and H01 has had very little proofreading so far.',
      'I have only measured FlyWire. For the other two I describe what they publish, not a test.',
      'Saving a release number is not enough for MICrONS, because old versions expire. Save the date as well.'
    ],
    sections: [
      {
        heading: '1. One rule, three habits',
        paragraphs: [
          'FlyWire, MICrONS and H01 all use CAVE for proofreading, so they share a rule: edit a neuron and its ID changes. What differs is how often they publish, and how long an old version stays available.'
        ],
        table: {
          caption: 'What each project publishes, checked on 28 December 2026',
          head: ['', 'FlyWire', 'MICrONS', 'H01'],
          rows: [
            ['Tissue', 'Whole brain, female fruit fly', 'About 1 mm³ of mouse visual cortex', 'About 1 mm³ of human temporal cortex'],
            ['Public versions', '2 (630 and 783)', '14 listed, from 117 (June 2021) to 1926 (September 2026)', 'One main release'],
            ['How much is proofread', '139,255 neurons', 'Selected cells, more in each version', '100 cells listed on the release page'],
            ['Old versions', 'Both stay downloadable', 'Expire. 117, 343, 943 and 1300 are kept as static files', 'Static files']
          ]
        }
      },
      {
        heading: '2. What that means for saved IDs',
        paragraphs: [
          'FlyWire makes one big jump. Between 630 and 783, 17.1% of the IDs went dead. Map them once and you are done until the next release.',
          'MICrONS moves in small steps. Each step should break fewer IDs, but there are many, and a version number can stop working when that version expires. Its own guide says to query by timestamp in that case. So the date matters as much as the version.',
          'H01 looks the most stable, but that is because little of it has been corrected yet. When proofreading speeds up, today\'s IDs will be the ones that break.'
        ]
      },
      {
        heading: '3. What I have not done',
        paragraphs: [
          'I have not run the drift test on MICrONS or H01. MICrONS is the better one to try next. It has static files for several versions, so the same test should be possible, and with more than two versions I could see whether the damage adds up steadily or comes in jumps.',
          'My tool does not support either dataset today. It refuses them instead of mixing their IDs with FlyWire ones.'
        ],
        links: [
          { label: 'MICrONS versions', url: 'https://tutorial.microns-explorer.org/materialization-version.html' },
          { label: 'MICrONS static files', url: 'https://tutorial.microns-explorer.org/static-repositories.html' },
          { label: 'H01 release page', url: 'https://h01-release.storage.googleapis.com/landing.html' },
          { label: 'FlyWire annotation releases', url: 'https://github.com/flyconnectome/flywire_annotations/releases' },
          { label: 'CAVE paper', url: 'https://doi.org/10.1038/s41592-024-02426-z' }
        ]
      }
    ]
  },
  {
    slug: 'what-neuron-ids-taught-me-about-family-archives',
    title: 'What Dead Neuron IDs Taught Me About Family Archives',
    category: 'Research Note',
    publishedAt: '2026-12-28',
    readingTime: '4 min read',
    summary:
      'A brain map and a family archive share one engineering problem: a reference has to survive edits to the thing it points at. I checked my own archive app against that rule. It passes in some places and fails in others.',
    tags: ['Memory Systems', 'Data Versioning', 'Digital Immortality', 'Reproducibility'],
    relatedProjectSlugs: ['know-your-parents', 'contextforge'],
    takeaways: [
      'Point at the part that never changes. For a neuron that is a supervoxel, for a memory it is the original recording.',
      'Know Your Parents already does this for quotes from recordings. It has no answer yet for quotes from written text, or for a change of file format.',
      'This is about keeping records honest. It says nothing about preserving a mind.'
    ],
    sections: [
      {
        heading: '1. The same problem twice',
        paragraphs: [
          'My research page puts connectomes and family memories side by side. After measuring the FlyWire releases I can say exactly what they share.',
          'In FlyWire, an ID points at a neuron, someone corrects the neuron, and the ID dies. The saved list still looks fine. In a family archive, a citation points at a sentence in a story, someone fixes the transcript, and the sentence is no longer there. The citation still looks fine.',
          'Both fail quietly, and both get worse the longer you keep them.'
        ]
      },
      {
        heading: '2. What fixed it for neurons',
        paragraphs: [
          'The ID map works because each neuron is also tied to something that is never edited, a small piece of the original image. Names change around it and it stays.',
          'A family archive has the same kind of anchor. The recording does not change. The transcript is only an interpretation of it, and a better speech model may write a different one in ten years.'
        ]
      },
      {
        heading: '3. Checking my own app',
        paragraphs: ['I went through the data format of Know Your Parents with this in mind.'],
        bullets: [
          'Good: a quote saved from a recording keeps the words, the ID of the recording, and the start and end time. If the transcript is redone, the quote can still be found in the audio.',
          'Good: an import is refused if a quote points at a recording that is not in the archive. That is the check that would have caught the dead neuron IDs.',
          'Good: every archive has a SHA-256 fingerprint, and the last 100 versions are kept, so a change can be seen and undone.',
          'Missing: the format has a version number, but the app only accepts version 1. If I ever change the format, old backups will be refused until I write a converter. For something meant to last decades, that converter is not optional.',
          'Missing: a quote saved from written text has no recording behind it. If the story is edited later, nothing notices that the quoted words are gone from it.'
        ]
      },
      {
        heading: '4. Where the comparison stops',
        paragraphs: [
          'A connectome is a wiring diagram and an archive is a set of records. Keeping either one intact for a hundred years would not keep a person. I use the words digital immortality for the long goal, and this note is about the plain part: whether something you save today will still mean the same thing later.',
          'The next step is small. Write the format converter, warn when a quoted sentence disappears from its story, and test both on an edited archive.'
        ],
        links: [
          {
            label: 'Know Your Parents data format',
            url: 'https://github.com/Rafi-SBM/Know-your-Parents/blob/main/src/lib/archive-schema.ts'
          },
          { label: 'The FlyWire measurement', url: DRIFT_DOC_URL }
        ]
      }
    ]
  },
  {
    slug: 'digital-immortality-lifelong-mission-and-research-charter',
    title: 'Digital Immortality: Lifelong Mission, Scientific Baseline & Nine Limitations (Charter v1.0)',
    category: 'Research Note',
    publishedAt: '2026-12-21',
    readingTime: '14 min read',
    summary:
      'Version 1.0 of my lifelong research charter investigating whether human memory, personality, and subjective continuity can be preserved scientifically - separating evidence from speculation.',
    tags: [
      'Digital Immortality',
      'Connectomics',
      'Consciousness',
      'Memory Systems',
      'Ethics'
    ],
    relatedProjectSlugs: ['know-your-parents', 'contextforge', 'project-chimera', 'project-phoenix'],
    takeaways: [
      'A convincing AI replica is not proof of a preserved mind: Level 1 legacy is achievable today, whereas whole-brain emulation (Level 4) and continuous digital consciousness (Level 5) remain unproven.',
      '2024-2026 breakthroughs (FlyWire 139,255 neurons, Harvard-Google 1.4 PB cortex fragment, MICrONS 200k+ cells, IIT vs GNWT comparison, Eon embodied fly, Nature Medicine BCI) expand connectomics without proving consciousness transfer.',
      'Real entry points for an AI and systems engineer right now lie in connectomics automation, constrained neural modeling, continual memory validation, sparse simulation scaling, and tamper-evident data integrity.'
    ],
    sections: [
      {
        heading: '1. Mission and Purpose',
        paragraphs: [
          'Charter Header: Digital Immortality | Lifelong Mission & Research Charter | Version 1.0 | 21 December 2026.',
          'My lifelong mission is to investigate whether human consciousness, memory, personality and individual identity can be preserved beyond the limitations of the biological body, through a scientifically grounded digital substrate.',
          'The ultimate question is not simply whether an AI can imitate a person, but whether that person\'s subjective existence could continue. This is an open research question, not a claim that consciousness transfer is possible. No validated human whole-brain emulation or consciousness transfer has been demonstrated.',
          'Long-term objective: Contribute original, reproducible research toward understanding and, if scientifically possible, enabling the preservation and continuity of the human mind.',
          'Research principle: Distinguish observed evidence from models, engineering demonstrations, speculation and philosophical assumptions. A convincing output is not proof of a preserved mind.'
        ]
      },
      {
        heading: '2. What We Mean by Digital Immortality (Proposed Working Framework)',
        paragraphs: [
          'The following five levels are a proposed working framework for the mission, not an established scientific classification. Progress at one level does not establish the feasibility of the next:'
        ],
        bullets: [
          'Level 1 - Digital legacy (achievable): Preserve a person\'s writings, voice, knowledge and personal history using digital records.',
          'Level 2 - AI personality replica (partially achievable): Build an interactive system that imitates a person\'s communication, knowledge and behavioural traits. It does not establish consciousness or identity continuity.',
          'Level 3 - Individual neural digital twin (early research): Construct and validate a model of an individual\'s relevant neural structure, states and functional processes. Existing systems capture only selected aspects.',
          'Level 4 - Human whole-brain emulation (not demonstrated): Reconstruct the cognitive functions of an entire individual brain at a level of fidelity established by rigorous validation.',
          'Level 5 - Continuous digital consciousness (unproven): Investigate whether subjective experience and personal identity could survive a transition beyond biological neurons. The feasibility and means of validation remain unknown.'
        ]
      },
      {
        heading: '3. Scientific Baseline: December 2026',
        paragraphs: [
          'The most relevant advances establish the feasibility of mapping and modelling increasingly complex neural systems. They do not demonstrate digital immortality:'
        ],
        bullets: [
          '2024 - Adult fruit fly connectome: The FlyWire study reconstructed 139,255 neurons and roughly 50 million chemical synapses in a fruit fly, offering a structural map for computational research.',
          '2024 - Human cortical reconstruction: A Harvard-Google collaboration reconstructed one cubic millimetre of sampled temporal cortex, containing about 57,000 cells and 150 million synapses (1.4 petabytes). The sample was removed surgically and sectioned; this was not a non-destructive living-brain scan.',
          '2025 - Mouse visual cortex: The MICrONS study aligned electrical-activity proxies (calcium imaging) for approximately 75,000 neurons with electron-microscopy reconstruction of over 200,000 cells and about half a billion synapses. It links structure with function at regional scale, not the whole mouse brain.',
          '2025 - Consciousness theories: A large collaborative comparison tested predictions of integrated information theory (IIT) and global neuronal workspace theory (GNWT). Results challenged predictions and did not settle the scientific basis of subjective experience.',
          '2026 - Embodied virtual fly: Eon Systems reported integration of a fly connectome-based neural model with a simulated body to produce selected feeding, grooming and navigation behaviours. Learned motor controllers and simplifying assumptions were involved; this was not proof of complete emulation or consciousness.',
          '2026 - Human brain-computer interfaces: A Nature Medicine clinical report demonstrated extended independent use of an implanted interface for speech and cursor control. Such systems decode selected signals, not a person\'s complete internal experience.'
        ],
        links: [
          { label: 'FlyWire Study (Nature, 2024)', url: 'https://www.nature.com/articles/s41586-024-07558-y' },
          {
            label: 'Harvard-Google Human Cortex H01 (2024)',
            url: 'https://research.google/pubs/a-connectomic-study-of-a-petascale-fragment-of-human-cerebral-cortex/'
          },
          { label: 'MICrONS Study (Nature, 2025)', url: 'https://www.nature.com/articles/s41586-025-08790-w' },
          {
            label: 'IIT vs GNWT Adversarial Collaboration (Nature, 2025)',
            url: 'https://www.nature.com/articles/s41586-025-08888-1'
          },
          { label: 'Eon Systems Embodied Fly Update (2026)', url: 'https://eon.systems/updates/embodied-brain-emulation' },
          {
            label: 'Nature Medicine Clinical BCI Report (2026)',
            url: 'https://www.nature.com/articles/s41591-026-04414-6'
          }
        ]
      },
      {
        heading: '4. Nine Fundamental Limitations',
        paragraphs: [
          'Every technical roadmap in this mission must confront nine unresolved biological, computational, verification, and philosophical barriers head-on.'
        ],
        subsections: [
          {
            subheading: 'Limitation 1 - Mapping the Entire Human Brain',
            paragraphs: [
              'The human brain has approximately 86 billion neurons and more than 100 trillion connections. Current research cannot reconstruct all synapses of an individual living human brain at the required resolution.'
            ],
            bullets: [
              'Current barriers: MRI and EEG lack synapse-level resolution; conventional implanted recordings cover only selected populations; nanoscale electron microscopy generally requires tissue preparation and sectioning. Segmentation, tracing, error correction, storage and scaling are major additional hurdles.',
              'Research question: Can sufficiently informative neural structure and function be captured non-destructively, at brain-wide scale, with known uncertainty?',
              'Research direction: Connectomics; multimodal neural imaging; automated neuron segmentation and synapse detection; compression; inference of hidden circuit structure; validation against biological ground truth.',
              'Progress criterion: Demonstrate reproducible improvements in reconstruction accuracy, coverage, resolution, safety or throughput on a defined tissue or public benchmark.'
            ],
            links: [
              { label: 'Herculano-Houzel ~86B Neurons Study', url: 'https://onlinelibrary.wiley.com/doi/10.1002/cne.21974' },
              {
                label: 'MIT McGovern: Can and Should Consciousness Be Uploaded? (2026)',
                url: 'https://mcgovern.mit.edu/2026/09/02/can-and-should-consciousness-be-uploaded-to-a-machine/'
              }
            ]
          },
          {
            subheading: 'Limitation 2 - How Memories Are Stored and Recovered',
            paragraphs: [
              'Memories are not discrete files. They arise from distributed processes involving synaptic plasticity, activity patterns, molecular changes and interactions between brain regions. The complete information needed to recover an individual\'s autobiographical memories, skills and emotional associations is not known.'
            ],
            bullets: [
              'Current barriers: We cannot extract the entire contents of a person\'s memory, distinguish every relevant neural state or faithfully restore those memories in a new substrate. Memory is reconstructive and changes over time.',
              'Research question: Which neural structures, internal states and mechanisms are necessary to preserve specific learned information?',
              'Research direction: Memory engrams, hippocampal-cortical interactions, plasticity models, neural decoding, continual learning, and neural representations of episodic and semantic memory.',
              'Progress criterion: Predict or reproduce experimentally measured learning and recall in a limited model, with held-out tasks and controls distinguishing true recovery from inference or memorization.'
            ]
          },
          {
            subheading: 'Limitation 3 - Brain Anatomy Is Not Brain Functionality',
            paragraphs: [
              'A static connectome shows which cells are connected but may not specify how those connections behave. Functional activity can depend on synaptic strengths, membrane dynamics, neurotransmitters, plasticity, neuromodulation, glia, metabolism and interactions with the body and environment.'
            ],
            bullets: [
              'Current barriers: Biological parameters are heterogeneous and time-varying. Multiple dynamic models may fit the same wiring diagram, and the appropriate fidelity for emulation is unknown.',
              'Research question: What minimum functional and biological information is sufficient to reproduce a neural circuit\'s causal behaviour?',
              'Research direction: Spiking neural networks, connectome-constrained models, biophysical simulation, parameter estimation, closed-loop sensorimotor modelling and systematic ablation of biological mechanisms.',
              'Progress criterion: Predict previously unseen neural activity, interventions and behaviour better than baseline models, and establish which omitted mechanisms materially change outcomes.'
            ]
          },
          {
            subheading: 'Limitation 4 - Understanding Consciousness',
            paragraphs: [
              'Subjective experience remains scientifically unresolved. There is no consensus account explaining which physical or computational processes are necessary and sufficient for consciousness, or whether biological neurons are required. The 2025 adversarial consciousness-theory study illustrates this ongoing uncertainty.'
            ],
            bullets: [
              'Current barriers: Consciousness cannot be directly measured from the outside, and competing theories make overlapping or disputed predictions. Self-reports and observable behaviours alone do not settle whether a system has subjective experience.',
              'Research question: Which operationally defined, measurable properties are associated with conscious states, and can competing explanations be experimentally distinguished?',
              'Research direction: Computational consciousness, neurophysiology, causal interventions, theory comparison, philosophy of mind and falsifiable experimental predictions.',
              'Progress criterion: Pre-register a discriminating prediction and evaluate it with transparent methods and uncertainty; avoid declaring a system conscious based only on its verbal claims.'
            ]
          },
          {
            subheading: 'Limitation 5 - Copying Versus Transferring Consciousness',
            paragraphs: [
              'Suppose a digital reconstruction could recall the same life, express the same personality and behave just like its biological original. If the biological person and digital reconstruction coexist, they could subsequently have different experiences. Behavioural and informational similarity alone cannot establish that the original person\'s first-person experience has continued.'
            ],
            bullets: [
              'Current barriers: There is no agreed criterion for personal continuity under copying, replacement or branching. Neither a perfect replica nor a claim of continuity is proof of literal transfer.',
              'Research question: Can continuity of subjective identity be defined in a way that is coherent, empirically constrained and distinguishable from creating a new individual?',
              'Research direction: Personal identity, functionalism, causal and psychological continuity, information preservation, branching thought experiments and conceptual analysis of gradual versus instantaneous replacement.',
              'Progress criterion: Formalize competing definitions, identify where their predictions differ, and mark clearly which questions are experimentally testable and which remain philosophical.'
            ]
          },
          {
            subheading: 'Limitation 6 - Computational Power and Efficient Simulation',
            paragraphs: [
              'A human-scale simulation could involve enormous numbers of interacting neural components and rapidly changing states. Requirements depend on biological fidelity, time resolution, connectivity, learning rules and whether a simpler functional abstraction suffices.'
            ],
            bullets: [
              'Current barriers: Compute cost, memory capacity and bandwidth, communication overhead, real-time scheduling, energy consumption, numerical accuracy and long-term reliability. An exact hardware requirement or completion date cannot be justified without a validated model.',
              'Research question: What computational representation preserves the relevant biological functions at an affordable, scalable cost?',
              'Research direction: Neuromorphic computing, sparse event-driven simulation, distributed graph computation, model reduction, efficient data structures, accelerators and performance profiling.',
              'Progress criterion: Report simulation speed, memory, energy or cost alongside model fidelity, on reproducible benchmarks; demonstrate scaling rather than merely counting simulated neurons.'
            ]
          },
          {
            subheading: 'Limitation 7 - Brain-Computer Interfaces',
            paragraphs: [
              'BCIs have demonstrated specific communication and control capabilities, including decoding speech intentions. They do not read all thoughts, recover complete memories, capture brain-wide state or transfer consciousness.'
            ],
            bullets: [
              'Current barriers: Limited spatial coverage, signal quality and bandwidth, variable decoding across sessions, invasiveness, biocompatibility, long-term reliability and difficulty writing useful information back into neural circuits.',
              'Research question: Can neural interfaces capture and interact with the relevant information at increasing coverage, stability and safety?',
              'Research direction: Non-invasive signal processing, neural representation learning, decoding, encoding, adaptive interfaces, and ethically approved closed-loop neurotechnology research.',
              'Progress criterion: Improve task-specific decoding accuracy and stability on public or properly consented datasets. Report errors and limitations, and leave clinical or invasive experimentation to qualified research teams.'
            ]
          },
          {
            subheading: 'Limitation 8 - Verifying Successful Digital Immortality',
            paragraphs: [
              'Even if a digital system exhibits the same memories, decisions, emotions and learning patterns as a person, it remains necessary to distinguish a faithful cognitive model from conscious experience and first-person continuity. No universally accepted test establishes all three.'
            ],
            bullets: [
              'Current barriers: There is no known external measurement of subjective identity transfer. Behavioural indistinguishability can be misleading, and evaluators may confuse plausible language generation with genuine recall, understanding or consciousness.',
              'Research question: What evidence can establish functional fidelity, and what evidence, if any, could support separate claims about consciousness or identity?',
              'Research direction: Multi-level evaluation of anatomy, neural dynamics, responses to perturbations, learning, memory, generalization, calibrated uncertainty and independent replication. Keep consciousness and continuity claims explicitly separate.',
              'Progress criterion: Create a benchmark with held-out tasks, baseline comparisons, causal tests, pre-specified failure conditions and independent review. Explicitly state which claims the benchmark cannot support.'
            ]
          },
          {
            subheading: 'Limitation 9 - Long-Term Digital Survival and Governance',
            paragraphs: [
              'Even a functioning digital mind would not be inherently immortal. It would depend on hardware, energy, software, data, operators and social institutions. A failure or unauthorized change could permanently alter or destroy its state.'
            ],
            bullets: [
              'Current barriers: Hardware faults, corruption, cybersecurity threats, obsolete formats, power loss, infrastructure dependency, access control and unresolved rights of any potentially conscious digital entity. Restoring a backup would also raise unresolved identity-continuity questions.',
              'Research question: How could a digital mind, if ever created, retain integrity, autonomy and recoverability while minimizing harm and protecting consent?',
              'Research direction: Fault-tolerant distributed systems, cryptography, integrity checks, secure backups, reproducible environments, migration, privacy, governance, consent and legal personhood research.',
              'Progress criterion: Demonstrate recovery from controlled failures, detection of unauthorized modification, verified data integrity and privacy-respecting access controls. Treat recoverability as engineering evidence, not proof of identity continuity.'
            ]
          }
        ]
      },
      {
        heading: '5. Independent Research Roadmap',
        paragraphs: [
          'This roadmap is a proposed sequence for developing relevant expertise and publishable contributions. It is not a deadline for achieving digital immortality:'
        ],
        bullets: [
          'Stage A - Build scientific foundations: Study cellular and systems neuroscience, learning and memory, linear algebra, probability, dynamical systems, signal processing, machine learning, and research methods. Deliverable: A literature map, annotated reading notes and reproducible implementations of elementary neuron and synapse models.',
          'Stage B - Work with real neural data: Study public connectomes and neural activity datasets; graph analysis; segmentation and reconstruction; model evaluation. Deliverable: Reproduce a published result from FlyWire or MICrONS, document data provenance, test reconstruction or modelling assumptions and publish a reproducible benchmark.',
          'Stage C - Reconstruct functional circuits: Study spiking networks, neuromodulation, plasticity, connectome-constrained simulations and causal intervention. Deliverable: An open-source virtual circuit that predicts neural or behavioural responses to held-out inputs, including an ablation study and clear limitations.',
          'Stage D - Advance memory and persistent cognition: Study biologically grounded memory representations, continual learning, generative models, personalized cognition and neural decoding. Deliverable: A controlled experimental system that learns and recalls information over time and quantifies retention, interference, generalization and failure modes. Do not claim that it contains a person\'s consciousness.',
          'Stage E - Contribute to brain-scale research: Study large-scale neural simulation, neuromorphic and distributed computing, multimodal neurotechnology, consciousness experiments and ethics. Deliverable: Peer-reviewed research with collaborators in neuroscience, neuroengineering and philosophy; develop a validated contribution to one or more fundamental bottlenecks.'
        ]
      },
      {
        heading: '6. Research Priorities for an AI Engineer',
        paragraphs: [
          'An existing AI and software engineering background can provide an immediate entry point into computational neuroscience without requiring a human subject experiment:'
        ],
        bullets: [
          'Connectomics automation: apply segmentation, graph learning and error detection to public structural datasets.',
          'Neural modelling: build biologically informed spiking simulations and compare their predictions against recorded activity.',
          'Memory research: evaluate continual learning, retention and recall in controlled networks, separating behavioural imitation from biological validity.',
          'Efficient emulation: benchmark sparse simulation, graph storage, GPU acceleration and distributed computation.',
          'Research validation: develop transparent evaluation datasets, failure criteria and reproducibility tools.',
          'Suggested first project: reproduce a published fruit fly connectome-constrained model for a limited sensorimotor task. Define a baseline, hold out conditions for evaluation, measure prediction accuracy and computational cost, and publish a documented error analysis. This is tractable research, not a claim of consciousness emulation.'
        ]
      },
      {
        heading: '7. Principles, Boundaries and Ethics',
        paragraphs: [
          'Clear scientific and ethical guardrails govern every step of this research charter:'
        ],
        bullets: [
          'Do not equate AI imitation, a stored memory archive or a behavioural replica with personal survival.',
          'Require informed consent, privacy, lawful data use and qualified institutional oversight for human or animal research.',
          'Do not perform invasive self-experimentation or attempt destructive brain acquisition. Present-day technologies do not provide validated consciousness transfer.',
          'Respect the possibility of moral and legal interests of future systems without assuming they are conscious.',
          'Publish negative findings, assumptions, code, benchmark conditions and the limits of each conclusion.',
          'Keep biological preservation, functional emulation, subjective consciousness and identity continuity as separate scientific or philosophical claims.'
        ]
      },
      {
        heading: '8. Living Research Log & 9. The Central Question',
        paragraphs: [
          'Living Research Log Protocol: For every future investigation, maintain a record of: the limitation addressed; the research question; relevant literature; the hypothesis; data and methods; the evaluation metrics; experiment outcomes; uncertainty and limitations; the next action; and links to reproducible code or artifacts. Review this charter periodically as the evidence develops, revise hypotheses when experiments contradict them, and do not turn uncertain timelines into promises of immortality.',
          'The Central Question: Can the living processes that make an individual who they are be preserved in another substrate in such a way that their first-person existence genuinely continues?',
          'Even if this ultimate objective proves unreachable, advances in brain mapping, neural interfaces, memory science, assistive technology and computational neuroscience can have independent scientific and human value. The mission is to pursue the answer rigorously over a lifetime.'
        ]
      }
    ]
  },
  {
    slug: 'why-versioned-connectomes-break-circuit-pipelines',
    title: 'Why Versioned Connectomes Break Reproducible Circuit Analysis Pipelines',
    category: 'Research Note',
    publishedAt: '2026-12-18',
    readingTime: '6 min read',
    summary:
      'Large EM connectomes change across proofreading releases. Without content-addressed lineage diffs and contract invariants, downstream circuit analyses fail silently.',
    tags: ['Connectomics', 'Reproducibility', 'Self-Healing Systems', 'Graph Versioning'],
    relatedProjectSlugs: ['project-phoenix', 'project-aether', 'project-chimera', 'contextforge', 'know-your-parents'],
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
          'In earlier prototype work on Project Phoenix, we saw that unbounded self-healing is unsafe - rule, ML, and AST/code-modification candidates require explicit rollback mechanisms and strict verification invariants before mutating live state. Applying that principle carefully to versioned connectome workflows offers a pragmatic path: localize breakage to affected subgraphs, resolve lineage IDs transparently, and refuse promotion unless scientific assertions pass.',
          "Update, 28 December 2026: I tested this on two FlyWire releases. Old IDs made 68.8% of the connections between cell types look changed, and the join never raised an error. The write-up is in the newest note."
        ],
        links: [
          { label: 'Measured result', url: DRIFT_DOC_URL },
          { label: 'flywire-agent on GitHub', url: REPO_URL }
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
    relatedProjectSlugs: ['jaithraya', 'loadforge-ai'],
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
    relatedProjectSlugs: ['know-your-parents', 'contextforge'],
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
        ],
        links: [
          { label: 'Know Your Parents on GitHub', url: 'https://github.com/Rafi-SBM/Know-your-Parents' }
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
    relatedProjectSlugs: ['project-phoenix', 'project-aether'],
    takeaways: [
      'LLMs frequently patch a stack trace by swallowing or altering surrounding invariants unless constrained.',
      'Static syntax checks pass many subtle semantic regressions.',
      'Restricting patch blast radius + gating promotion behind isolated test harnesses turns dangerous magic into inspectable recovery.'
    ],
    sections: [
      {
        heading: '1. What Went Wrong in Early Repair Prototypes',
        paragraphs: [
          'Earlier experiments built toward Project Phoenix examined automated fault remediation directly from error traces and source analysis. While simple null-guard or restart recovery paths succeeded in isolated harnesses, broader automated code rewrites risked bypassing surrounding business invariants just to silence the immediate error.',
          'In an unattended runtime, silencing an assertion is far worse than failing loudly.'
        ]
      },
      {
        heading: '2. The Architectural Fix: Narrow Blast Radius + Mandatory Rollback',
        paragraphs: [
          'Combining bounded remediation strategies, isolated verification harnesses, explicit rollback mechanisms, and structured audit logging reframed self-healing around verifiable safety guarantees - a lesson now extending into scientific DAG validation for versioned connectomes.'
        ],
        links: [
          { label: 'Project Phoenix on GitHub', url: 'https://github.com/Rafi-SBM/project-phoenix' }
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
      'Architectural lessons comparing graph-guided scientific search in Project Chimera and hybrid dense + BM25 RRF retrieval across classical Ayurvedic treatises.',
    tags: ['Information Retrieval', 'BM25', 'Reciprocal Rank Fusion', 'RAG'],
    relatedProjectSlugs: ['project-chimera', 'ayurveda-rag-api'],
    takeaways: [
      'Exact gene markers, Sanskrit herb formulations, and classical chapter names expose weaknesses in dense-only vector similarity search.',
      'Reciprocal Rank Fusion merges sparse BM25 precision with semantic vector recall cleanly in Ayurvedic clinical retrieval.',
      'Pre-synthesis cleanup of OCR artifacts improves downstream citation clarity substantially.'
    ],
    sections: [
      {
        heading: '1. Where Pure Dense Vector Search Breaks Down',
        paragraphs: [
          'Across biomedical literature workflows (such as our 607-publication NASA space-biology corpus in Project Chimera) and 35+ classical Ayurvedic treatises (Kerala Ayurveda RAG), rare domain tokens carry decisive meaning. Pure semantic embeddings flatten subtle distinctions between related compounds or study endpoints.',
          'While Project Chimera paired multi-agent role routing with a Neo4j knowledge graph, Kerala Ayurveda RAG solved exact-term recall by merging sparse BM25 lexical scoring with Upstash dense vectors via Reciprocal Rank Fusion.'
        ]
      },
      {
        heading: '2. Cleaning Context Before It Reaches the Prompt',
        paragraphs: [
          'Scanned treatises bring volume headers, OCR noise, and publisher footers inside chunks. Stripping structural noise right before prompt assembly boosted citation signal-to-noise cleanly while lowering unnecessary context tokens.'
        ],
        links: [
          { label: 'Project Chimera on GitHub', url: 'https://github.com/Rafi-SBM/Project-Chimera' }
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
