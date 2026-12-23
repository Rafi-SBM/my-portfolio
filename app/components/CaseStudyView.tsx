'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Lock,
  ShieldAlert,
  Wrench
} from 'lucide-react';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { sound } from './AudioEngine';
import { getProjectBySlug, type CuratedProject } from '../content/projects';
import { journalEntries } from '../content/research';

const SystemPlayground = dynamic(() => import('./SystemPlayground'), { ssr: false });

interface CaseStudyViewProps {
  project: CuratedProject;
  prevProject: CuratedProject | null;
  nextProject: CuratedProject | null;
}

export default function CaseStudyView({
  project,
  prevProject,
  nextProject
}: CaseStudyViewProps) {
  const relatedNotes = journalEntries.filter((j) =>
    j.relatedProjectSlugs.includes(project.slug)
  );
  const relatedProjects = (project.relatedProjectSlugs ?? [])
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is CuratedProject => Boolean(p));
  const researchConnections = project.researchConnections ?? [];

  return (
    <>
      <SiteHeader />

      <main id="content" className="subpage-shell">
        <div className="subpage-container">
          <nav className="breadcrumb-row" aria-label="Breadcrumb">
            <Link href="/" onClick={() => sound.click()}>
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects/" onClick={() => sound.click()}>
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumb-current">{project.shortTitle}</span>
          </nav>

          {/* CASE STUDY HERO */}
          <header className="case-hero-panel">
            <div className="case-meta-badges">
              <span className="tool-highlight-badge">
                {project.tier === 'flagship' ? 'FLAGSHIP CASE STUDY' : 'ENGINEERING SPEC'} · {project.number}
              </span>
              <span className="case-status-pill">{project.status}</span>
              <span className="case-timeframe-pill">{project.timeframe}</span>
            </div>

            <h1 className="case-hero-title">{project.title}</h1>
            <p className="case-hero-lead">{project.tagline}</p>

            <div className="case-highlights-strip">
              <div className="case-highlight-cell">
                <span>Role</span>
                <strong>{project.role}</strong>
              </div>
              {project.highlights.map((hl) => (
                <div key={hl.label} className="case-highlight-cell">
                  <span>{hl.label}</span>
                  <strong>{hl.value}</strong>
                </div>
              ))}
            </div>

            <div className="case-hero-actions">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    link.kind === 'live'
                      ? 'launch-card-btn launch-primary-btn'
                      : 'hero-secondary-btn'
                  }
                  onClick={() => sound.click()}
                >
                  {link.kind === 'github' ? <Github size={15} /> : <ExternalLink size={15} />}
                  <span>{link.label}</span>
                  <ArrowUpRight size={14} />
                </a>
              ))}

              {(project.links.length === 0 || project.classificationLabel) && (
                <span className="private-repo-pill">
                  <Lock size={14} />{' '}
                  {project.classificationLabel || project.classification}
                </span>
              )}
            </div>
          </header>

          {/* 01 & 02: PROBLEM + CONTEXT + ROLE */}
          <section className="case-grid-two" aria-label="Problem and Context">
            <article className="case-panel">
              <span className="case-section-kicker">01 // PROBLEM STATEMENT</span>
              <h2>Why This System Needed to Exist</h2>
              <p>{project.problem}</p>
            </article>

            <article className="case-panel">
              <span className="case-section-kicker">02 // PROJECT CONTEXT &amp; OVERVIEW</span>
              <h2>Operating Constraints &amp; Environment</h2>
              <p>{project.context}</p>
              <p className="case-summary-note">{project.summary}</p>
            </article>
          </section>

          {/* 03: INDIVIDUAL CONTRIBUTIONS VS TEAM SCOPE */}
          <section className="case-panel case-wide-panel" aria-label="Role and Contributions">
            <span className="case-section-kicker">03 // MY ROLE &amp; CONTRIBUTIONS</span>
            <h2>Individual Ownership vs. Team Attribution</h2>
            <div className="case-ownership-grid">
              <div>
                <h3>Direct Contributions ({project.role})</h3>
                <ul className="case-check-list">
                  {project.contributions.map((c) => (
                    <li key={c}>
                      <CheckCircle2 size={16} className="text-cyan shrink-icon" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="case-team-box">
                <h3>Team &amp; Scope Boundary</h3>
                <p>{project.teamContext}</p>
              </div>
            </div>
          </section>

          {/* 04: TECHNICAL ARCHITECTURE */}
          <section className="case-panel case-wide-panel" aria-label="Technical Architecture">
            <span className="case-section-kicker">04 // TECHNICAL ARCHITECTURE</span>
            <h2>System Design &amp; Core Modules</h2>
            <p className="case-arch-lead">{project.architectureSummary}</p>

            {project.architectureModules.length > 0 && (
              <div className="case-modules-grid">
                {project.architectureModules.map((mod) => (
                  <article key={mod.title} className="case-module-card">
                    <div className="case-module-icon">
                      <Cpu size={16} className="text-cyan" />
                    </div>
                    <h3>{mod.title}</h3>
                    <p>{mod.detail}</p>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* 05 & 06: DECISIONS & CHALLENGES */}
          {(project.decisions.length > 0 || project.challenges.length > 0) && (
            <section className="case-grid-two" aria-label="Decisions and Challenges">
              {project.decisions.length > 0 && (
                <article className="case-panel">
                  <span className="case-section-kicker">05 // ENGINEERING DECISIONS &amp; TRADE-OFFS</span>
                  <h2>Key Architectural Calls</h2>
                  <div className="case-stack-list">
                    {project.decisions.map((d) => (
                      <div key={d.decision} className="case-decision-item">
                        <h3>{d.decision}</h3>
                        <p>
                          <strong>Rationale:</strong> {d.rationale}
                        </p>
                        <p className="text-muted">
                          <strong>Trade-off:</strong> {d.tradeoff}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              )}

              {project.challenges.length > 0 && (
                <article className="case-panel">
                  <span className="case-section-kicker">06 // CHALLENGES &amp; SOLUTIONS</span>
                  <h2>Failure Modes Addressed</h2>
                  <div className="case-stack-list">
                    {project.challenges.map((ch) => (
                      <div key={ch.challenge} className="case-decision-item">
                        <h3>
                          <ShieldAlert size={14} className="text-amber inline-icon" /> {ch.challenge}
                        </h3>
                        <p>
                          <Wrench size={14} className="text-emerald inline-icon" />{' '}
                          <strong>Resolution:</strong> {ch.solution}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              )}
            </section>
          )}

          {/* 07 & 08: OUTCOMES + STACK */}
          <section className="case-grid-two" aria-label="Outcomes and Tech Stack">
            <article className="case-panel">
              <span className="case-section-kicker">07 // VERIFIED OUTCOMES</span>
              <h2>Observed Status &amp; Deliverables</h2>
              <ul className="case-check-list">
                {project.outcomes.map((o) => (
                  <li key={o}>
                    <CheckCircle2 size={16} className="text-emerald shrink-icon" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="case-panel">
              <span className="case-section-kicker">08 // TECHNOLOGY STACK</span>
              <h2>Tools &amp; Runtime Dependencies</h2>
              <div className="case-tech-tags">
                {project.tech.map((t) => (
                  <span key={t} className="launch-tech-pill">
                    {t}
                  </span>
                ))}
              </div>
              <div className="case-status-box">
                <Layers size={15} className="text-cyan" />
                <span>
                  Current Status: <strong>{project.status}</strong> ({project.timeframe})
                </span>
              </div>
            </article>
          </section>

          {/* 09: VISUAL EVIDENCE / INTERACTIVE DEMONSTRATION */}
          {project.visualEvidence.length > 0 && (
            <section className="case-panel case-wide-panel" aria-label="Visual Evidence and Demonstrations">
              <span className="case-section-kicker">09 // VISUAL EVIDENCE &amp; INTERACTIVE DEMO</span>
              <h2>System Artifacts &amp; Simulated Demonstrations</h2>
              <div className="case-evidence-grid">
                {project.visualEvidence.map((item, idx) => (
                  <div key={`${item.caption}-${idx}`} className="case-evidence-card">
                    {item.type === 'playground' && item.playgroundType ? (
                      <div className="case-playground-shell">
                        <SystemPlayground visual={item.playgroundType} />
                      </div>
                    ) : item.src ? (
                      <div className="case-image-shell">
                        <img src={item.src} alt={item.caption} />
                      </div>
                    ) : null}
                    <p className="case-evidence-caption">{item.caption}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* CONNECTED SYSTEMS & RESEARCH LINKS */}
          {(relatedProjects.length > 0 || researchConnections.length > 0) && (
            <section className="case-panel case-wide-panel" aria-label="Connected Systems and Research">
              <span className="case-section-kicker">CONNECTED SYSTEMS &amp; RESEARCH</span>
              <h2>Related Architectures &amp; Mission Context</h2>
              <div className="related-journal-grid">
                {researchConnections.map((conn) => (
                  <Link
                    key={conn.href}
                    href={conn.href}
                    className="related-journal-card"
                    onClick={() => sound.click()}
                  >
                    <div className="related-journal-meta">
                      <span>Research Link</span>
                      <span>Mission &amp; Lab</span>
                    </div>
                    <h3>{conn.label}</h3>
                    <p>{conn.desc}</p>
                  </Link>
                ))}
                {relatedProjects.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/projects/${rel.slug}/`}
                    className="related-journal-card"
                    onClick={() => sound.click()}
                  >
                    <div className="related-journal-meta">
                      <span>{rel.tier.toUpperCase()}</span>
                      <span>{rel.timeframe}</span>
                    </div>
                    <h3>{rel.shortTitle}</h3>
                    <p>{rel.tagline}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* RELATED JOURNAL ARTICLES */}
          {relatedNotes.length > 0 && (
            <section className="case-panel case-wide-panel" aria-label="Related Journal Notes">
              <span className="case-section-kicker">RELATED RESEARCH &amp; ENGINEERING NOTES</span>
              <h2>Written Deep Dives Connected to This System</h2>
              <div className="related-journal-grid">
                {relatedNotes.map((entry) => (
                  <Link
                    key={entry.slug}
                    href={`/journal/${entry.slug}/`}
                    className="related-journal-card"
                    onClick={() => sound.click()}
                  >
                    <div className="related-journal-meta">
                      <span>{entry.category}</span>
                      <span>{entry.publishedAt}</span>
                    </div>
                    <h3>{entry.title}</h3>
                    <p>{entry.summary}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* PREV / NEXT NAVIGATION */}
          <nav className="case-pagination-bar" aria-label="Case study pagination">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}/`}
                className="case-page-link"
                onClick={() => sound.click()}
              >
                <ArrowLeft size={16} />
                <div>
                  <span>Previous Case Study</span>
                  <strong>{prevProject.shortTitle}</strong>
                </div>
              </Link>
            ) : (
              <Link
                href="/projects/"
                className="case-page-link"
                onClick={() => sound.click()}
              >
                <ArrowLeft size={16} />
                <div>
                  <span>Directory</span>
                  <strong>All Projects</strong>
                </div>
              </Link>
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}/`}
                className="case-page-link case-page-next"
                onClick={() => sound.click()}
              >
                <div>
                  <span>Next Case Study</span>
                  <strong>{nextProject.shortTitle}</strong>
                </div>
                <ArrowRight size={16} />
              </Link>
            ) : (
              <Link
                href="/research/"
                className="case-page-link case-page-next"
                onClick={() => sound.click()}
              >
                <div>
                  <span>Continue Exploring</span>
                  <strong>Research Lab</strong>
                </div>
                <ArrowRight size={16} />
              </Link>
            )}
          </nav>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
