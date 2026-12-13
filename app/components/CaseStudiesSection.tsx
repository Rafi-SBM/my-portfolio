'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Github,
  Layers,
  X,
  ZoomIn,
} from 'lucide-react';
import { CaseStudy, CaseStudyCategory, caseStudies } from '../data';
import ArchitectureDiagram from './ArchitectureDiagram';

const CATEGORIES: { id: CaseStudyCategory; label: string }[] = [
  { id: 'all', label: 'All Case Studies' },
  { id: 'ai-systems', label: 'Applied AI & RAG' },
  { id: 'fullstack-infra', label: 'Full-Stack & Infra' },
  { id: 'commerce-content', label: 'Commerce & Content' },
];

export default function CaseStudiesSection({
  activeCaseStudyId,
  onSelectCaseStudy,
}: {
  activeCaseStudyId: string | null;
  onSelectCaseStudy: (id: string | null) => void;
}) {
  const [category, setCategory] = useState<CaseStudyCategory>('all');
  const [zoomedDiagram, setZoomedDiagram] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const lastDiagramTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filtered =
    category === 'all' ? caseStudies : caseStudies.filter((c) => c.category === category);

  const activeCase: CaseStudy | null =
    activeCaseStudyId ? caseStudies.find((c) => c.id === activeCaseStudyId) ?? null : null;

  const activeIndex = activeCase ? caseStudies.findIndex((c) => c.id === activeCase.id) : -1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeCase && !dialog.open) {
      dialog.showModal();
    } else if (!activeCase && dialog.open) {
      dialog.close();
    }
  }, [activeCase]);

  // Reset the actual scrollable article pane whenever the selected case study changes
  useEffect(() => {
    if (articleRef.current) {
      articleRef.current.scrollTop = 0;
    }
  }, [activeCaseStudyId]);

  useEffect(() => {
    const lb = lightboxRef.current;
    if (!lb) return;
    if (zoomedDiagram && !lb.open) {
      lb.showModal();
    } else if (!zoomedDiagram && lb.open) {
      lb.close();
    }
  }, [zoomedDiagram]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const lb = lightboxRef.current;

    const onCloseCase = () => {
      setZoomedDiagram(null);
      onSelectCaseStudy(null);
    };
    const onCloseLb = () => {
      setZoomedDiagram(null);
      window.requestAnimationFrame(() => {
        lastDiagramTriggerRef.current?.focus();
      });
    };

    dialog?.addEventListener('close', onCloseCase);
    lb?.addEventListener('close', onCloseLb);
    return () => {
      dialog?.removeEventListener('close', onCloseCase);
      lb?.removeEventListener('close', onCloseLb);
    };
  }, [onSelectCaseStudy]);

  const goPrev = () => {
    if (activeIndex > 0) {
      onSelectCaseStudy(caseStudies[activeIndex - 1].id);
    }
  };

  const goNext = () => {
    if (activeIndex >= 0 && activeIndex < caseStudies.length - 1) {
      onSelectCaseStudy(caseStudies[activeIndex + 1].id);
    }
  };

  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">02 / Featured Products &amp; Engineering Case Studies</p>
            <h2 className="section-title">Production systems built to ship and hold up.</h2>
          </div>
          <p className="section-lead">
            Real-world software prioritized over toy experiments. Each dossier documents the
            problem, my individual contribution, technical decisions, challenges, and outcomes.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter case studies by domain">
          {CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? caseStudies.length
                : caseStudies.filter((c) => c.category === cat.id).length;
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`filter-btn ${active ? 'is-active' : ''}`}
                aria-pressed={active}
                onClick={() => setCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="case-grid">
          {filtered.map((cs, idx) => {
            const isLead = idx === 0 && category === 'all';
            const hasDiagramPreview = cs.id === 'tts-blogs' && cs.diagrams && cs.diagrams.length >= 4;

            return (
              <article
                key={cs.id}
                className={`case-card ${isLead ? 'case-card-featured' : ''} ${
                  hasDiagramPreview ? 'case-card-visual' : ''
                }`}
              >
                <div className="case-card-top">
                  <div className="case-meta">
                    <span className="mono-num">{cs.num}</span>
                    <span className="meta-dot" aria-hidden="true">·</span>
                    <span>{cs.organization}</span>
                    <span className="meta-dot" aria-hidden="true">·</span>
                    <span>{cs.period}</span>
                  </div>
                  <span className="status-tag">{cs.environment}</span>
                </div>

                <h3 className="case-title">{cs.title}</h3>
                <p className="case-subtitle">{cs.subtitle}</p>

                {isLead ? (
                  <>
                    <div className="case-snapshot">
                      <div>
                        <span className="snapshot-label">Problem</span>
                        <p className="snapshot-text">{cs.problem}</p>
                      </div>
                      <div>
                        <span className="snapshot-label">My Contribution</span>
                        <p className="snapshot-text">{cs.contribution}</p>
                      </div>
                    </div>
                    <div className="case-inline-diagram">
                      <ArchitectureDiagram type={cs.diagramType} />
                    </div>
                  </>
                ) : hasDiagramPreview ? (
                  <div className="case-visual-split">
                    <div className="case-brief">
                      <span className="snapshot-label">Engineering Focus</span>
                      <p className="snapshot-text">{cs.approach}</p>
                    </div>
                    <button
                      type="button"
                      className="case-preview-thumb"
                      onClick={() => onSelectCaseStudy(cs.id)}
                    >
                      <img
                        src={cs.diagrams![3].src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="case-preview-label">
                        Inspect {cs.title} architecture diagrams · 5 artifacts
                      </span>
                    </button>
                  </div>
                ) : (
                  <dl className="case-summary-pair">
                    <div>
                      <dt>My Role</dt>
                      <dd>{cs.role}</dd>
                    </div>
                    <div>
                      <dt>Outcome</dt>
                      <dd>{cs.outcomes[0]}</dd>
                    </div>
                  </dl>
                )}

                <ul className="tag-list" aria-label="Technologies used">
                  {cs.tech.slice(0, isLead ? 6 : 4).map((t) => (
                    <li key={t} className="tag-item">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="case-card-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onSelectCaseStudy(cs.id)}
                  >
                    <BookOpen size={14} aria-hidden="true" />
                    <span>Read Case Study</span>
                  </button>

                  {cs.liveUrl && (
                    <a
                      href={cs.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <span>{cs.liveLabel || 'Live Product'}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}

                  {cs.sourceUrl && (
                    <a
                      href={cs.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      <Github size={14} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="dossier-dialog"
        aria-labelledby="dossier-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) onSelectCaseStudy(null);
        }}
      >
        {activeCase && (
          <div className="dossier-shell">
            <div className="dossier-topbar">
              <div className="dossier-topbar-meta">
                <span className="mono-num">Case Study {activeCase.num}</span>
                <span className="meta-dot" aria-hidden="true">·</span>
                <span>{activeCase.organization}</span>
                <span className="meta-dot" aria-hidden="true">·</span>
                <span>{activeCase.period}</span>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => onSelectCaseStudy(null)}
                aria-label="Close case study dialog"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="dossier-mobile-nav">
              <label htmlFor="mobile-case-select" className="dossier-mobile-label">
                Case Study
              </label>
              <select
                id="mobile-case-select"
                className="dossier-mobile-select"
                value={activeCase.id}
                onChange={(e) => onSelectCaseStudy(e.target.value)}
              >
                {caseStudies.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.num} — {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="dossier-body">
              <aside className="dossier-sidebar" aria-label="All case studies">
                <div className="dossier-sidebar-title">
                  <Layers size={14} aria-hidden="true" />
                  <span>All Case Studies</span>
                </div>
                <ul className="dossier-nav-list">
                  {caseStudies.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={`dossier-nav-btn ${item.id === activeCase.id ? 'is-active' : ''}`}
                        onClick={() => onSelectCaseStudy(item.id)}
                      >
                        <span className="mono-num">{item.num}</span>
                        <span className="dossier-nav-name">{item.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </aside>

              <article ref={articleRef} className="dossier-article" tabIndex={0}>
                <header className="dossier-header">
                  <div className="dossier-badges">
                    <span className="status-tag">{activeCase.environment}</span>
                    <span className="tag-item">{activeCase.role}</span>
                    <span className="tag-item">{activeCase.categoryLabel}</span>
                  </div>
                  <h2 id="dossier-title" className="dossier-title">
                    {activeCase.title}
                  </h2>
                  <p className="dossier-subtitle">{activeCase.subtitle}</p>

                  {(activeCase.liveUrl || activeCase.sourceUrl || activeCase.relatedLinks) && (
                    <div className="dossier-links">
                      {activeCase.liveUrl && (
                        <a
                          href={activeCase.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          <span>{activeCase.liveLabel || 'Visit Live Product'}</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                      {activeCase.sourceUrl && (
                        <a
                          href={activeCase.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          <Github size={14} aria-hidden="true" />
                          <span>View Source</span>
                        </a>
                      )}
                      {activeCase.relatedLinks?.map((rl) => (
                        <a
                          key={rl.url}
                          href={rl.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          <span>{rl.label}</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </header>

                <ArchitectureDiagram type={activeCase.diagramType} />

                <div className="dossier-grid-two">
                  <section className="dossier-block">
                    <h3>01. Problem</h3>
                    <p>{activeCase.problem}</p>
                  </section>
                  <section className="dossier-block">
                    <h3>02. Context</h3>
                    <p>{activeCase.context}</p>
                  </section>
                  <section className="dossier-block">
                    <h3>03. Individual Contribution</h3>
                    <p>{activeCase.contribution}</p>
                  </section>
                  <section className="dossier-block">
                    <h3>04. Engineering Approach</h3>
                    <p>{activeCase.approach}</p>
                  </section>
                </div>

                <section className="dossier-block">
                  <h3>05. Key Technical Decisions</h3>
                  <ul className="dossier-list">
                    {activeCase.decisions.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </section>

                <div className="dossier-grid-two">
                  <section className="dossier-block">
                    <h3>06. Challenges Encountered</h3>
                    <ul className="dossier-list">
                      {activeCase.challenges.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </section>
                  <section className="dossier-block">
                    <h3>07. Outcomes</h3>
                    <ul className="dossier-list">
                      {activeCase.outcomes.map((o) => (
                        <li key={o}>{o}</li>
                      ))}
                    </ul>
                  </section>
                </div>

                {activeCase.diagrams && activeCase.diagrams.length > 0 && (
                  <section className="dossier-block">
                    <h3>08. Architecture &amp; Sequence Artifacts</h3>
                    <div className="dossier-diagrams-grid">
                      {activeCase.diagrams.map((diag) => (
                        <button
                          key={diag.src}
                          type="button"
                          className="dossier-diagram-card"
                          onClick={(e) => {
                            lastDiagramTriggerRef.current = e.currentTarget;
                            setZoomedDiagram(diag);
                          }}
                        >
                          <img src={diag.src} alt={diag.alt} loading="lazy" />
                          <span className="dossier-diagram-caption">
                            <span>{diag.caption}</span>
                            <ZoomIn size={14} aria-hidden="true" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                <section className="dossier-block">
                  <h3>{activeCase.diagrams ? '09.' : '08.'} Technologies Used</h3>
                  <ul className="tag-list">
                    {activeCase.tech.map((t) => (
                      <li key={t} className="tag-item">
                        {t}
                      </li>
                    ))}
                  </ul>
                </section>
              </article>
            </div>

            <footer className="dossier-footer">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={activeIndex <= 0}
                onClick={goPrev}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="mono-num">
                {activeIndex + 1} / {caseStudies.length}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={activeIndex >= caseStudies.length - 1}
                onClick={goNext}
              >
                <span>Next</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </footer>
          </div>
        )}
      </dialog>

      <dialog
        ref={lightboxRef}
        className="lightbox-dialog"
        aria-label={zoomedDiagram ? zoomedDiagram.alt : 'Architecture diagram preview'}
        onClick={(e) => {
          if (e.target === lightboxRef.current) setZoomedDiagram(null);
        }}
      >
        {zoomedDiagram && (
          <div className="lightbox-inner">
            <div className="lightbox-bar">
              <p className="lightbox-caption">{zoomedDiagram.caption}</p>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setZoomedDiagram(null)}
                aria-label="Close diagram preview"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <img src={zoomedDiagram.src} alt={zoomedDiagram.alt} className="lightbox-img" />
          </div>
        )}
      </dialog>
    </section>
  );
}
