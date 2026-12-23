'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Compass,
  Database,
  ExternalLink,
  FlaskConical,
  GitBranch,
  HelpCircle,
  Microscope
} from 'lucide-react';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { sound } from './AudioEngine';
import {
  activeResearchProgram,
  type VerificationStatus
} from '../content/research';

const STATUS_CLASS: Record<VerificationStatus, string> = {
  'IN PROGRESS': 'status-badge-progress',
  PROPOSED: 'status-badge-proposed',
  EXPLORATORY: 'status-badge-exploratory'
};

export default function ResearchLabView() {
  const [logFilter, setLogFilter] = useState<'ALL' | VerificationStatus>('ALL');

  const filteredLogs = activeResearchProgram.experimentLogs.filter(
    (log) => logFilter === 'ALL' || log.status === logFilter
  );

  return (
    <>
      <SiteHeader />

      <main id="content" className="subpage-shell">
        <div className="subpage-container">
          <nav className="breadcrumb-row" aria-label="Breadcrumb">
            <Link href="/" onClick={() => sound.click()}>
              <ArrowLeft size={14} style={{ display: 'inline', marginRight: 6 }} />
              Portfolio Overview
            </Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumb-current">Research Lab</span>
          </nav>

          {/* RESEARCH LAB HERO */}
          <header className="case-hero-panel research-hero-accent">
            <span className="tool-highlight-badge">{activeResearchProgram.tag}</span>
            <h1 className="case-hero-title">{activeResearchProgram.title}</h1>
            <p className="case-hero-lead">{activeResearchProgram.subtitle}</p>

            <div className="research-rigor-banner" role="note" aria-label="Scientific Rigor Disclaimer">
              <AlertTriangle size={18} className="text-amber shrink-icon" />
              <p>{activeResearchProgram.disclaimer}</p>
            </div>

            <div className="case-hero-actions">
              <Link
                href="/journal/"
                className="launch-card-btn launch-primary-btn"
                onClick={() => sound.click()}
              >
                <BookOpen size={15} />
                <span>Read Research Journal</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link
                href="/projects/know-your-parents/"
                className="hero-secondary-btn"
                onClick={() => sound.click()}
              >
                <span>Memory Prototype: Know Your Parents</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link
                href="/projects/contextforge/"
                className="hero-secondary-btn"
                onClick={() => sound.click()}
              >
                <span>Memory Runtime: ContextForge</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </header>

          {/* SCIENTIFIC BACKGROUND & PROBLEM STATEMENT */}
          <section className="case-grid-two" aria-label="Scientific Background and Problem">
            <article className="case-panel">
              <span className="case-section-kicker">01 // SCIENTIFIC BACKGROUND</span>
              <h2>Why Connectome Versioning Matters</h2>
              <div className="case-stack-list">
                {activeResearchProgram.scientificBackground.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>

            <article className="case-panel">
              <span className="case-section-kicker">02 // RESEARCH PROBLEM STATEMENT</span>
              <h2>Reproducibility Under Evolutionary Revisions</h2>
              <p className="research-problem-quote">{activeResearchProgram.researchProblem}</p>
              <div className="research-bridge-note">
                <h3>Connection to Lifelong Mission: Digital Immortality</h3>
                <p>
                  Preserving complex neural or personal memory abstractions across decades faces an
                  identical systems problem: <strong>substrate and schema evolution</strong>. Before
                  higher-level cognitive preservation can ever be trustworthy, archives and circuit
                  analyses must survive version updates without silent semantic drift.
                </p>
              </div>
            </article>
          </section>

          {/* RESEARCH OBJECTIVES */}
          <section className="case-panel case-wide-panel" aria-label="Research Objectives">
            <span className="case-section-kicker">03 // RESEARCH OBJECTIVES</span>
            <h2>Formal Sub-Problems &amp; Maturity Status</h2>
            <div className="research-objectives-grid">
              {activeResearchProgram.objectives.map((obj) => (
                <article key={obj.id} className="research-objective-card">
                  <div className="objective-top-row">
                    <span className="objective-id">{obj.id}</span>
                    <span className={`research-status-tag ${STATUS_CLASS[obj.status]}`}>
                      {obj.status}
                    </span>
                  </div>
                  <h3>{obj.title}</h3>
                  <p>{obj.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* PROPOSED METHODOLOGY */}
          <section className="case-panel case-wide-panel" aria-label="Proposed Methodology">
            <span className="case-section-kicker">04 // PROPOSED METHODOLOGY (PROPOSED PIPELINE ARCHITECTURE)</span>
            <h2>Four-Stage Self-Healing Circuit DAG</h2>
            <div className="case-modules-grid">
              {activeResearchProgram.methodology.map((m) => (
                <article key={m.step} className="case-module-card">
                  <div className="methodology-step-row">
                    <GitBranch size={15} className="text-purple" />
                    <span className="methodology-step-num">STAGE {m.step}</span>
                  </div>
                  <h3>{m.stage}</h3>
                  <p>{m.detail}</p>
                </article>
              ))}
            </div>
          </section>

          {/* RELEVANT DATASETS */}
          <section className="case-panel case-wide-panel" aria-label="Reference Connectome Datasets">
            <span className="case-section-kicker">05 // RELEVANT PUBLIC DATASETS</span>
            <h2>External Open Connectomics Benchmarks (Consortium-Published)</h2>
            <div className="datasets-grid">
              {activeResearchProgram.datasets.map((ds) => (
                <article key={ds.name} className="dataset-card">
                  <div className="dataset-top-row">
                    <Database size={16} className="text-cyan" />
                    <span className="dataset-status-note">{ds.statusNote}</span>
                  </div>
                  <h3>{ds.name}</h3>
                  <div className="dataset-specs">
                    <span>
                      <strong>Organism:</strong> {ds.organism}
                    </span>
                    <span>
                      <strong>Scale:</strong> {ds.scale}
                    </span>
                    <span>
                      <strong>Attribution:</strong> {ds.consortium}
                    </span>
                  </div>
                  <p>{ds.relevance}</p>
                  <a
                    href={ds.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tool-github-link"
                    onClick={() => sound.click()}
                  >
                    Visit Consortium Portal <ExternalLink size={13} />
                  </a>
                </article>
              ))}
            </div>
          </section>

          {/* ROADMAP & OPEN QUESTIONS */}
          <section className="case-grid-two" aria-label="Roadmap and Limitations">
            <article className="case-panel">
              <span className="case-section-kicker">06 // RESEARCH ROADMAP &amp; CURRENT PROGRESS</span>
              <h2>Phased Investigation Plan</h2>
              <div className="roadmap-stack">
                {activeResearchProgram.roadmap.map((r) => (
                  <div key={r.phase} className="roadmap-item">
                    <div className="objective-top-row">
                      <span className="roadmap-phase">{r.phase}</span>
                      <span className={`research-status-tag ${STATUS_CLASS[r.status]}`}>
                        {r.status}
                      </span>
                    </div>
                    <h3>{r.title}</h3>
                    <p className="text-muted">Target Deliverable: {r.deliverable}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="case-panel">
              <span className="case-section-kicker">07 // OPEN QUESTIONS &amp; LIMITATIONS</span>
              <h2>Scientific Boundaries &amp; Skepticism</h2>
              <ul className="case-check-list">
                {activeResearchProgram.openQuestions.map((q) => (
                  <li key={q}>
                    <HelpCircle size={16} className="text-purple shrink-icon" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </article>
          </section>

          {/* EXPERIMENT LOGS */}
          <section className="case-panel case-wide-panel" aria-label="Experiment Logs">
            <div className="tier-header-row">
              <div>
                <span className="case-section-kicker">08 // EXPERIMENT LOGS &amp; EXPLORATORY NOTES</span>
                <h2>Lab Notebook Tracking</h2>
              </div>

              <div className="engineering-filter-chips" role="group" aria-label="Filter experiment logs">
                {(['ALL', 'IN PROGRESS', 'PROPOSED', 'EXPLORATORY'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    className={`category-chip-btn ${logFilter === status ? 'active' : ''}`}
                    aria-pressed={logFilter === status}
                    onClick={() => {
                      sound.click();
                      setLogFilter(status);
                    }}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="experiment-logs-stack">
              {filteredLogs.map((log) => (
                <article key={log.id} className="experiment-log-card">
                  <div className="experiment-log-meta">
                    <span className="objective-id">
                      <Microscope size={13} style={{ display: 'inline', marginRight: 5 }} />
                      {log.id}
                    </span>
                    <span className="flagship-timeframe">{log.date}</span>
                    <span className={`research-status-tag ${STATUS_CLASS[log.status]}`}>
                      {log.status}
                    </span>
                  </div>
                  <h3>{log.title}</h3>
                  <p>
                    <strong>Hypothesis:</strong> {log.hypothesis}
                  </p>
                  <p className="text-muted">
                    <strong>Current Status &amp; Observation:</strong> {log.observation}
                  </p>
                  {log.relatedJournalSlug && (
                    <Link
                      href={`/journal/${log.relatedJournalSlug}/`}
                      className="case-study-cta-link"
                      onClick={() => sound.click()}
                    >
                      <FlaskConical size={13} /> Read Full Research Note <ArrowUpRight size={13} />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* LITERATURE REFERENCES */}
          <section className="case-panel case-wide-panel" aria-label="References and Literature">
            <span className="case-section-kicker">09 // FOUNDATIONAL REFERENCES</span>
            <h2>Peer-Reviewed Papers &amp; Systems Lineage</h2>
            <div className="references-list">
              {activeResearchProgram.references.map((ref) => (
                <article key={ref.title} className="reference-row">
                  <Compass size={16} className="text-cyan shrink-icon" />
                  <div>
                    <p className="reference-citation">
                      <strong>{ref.authors}</strong> ({ref.year}). <em>{ref.title}</em>. {ref.venue}.
                    </p>
                    <p className="text-muted">{ref.roleInLab}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
