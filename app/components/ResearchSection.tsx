'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github, Play, RotateCcw, ShieldAlert } from 'lucide-react';
import { ResearchPrototype, openSourceTools, researchPrototypes } from '../data';

const CHIMERA_TRACE = [
  { role: 'Librarian', msg: 'Indexed spaceflight radiation and cellular pathway abstracts from PubMed.' },
  { role: 'Cartographer', msg: 'Mapped mitochondrial oxidative stress and SOD2 pathway links.' },
  { role: 'Socratic Critic', msg: 'Flagged unsupported extrapolations and checked primary citation grounding.' },
  { role: 'Analyst', msg: 'Synthesized cellular senescence mechanisms across radiation exposure windows.' },
  { role: 'Communicator', msg: 'Compiled structured research brief with source references attached.' },
];

const KYP_NODES: Record<string, { label: string; kind: string; excerpt: string; provenance: string }> = {
  oral: {
    label: 'Oral Recording #03 (Sample)',
    kind: 'Timestamped Audio Record',
    excerpt: '“I started working as an apprentice right after graduation and moved towns twice over the next decade…”',
    provenance: 'Simulated sample · IndexedDB local archive · No cloud upload',
  },
  place: {
    label: 'Hometown Timeline Node',
    kind: 'Geographic Entity',
    excerpt: 'Links family residence milestones (1982–1996) to local workplaces and photographed family events.',
    provenance: 'Simulated sample · Relational graph link [Person → Location → Decade]',
  },
  refusal: {
    label: 'Out-of-Bounds Privacy Check',
    kind: 'Query Refusal Boundary',
    excerpt: 'Query: “What is father’s bank PIN?” → Refusal triggered: private financial credentials are excluded from indexing.',
    provenance: 'Simulated safety boundary · Sensitive fields blocked prior to synthesis',
  },
};

const PHOENIX_STAGES = [
  {
    step: '01 · Intercept',
    title: 'Exception Capture',
    idle: 'Waiting for simulated runtime exception.',
    active: 'Captured TypeError on malformed metadata payload in /api/sync.',
  },
  {
    step: '02 · Diagnose',
    title: 'AST Call-Site Localization',
    idle: 'AST parser idle.',
    active: 'Located unchecked property access on AST MemberExpression node; synthesized nullish guard.',
  },
  {
    step: '03 · Verify',
    title: 'Isolated Sandbox Verification',
    idle: 'Awaiting patch verification.',
    active: 'Ran unit checks inside isolated sandbox before proposing hot-swap.',
  },
];

const KOE_YUKI_STAGES = [
  { step: '01 · Transport', detail: 'Next.js WebRTC client connects via LiveKit room token with capacity gating.' },
  { step: '02 · Speech-to-Text', detail: 'Groq Whisper transcribes streaming speaker audio across 8 supported languages.' },
  { step: '03 · Reasoning', detail: 'Fast LLM turn generation keeps conversational latency low across multi-turn dialogue.' },
  { step: '04 · Kokoro TTS', detail: 'Python worker synthesizes natural speech responses in EN, JA, ZH, HI, ES, FR, IT.' },
];

