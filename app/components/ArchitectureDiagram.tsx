import type { CaseStudy } from '../data';

function FlowDiagram({
  title,
  nodes,
  footer,
}: {
  title: string;
  nodes: { label: string; sub: string; accent?: boolean }[];
  footer: string;
}) {
  return (
    <figure className="arch-figure">
      <div className="arch-figure-head">
        <span className="arch-figure-tag">System Architecture</span>
        <span className="arch-figure-title">{title}</span>
      </div>
      <div className="arch-flow" role="img" aria-label={`${title}: ${nodes.map((n) => n.label).join(' → ')}`}>
        {nodes.map((node, i) => (
          <div key={node.label} className="arch-flow-step">
            <div className={`arch-node ${node.accent ? 'is-accent' : ''}`}>
              <span className="arch-node-num">0{i + 1}</span>
              <strong className="arch-node-label">{node.label}</strong>
              <span className="arch-node-sub">{node.sub}</span>
            </div>
            {i < nodes.length - 1 && (
              <span className="arch-arrow" aria-hidden="true">→</span>
            )}
          </div>
        ))}
      </div>
      <figcaption className="arch-figure-caption">{footer}</figcaption>
    </figure>
  );
}

export default function ArchitectureDiagram({ type }: { type: CaseStudy['diagramType'] }) {
  switch (type) {
    case 'jaithraya':
      return (
        <FlowDiagram
          title="Jaithraya Distributed Pipeline"
          nodes={[
            { label: 'Role Discovery', sub: 'Ingestion & normalization' },
            { label: 'Eligibility Gate', sub: 'Visa & constraint checks', accent: true },
            { label: 'Redis + BullMQ', sub: 'Idempotent worker queue' },
            { label: 'LLM Tailoring', sub: 'Grounded résumé synthesis', accent: true },
            { label: 'PostgreSQL + Ops', sub: 'Human submission tracking' },
          ]}
          footer="Deterministic eligibility filtering prevents unnecessary LLM inference before queued résumé tailoring."
        />
      );
    case 'prakul':
      return (
        <FlowDiagram
          title="PraKul BAMS Study Pipeline"
          nodes={[
            { label: 'NCISM Syllabus', sub: 'Prof. 1–3 taxonomy' },
            { label: 'Shloka Parser', sub: 'Word & grammar breakdown', accent: true },
            { label: 'Visual Memory', sub: 'Infographics & notes' },
            { label: 'Active Recall', sub: 'Socratic review & drills', accent: true },
          ]}
          footer="Physician-authored clinical hierarchy paired with structured Sanskrit breakdown and active recall."
        />
      );
    case 'rag':
      return (
        <FlowDiagram
          title="Dual-Index Ayurvedic Hybrid RAG"
          nodes={[
            { label: '35+ Texts OCR', sub: 'Chunking & noise strip' },
            { label: 'Dense + BM25', sub: 'Vector & Sanskrit lexical', accent: true },
            { label: 'RRF Fusion', sub: 'Rank re-scoring' },
            { label: 'SSE + Citations', sub: 'Tool trace & Opik eval', accent: true },
          ]}
          footer="Reciprocal Rank Fusion balances exact Sanskrit terminology with semantic clinical queries."
        />
      );
    case 'tts':
      return (
        <FlowDiagram
          title="Three-Tier Edge Audio Narration"
          nodes={[
            { label: 'Liquid Metadata', sub: 'ID + updated_at + hash' },
            { label: 'Browser Cache', sub: 'Instant localStorage hit', accent: true },
            { label: 'Vercel Edge CDN', sub: '1-year immutable cache' },
            { label: '60fps Word Sync', sub: 'O(log n) boundary search', accent: true },
          ]}
          footer="Deterministic URL hashing busts stale caches on article edits without recurring speech API fees."
        />
      );
    case 'vaidyam':
      return (
        <FlowDiagram
          title="Vaidyam Storefront Architecture"
          nodes={[
            { label: 'Theme Skeleton', sub: 'Modular Liquid schemas' },
            { label: 'Product Catalog', sub: 'Variants & collections', accent: true },
            { label: 'Mobile UX', sub: 'Native JS, minimal bloat' },
            { label: 'Production Launch', sub: 'Verified storefront flow', accent: true },
          ]}
          footer="Built from zero to launch using clean Shopify Liquid sections and lightweight vanilla JavaScript."
        />
      );
    case 'shopify':
      return (
        <FlowDiagram
          title="Kerala Ayurveda Digital Ecosystem"
          nodes={[
            { label: 'Modular PDP', sub: 'Flagship Liquid modules', accent: true },
            { label: 'Content Hub', sub: 'Discovery, Reader, Search' },
            { label: 'Dosha Finder', sub: '300 → 40 adaptive model' },
            { label: 'Yoga Sequencer', sub: 'Safety exclusion matrix', accent: true },
          ]}
          footer="Connected commerce PDPs, editorial discovery, referral flows, and guardrail-checked wellness tools."
        />
      );
    case 'poll':
      return (
        <FlowDiagram
          title="IIT Ropar Real-Time Speech-to-Poll"
          nodes={[
            { label: 'Live Audio', sub: 'Speaker stream capture' },
            { label: 'Whisper STT', sub: 'Segmented transcription', accent: true },
            { label: 'LLM Synthesis', sub: 'LangChain / Ollama' },
            { label: 'WebSocket Hub', sub: 'MERN live poll broadcast', accent: true },
          ]}
          footer="Turborepo monorepo streaming live speech transcripts into moderated audience polls."
        />
      );
  }
}
