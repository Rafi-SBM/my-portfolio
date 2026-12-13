'use client';

import {
  ArrowUpRight,
  Github,
  CheckCircle2
} from 'lucide-react';
import SystemPlayground from './SystemPlayground';
import { featured, FeaturedSystem } from '../data';
import { sound } from './AudioEngine';

interface SystemCardProps {
  system: FeaturedSystem;
}

function SystemStackCard({ system }: SystemCardProps) {
  return (
    <article
      id={`system-${system.index}`}
      className={`launch-system-card launch-card-${system.visual}`}
    >
      <div className="launch-card-grid">
        <div className="launch-card-left">
          <div className="launch-card-top-meta">
            <span className="launch-card-big-num">{system.index}</span>
            <div className="launch-card-tag-wrapper">
              <span className="launch-card-eyebrow">{system.eyebrow}</span>
              <span className="launch-card-status-badge">
                <span className="status-pulse-dot" />
                {system.status}
              </span>
            </div>
          </div>

          <h3 className="launch-card-title">{system.title}</h3>
          <p className="launch-card-summary">{system.summary}</p>

          <div className="launch-card-metrics-table">
            {system.stats.map((st, i) => (
              <div key={i} className="launch-metric-cell">
                <span className="launch-metric-val">{st.val}</span>
                <span className="launch-metric-lbl">{st.label}</span>
              </div>
            ))}
          </div>

          <div className="launch-card-specs-list">
            {system.details.map((detail, idx) => (
              <div key={idx} className="launch-spec-row">
                <CheckCircle2 size={15} className="launch-spec-check" />
                <span className="launch-spec-text">{detail}</span>
              </div>
            ))}
          </div>

          <div className="launch-card-footer">
            <div className="launch-card-actions">
              {system.github && (
                <a
                  href={system.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="launch-card-btn launch-primary-btn"
                  onClick={() => sound.click()}
                  onMouseEnter={() => sound.hover()}
                >
                  <Github size={15} />
                  <span>Inspect Source Code</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>

            <div className="launch-card-tech-pills">
              {system.tech.map((t) => (
                <span key={t} className="launch-tech-pill">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="launch-card-right">
          <div className="launch-playground-frame">
            <div className="launch-playground-header">
              <div className="launch-frame-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <span className="launch-frame-title">Illustrative demo</span>
            </div>
            <div className="launch-playground-body">
              <SystemPlayground visual={system.visual} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedSystemsStack() {
  return (
    <section className="launch-systems-stack-section" id="systems">
      <div className="launch-systems-sticky-stage">
        <div className="launch-systems-header">
          <div className="launch-header-text">
            <h2 className="launch-header-title">Research Projects &amp; Interactive Demos</h2>
          </div>
          <nav className="launch-systems-nav-pills" aria-label="Research projects">
            {featured.map((sys) => (
              <a key={sys.index} className="launch-nav-pill-btn" href={`#system-${sys.index}`} onClick={() => sound.click()}>
                <span className="pill-num">{sys.index}</span>
                <span className="pill-name">{sys.title}</span>
              </a>
            ))}
          </nav>
        </div>
        <div className="launch-cards-deck-container">
          {featured.map((sys) => <SystemStackCard key={sys.index} system={sys} />)}
        </div>
      </div>
    </section>
  );
}