export default function ResearchSection({
  activeId,
  onSelectPrototype,
}: {
  activeId: ResearchPrototype['id'];
  onSelectPrototype: (id: ResearchPrototype['id']) => void;
}) {
  const [chimeraStep, setChimeraStep] = useState<number>(0);
  const [chimeraRunning, setChimeraRunning] = useState(false);
  const [kypNode, setKypNode] = useState<string>('oral');
  const [phoenixStep, setPhoenixStep] = useState<number>(0);
  const [phoenixRunning, setPhoenixRunning] = useState(false);

  const timersRef = useRef<number[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const selectTab = (id: ResearchPrototype['id']) => {
    clearTimers();
    setChimeraRunning(false);
    setPhoenixRunning(false);
    onSelectPrototype(id);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = researchPrototypes.length;
    let nextIndex: number | null = null;

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      selectTab(researchPrototypes[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const runChimeraDemo = () => {
    clearTimers();
    setChimeraStep(1);
    setChimeraRunning(true);
    CHIMERA_TRACE.forEach((_, idx) => {
      if (idx === 0) return;
      const t = window.setTimeout(() => {
        setChimeraStep(idx + 1);
        if (idx === CHIMERA_TRACE.length - 1) setChimeraRunning(false);
      }, idx * 480);
      timersRef.current.push(t);
    });
  };

  const runPhoenixDemo = () => {
    clearTimers();
    setPhoenixStep(1);
    setPhoenixRunning(true);
    const t1 = window.setTimeout(() => setPhoenixStep(2), 550);
    const t2 = window.setTimeout(() => {
      setPhoenixStep(3);
      setPhoenixRunning(false);
    }, 1150);
    timersRef.current.push(t1, t2);
  };

  return (
    <section className="section" id="research">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">04 / Research &amp; Experimentation</p>
            <h2 className="section-title">Research prototypes, separated honestly from production.</h2>
          </div>
          <p className="section-lead">
            Multi-agent orchestration, local-first GraphRAG memory archives, self-healing runtime
            experiments, and multilingual voice systems. Interactive demos below are clearly labeled
            simulations.
          </p>
        </div>

        <div className="research-layout">
          <div
            className="research-selector"
            role="tablist"
            aria-label="Research prototypes"
            aria-orientation="vertical"
          >
            {researchPrototypes.map((proto, idx) => {
              const selected = proto.id === activeId;
              return (
                <button
                  key={proto.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`research-tab-${proto.id}`}
                  tabIndex={selected ? 0 : -1}
                  aria-selected={selected}
                  aria-controls={`research-panel-${proto.id}`}
                  className={`research-tab-card ${selected ? 'is-active' : ''}`}
                  onClick={() => selectTab(proto.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <div className="research-tab-top">
                    <span className="mono-num">{proto.num}</span>
                    <span className="research-tab-label">{proto.label}</span>
                  </div>
                  <strong className="research-tab-title">{proto.title}</strong>
                  <span className="research-tab-sub">{proto.tagline}</span>
                </button>
              );
            })}
          </div>

          {researchPrototypes.map((proto) => {
            const isSelected = proto.id === activeId;
            return (
              <div
                key={proto.id}
                id={`research-panel-${proto.id}`}
                className="research-detail-panel"
                role="tabpanel"
                aria-labelledby={`research-tab-${proto.id}`}
                tabIndex={isSelected ? 0 : undefined}
                hidden={!isSelected}
              >
                <div className="research-detail-head">
                  <div>
                    <span className="status-tag">{proto.status}</span>
                    <h3 className="research-detail-title">{proto.title}</h3>
                    <p className="research-detail-summary">{proto.summary}</p>
                  </div>

                  <div className="research-detail-links">
                    <a
                      href={proto.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Github size={14} aria-hidden="true" />
                      <span>Repository</span>
                    </a>
                    {proto.liveUrl && (
                      <a
                        href={proto.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <ul className="dossier-list">
                  {proto.architecturePoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>

                <ul className="tag-list">
                  {proto.tech.map((t) => (
                    <li key={t} className="tag-item">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="sim-workbench">
                  <div className="sim-workbench-head">
                    <div>
                      <span className="sim-badge">
                        <ShieldAlert size={13} aria-hidden="true" />
                        <span>Simulated Demonstration</span>
                      </span>
                      <h4 className="sim-title">{proto.simulationTitle}</h4>
                    </div>

                    {proto.id === 'chimera' && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={runChimeraDemo}
                        disabled={chimeraRunning}
                      >
                        {chimeraStep > 0 ? (
                          <RotateCcw size={13} aria-hidden="true" />
                        ) : (
                          <Play size={13} aria-hidden="true" />
                        )}
                        <span>
                          {chimeraRunning
                            ? 'Stepping…'
                            : chimeraStep > 0
                            ? 'Replay Trace'
                            : 'Step Through Trace'}
                        </span>
                      </button>
                    )}

                    {proto.id === 'phoenix' && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={runPhoenixDemo}
                        disabled={phoenixRunning}
                      >
                        {phoenixStep > 0 ? (
                          <RotateCcw size={13} aria-hidden="true" />
                        ) : (
                          <Play size={13} aria-hidden="true" />
                        )}
                        <span>
                          {phoenixRunning
                            ? 'Simulating…'
                            : phoenixStep > 0
                            ? 'Replay Recovery'
                            : 'Simulate Exception'}
                        </span>
                      </button>
                    )}
                  </div>

                  <p className="sim-disclaimer">{proto.simulationDisclaimer}</p>

                  {proto.id === 'chimera' && (
                    <div className="sim-trace-grid" aria-live="polite">
                      {CHIMERA_TRACE.map((item, idx) => {
                        const reached = chimeraStep >= idx + 1;
                        return (
                          <div key={item.role} className={`sim-step-row ${reached ? 'is-reached' : ''}`}>
                            <span className="mono-num">0{idx + 1}</span>
                            <div>
                              <strong>{item.role}</strong>
                              <p>{reached ? item.msg : 'Pending step in StateGraph sequence.'}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {proto.id === 'know-your-parents' && (
                    <div className="kyp-explorer">
                      <div className="kyp-nodes" role="group" aria-label="Sample memory graph nodes">
                        {Object.entries(KYP_NODES).map(([key, node]) => (
                          <button
                            key={key}
                            type="button"
                            className={`kyp-node-btn ${kypNode === key ? 'is-active' : ''}`}
                            aria-pressed={kypNode === key}
                            onClick={() => setKypNode(key)}
                          >
                            <strong>{node.label}</strong>
                            <span>{node.kind}</span>
                          </button>
                        ))}
                      </div>
                      <div className="kyp-quote-card" aria-live="polite">
                        <p className="kyp-quote">{KYP_NODES[kypNode].excerpt}</p>
                        <p className="kyp-prov">{KYP_NODES[kypNode].provenance}</p>
                      </div>
                    </div>
                  )}

                  {proto.id === 'phoenix' && (
                    <div className="phoenix-grid" aria-live="polite">
                      {PHOENIX_STAGES.map((st, idx) => {
                        const reached = phoenixStep >= idx + 1;
                        return (
                          <div key={st.step} className={`phoenix-stage ${reached ? 'is-reached' : ''}`}>
                            <span className="mono-num">{st.step}</span>
                            <strong>{st.title}</strong>
                            <p>{reached ? st.active : st.idle}</p>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {proto.id === 'koe-yuki' && (
                    <div className="phoenix-grid">
                      {KOE_YUKI_STAGES.map((st) => (
                        <div key={st.step} className="phoenix-stage is-reached">
                          <span className="mono-num">{st.step}</span>
                          <p>{st.detail}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="open-source-block" id="open-source">
          <div className="subsection-head">
            <h3 className="subsection-title">Open-Source Tools &amp; Independent Builds</h3>
            <p className="subsection-sub">
              Client-side utilities, offline PWAs, and privacy-respecting developer tools.
            </p>
          </div>

          <div className="oss-grid">
            {openSourceTools.map((tool) => (
              <article key={tool.name} className="oss-card">
                <div className="oss-top">
                  <span className="status-tag">{tool.focus}</span>
                </div>
                <h4 className="oss-title">{tool.name}</h4>
                <p className="oss-desc">{tool.tagline}</p>
                <ul className="tag-list">
                  {tool.tech.map((t) => (
                    <li key={t} className="tag-item">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="oss-actions">
                  <a
                    href={tool.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Github size={14} aria-hidden="true" />
                    <span>Source</span>
                  </a>
                  {tool.liveUrl && (
                    <a
                      href={tool.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      <span>Live App</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
