'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  FlaskConical
} from 'lucide-react';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { sound } from './AudioEngine';
import { DataTable, VersionDriftChart } from './ResearchFigures';
import type { JournalEntry } from '../content/research';
import { getProjectBySlug } from '../content/projects';

interface JournalArticleViewProps {
  entry: JournalEntry;
  prevEntry: JournalEntry | null;
  nextEntry: JournalEntry | null;
}

export default function JournalArticleView({
  entry,
  prevEntry,
  nextEntry
}: JournalArticleViewProps) {
  return (
    <>
      <SiteHeader />

      <main id="content" className="subpage-shell">
        <div className="subpage-container article-narrow-container">
          <nav className="breadcrumb-row" aria-label="Breadcrumb">
            <Link href="/" onClick={() => sound.click()}>
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/journal/" onClick={() => sound.click()}>
              Journal
            </Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumb-current">{entry.category}</span>
          </nav>

          <article className="journal-article-shell">
            <header className="case-hero-panel">
              <div className="case-meta-badges">
                <span className="tool-highlight-badge">{entry.category}</span>
                <span className="case-status-pill">
                  <Calendar size={12} style={{ display: 'inline', marginRight: 5 }} />
                  {entry.publishedAt}
                </span>
                <span className="case-timeframe-pill">
                  <Clock size={12} style={{ display: 'inline', marginRight: 5 }} />
                  {entry.readingTime}
                </span>
              </div>

              <h1 className="case-hero-title">{entry.title}</h1>
              <p className="case-hero-lead">{entry.summary}</p>

              <div className="case-tech-tags">
                {entry.tags.map((t) => (
                  <span key={t} className="launch-tech-pill">
                    #{t}
                  </span>
                ))}
              </div>
            </header>

            <section className="case-panel" aria-label="Key Takeaways">
              <span className="case-section-kicker">KEY ENGINEERING &amp; RESEARCH TAKEAWAYS</span>
              <ul className="case-check-list">
                {entry.takeaways.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} className="text-emerald shrink-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="article-body-sections">
              {entry.sections.map((sec) => (
                <section key={sec.heading} className="article-body-block">
                  <h2>{sec.heading}</h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}

                  {sec.table && <DataTable {...sec.table} />}
                  {sec.figure === 'version-drift' && <VersionDriftChart />}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="article-bullet-list">
                      {sec.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {sec.links && sec.links.length > 0 && (
                    <div className="article-refs-row" aria-label="Primary References">
                      {sec.links.map((refLink) => (
                        <a
                          key={refLink.url}
                          href={refLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="article-ref-link"
                          onClick={() => sound.click()}
                        >
                          <span>{refLink.label}</span>
                          <ArrowUpRight size={13} />
                        </a>
                      ))}
                    </div>
                  )}

                  {sec.subsections && sec.subsections.length > 0 && (
                    <div className="article-subsections-stack">
                      {sec.subsections.map((sub) => (
                        <div key={sub.subheading} className="article-subsection-card">
                          <h3>{sub.subheading}</h3>
                          {sub.paragraphs?.map((sp, sIdx) => (
                            <p key={sIdx}>{sp}</p>
                          ))}
                          {sub.bullets && sub.bullets.length > 0 && (
                            <ul className="article-bullet-list">
                              {sub.bullets.map((sb, sbIdx) => (
                                <li key={sbIdx}>{sb}</li>
                              ))}
                            </ul>
                          )}
                          {sub.links && sub.links.length > 0 && (
                            <div className="article-refs-row">
                              {sub.links.map((refLink) => (
                                <a
                                  key={refLink.url}
                                  href={refLink.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="article-ref-link"
                                  onClick={() => sound.click()}
                                >
                                  <span>{refLink.label}</span>
                                  <ArrowUpRight size={13} />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {entry.relatedProjectSlugs.length > 0 && (
              <section className="case-panel" aria-label="Cross-Linked Systems">
                <span className="case-section-kicker">CROSS-LINKED CASE STUDIES &amp; LAB</span>
                <div className="related-journal-grid">
                  {entry.relatedProjectSlugs.map((slug) => {
                    const project = getProjectBySlug(slug);
                    if (!project) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/projects/${slug}/`}
                        className="related-journal-card"
                        onClick={() => sound.click()}
                      >
                        <div className="related-journal-meta">
                          <span>{project.tier.toUpperCase()}</span>
                          <span>{project.status}</span>
                        </div>
                        <h3>{project.shortTitle}</h3>
                        <p>{project.tagline}</p>
                      </Link>
                    );
                  })}
                  <Link
                    href="/research/"
                    className="related-journal-card"
                    onClick={() => sound.click()}
                  >
                    <div className="related-journal-meta">
                      <span>RESEARCH LAB</span>
                      <span>ACTIVE PROGRAM</span>
                    </div>
                    <h3>
                      <FlaskConical size={14} style={{ display: 'inline', marginRight: 6 }} />
                      Versioned Connectome Circuit Lab
                    </h3>
                    <p>Explore the full research roadmap, public datasets, and experiment logs.</p>
                  </Link>
                </div>
              </section>
            )}
          </article>

          <nav className="case-pagination-bar" aria-label="Journal navigation">
            {prevEntry ? (
              <Link
                href={`/journal/${prevEntry.slug}/`}
                className="case-page-link"
                onClick={() => sound.click()}
              >
                <ArrowLeft size={16} />
                <div>
                  <span>Previous Note</span>
                  <strong>{prevEntry.title}</strong>
                </div>
              </Link>
            ) : (
              <Link href="/journal/" className="case-page-link" onClick={() => sound.click()}>
                <ArrowLeft size={16} />
                <div>
                  <span>Journal Index</span>
                  <strong>All Notes</strong>
                </div>
              </Link>
            )}

            {nextEntry ? (
              <Link
                href={`/journal/${nextEntry.slug}/`}
                className="case-page-link case-page-next"
                onClick={() => sound.click()}
              >
                <div>
                  <span>Next Note</span>
                  <strong>{nextEntry.title}</strong>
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
                  <span>Explore Lab</span>
                  <strong>Connectomes Research</strong>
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
