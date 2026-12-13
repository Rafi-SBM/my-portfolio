'use client';

import { useRef, useState } from 'react';
import { Archive, BrainCircuit, Lock, Network } from 'lucide-react';
import { immortalityLayers, philosophyDistinctions } from '../data';

export default function MissionSection() {
  const [selectedLayerId, setSelectedLayerId] = useState(immortalityLayers[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = immortalityLayers.length;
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
      setSelectedLayerId(immortalityLayers[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const renderLayerIcon = (id: string) => {
    switch (id) {
      case 'archives':
        return <Archive size={17} strokeWidth={1.6} aria-hidden="true" />;
      case 'graphs':
        return <Network size={17} strokeWidth={1.6} aria-hidden="true" />;
      case 'cognition':
        return <BrainCircuit size={17} strokeWidth={1.6} aria-hidden="true" />;
      default:
        return <Lock size={17} strokeWidth={1.6} aria-hidden="true" />;
    }
  };

  return (
    <section className="section section-alt" id="mission">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">05 / Lifelong Research Ambition</p>
            <h2 className="section-title">Digital immortality, approached as an engineering and ethical question.</h2>
          </div>
          <p className="section-lead">
            Long-term, I want to become a researcher exploring how technology can preserve human
            memory, reasoning, and personal legacy faithfully across decades — without pretending
            that memory storage equals consciousness transfer.
          </p>
        </div>

        <div className="mission-layout">
          <div
            className="mission-layers-nav"
            role="tablist"
            aria-label="Digital immortality research layers"
            aria-orientation="vertical"
          >
            {immortalityLayers.map((layer, idx) => {
              const active = layer.id === selectedLayerId;
              return (
                <button
                  key={layer.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`mission-tab-${layer.id}`}
                  tabIndex={active ? 0 : -1}
                  aria-selected={active}
                  aria-controls={`mission-panel-${layer.id}`}
                  className={`mission-layer-btn ${active ? 'is-active' : ''}`}
                  onClick={() => setSelectedLayerId(layer.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <div className="mission-layer-top">
                    <span className="mono-num">{layer.num}</span>
                    {renderLayerIcon(layer.id)}
                  </div>
                  <strong className="mission-layer-title">{layer.title}</strong>
                  <span className="mission-layer-q">{layer.question}</span>
                </button>
              );
            })}
          </div>

          {immortalityLayers.map((layer) => {
            const active = layer.id === selectedLayerId;
            return (
              <div
                key={layer.id}
                id={`mission-panel-${layer.id}`}
                className="mission-detail-card"
                role="tabpanel"
                aria-labelledby={`mission-tab-${layer.id}`}
                tabIndex={active ? 0 : undefined}
                hidden={!active}
              >
                <div className="mission-detail-head">
                  <span className="status-tag">Layer {layer.num}</span>
                  <span className="mission-grounded">
                    Grounded in: <strong>{layer.groundedWork}</strong>
                  </span>
                </div>
                <h3 className="mission-detail-title">{layer.title}</h3>
                <p className="mission-detail-question">{layer.question}</p>
                <p className="mission-detail-desc">{layer.description}</p>

                <h4 className="mission-subhead">Research &amp; Engineering Priorities</h4>
                <ul className="dossier-list">
                  {layer.engineeringFocus.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="philosophy-grid">
          <div className="philosophy-card">
            <h3 className="philosophy-heading">Memory, Identity, and Consciousness</h3>
            <p className="philosophy-intro">
              Serious research in digital permanence requires strict conceptual clarity about what
              current systems can and cannot represent.
            </p>
            <div className="distinction-list">
              {philosophyDistinctions.map((item) => (
                <div key={item.term} className="distinction-row">
                  <div className="distinction-term">{item.term}</div>
                  <div>
                    <p className="distinction-def">{item.definition}</p>
                    <p className="distinction-status">{item.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="philosophy-card">
            <h3 className="philosophy-heading">Privacy, Consent &amp; Ethical Boundaries</h3>
            <ul className="dossier-list">
              <li>
                <strong>Explicit consent over passive capture:</strong> Personal archives belong
                to the person and their designated stewards, never to opaque cloud platforms.
              </li>
              <li>
                <strong>Citation over fabrication:</strong> When an archive does not contain an
                answer, a persona representation should decline rather than invent a false memory.
              </li>
              <li>
                <strong>Format longevity:</strong> Open, inspectable schemas and local-first tools
                outlive proprietary SaaS ecosystems.
              </li>
              <li>
                <strong>Honesty with future readers:</strong> Any interactive synthesis must clearly
                distinguish recorded primary evidence from generated phrasing.
              </li>
            </ul>

            <div className="lineage-row">
              <span className="lineage-label">Reading &amp; Lineage</span>
              <p className="lineage-names">
                Gordon Bell (MyLifeBits) · Martine Rothblatt (Terasem) · Vannevar Bush (Memex) ·
                Berggruen Institute
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
