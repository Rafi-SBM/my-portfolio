'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Github,
  CheckCircle2,
  FileText
} from 'lucide-react';
import SystemPlayground from './SystemPlayground';
import { featured, FeaturedSystem } from '../data';
import { sound } from './AudioEngine';
import { useCardStack } from './useCardStack';

const VISUAL_TO_CASE_SLUG: Record<FeaturedSystem['visual'], string> = {
  chimera: 'project-chimera',
  family: 'know-your-parents',
  poll: 'live-poll-automation',
  phoenix: 'project-phoenix'
};

interface SystemCardProps {
  system: FeaturedSystem;
  style?: Record<string, unknown>;
}

function SystemStackCard({ system, style }: SystemCardProps) {
  return (
    <motion.div
      id={`system-${system.index}`}
      className={`launch-system-card launch-card-${system.visual}`}
      style={style}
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
              <Link
                href={`/projects/${VISUAL_TO_CASE_SLUG[system.visual]}/`}
                className="launch-card-btn launch-primary-btn"
                onClick={() => sound.click()}
                onMouseEnter={() => sound.hover()}
              >
                <FileText size={15} />
                <span>Read Case Study</span>
                <ArrowUpRight size={14} />
              </Link>
              {system.github && (
                <a
                  href={system.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="launch-card-btn launch-secondary-btn"
                  onClick={() => sound.click()}
                  onMouseEnter={() => sound.hover()}
                >
                  <Github size={15} />
                  <span>Source Code</span>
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
              <span className="launch-frame-title">{system.title}</span>
            </div>
            <div className="launch-playground-body">
              <SystemPlayground visual={system.visual} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedSystemsStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isCompact, setIsCompact] = useState(false);

  useCardStack(deckRef, '.launch-system-card', [], {
    maxQuery: '(max-width: 1100px), (pointer: coarse)',
    peekPx: 12,
    onActiveChange: (idx) => setActiveStep(idx),
    deps: [isCompact]
  });

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1100px), (pointer: coarse), (prefers-reduced-motion: reduce)');
    const syncCompact = () => setIsCompact(mq.matches);
    syncCompact();
    mq.addEventListener('change', syncCompact);
    return () => mq.removeEventListener('change', syncCompact);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  useEffect(() => {
    if (isCompact) return;
    return scrollYProgress.on('change', (v) => {
      if (v < 0.25) setActiveStep(0);
      else if (v < 0.55) setActiveStep(1);
      else if (v < 0.85) setActiveStep(2);
      else setActiveStep(3);
    });
  }, [scrollYProgress, isCompact]);

  const card0X = useTransform(
    scrollYProgress,
    [0, 0.15, 0.35, 0.45, 0.65, 0.75, 0.95, 1.0],
    ['0px', '0px', '-22px', '-22px', '-44px', '-44px', '-66px', '-66px']
  );

  const card1X = useTransform(
    scrollYProgress,
    [0, 0.15, 0.35, 0.45, 0.65, 0.75, 0.95, 1.0],
    ['100vw', '100vw', '0px', '0px', '-22px', '-22px', '-44px', '-44px']
  );

  const card2X = useTransform(
    scrollYProgress,
    [0, 0.45, 0.65, 0.75, 0.95, 1.0],
    ['100vw', '100vw', '0px', '0px', '-22px', '-22px']
  );

  const card3X = useTransform(
    scrollYProgress,
    [0, 0.75, 0.95, 1.0],
    ['100vw', '100vw', '0px', '0px']
  );

  const cardStyles = [
    { x: card0X, zIndex: 10 },
    { x: card1X, zIndex: 20 },
    { x: card2X, zIndex: 30 },
    { x: card3X, zIndex: 40 }
  ];

  const scrollToStep = (index: number) => {
    sound.click();
    setActiveStep(index);
    if (isCompact) {
      const deckEl = deckRef.current;
      if (deckEl) {
        const cards = Array.from(deckEl.querySelectorAll<HTMLElement>('.launch-system-card'));
        const targetCard = cards[index];
        if (targetCard) {
          const stackTop = parseFloat(targetCard.style.getPropertyValue('--stack-top'));
          if (stackTop) {
            const gap = parseFloat(getComputedStyle(deckEl).rowGap || getComputedStyle(deckEl).gap) || 16;
            const deckDocTop = deckEl.getBoundingClientRect().top + window.scrollY;
            let offset = 0;
            for (let i = 0; i < index; i += 1) {
              offset += cards[i].offsetHeight + gap;
            }
            window.scrollTo({ top: Math.max(0, Math.round(deckDocTop + offset - stackTop)), behavior: 'smooth' });
            return;
          }
        }
      }
      const cardEl = document.getElementById(`system-${featured[index]?.index}`);
      if (cardEl) {
        const headerOffset = 90;
        const y = cardEl.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
      return;
    }
    if (!containerRef.current) return;
    const containerTop = containerRef.current.offsetTop;
    const scrollHeight = containerRef.current.offsetHeight - window.innerHeight;
    const targetFractions = [0.05, 0.38, 0.68, 0.96];
    const targetScroll = containerTop + scrollHeight * targetFractions[index];
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <section
      className={`launch-systems-stack-section ${isCompact ? 'launch-systems-compact' : ''}`}
      ref={containerRef}
      id="systems"
    >
      <div className="launch-systems-sticky-stage">
        <div className="launch-systems-header">
          <div className="launch-header-text">
            <h2 className="launch-header-title">
              Production Architectures &amp; Agentic Runtimes
            </h2>
          </div>

          <div
            className="launch-systems-nav-pills"
            id="systemsTop"
            role="group"
            aria-label="Featured system architectures"
          >
            {featured.map((sys, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={sys.index}
                  type="button"
                  className={`launch-nav-pill-btn ${isActive ? 'active' : ''}`}
                  onClick={() => scrollToStep(idx)}
                  onMouseEnter={() => sound.hover()}
                >
                  <span className="pill-num">{sys.index}</span>
                  <span className="pill-name">{sys.title.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="launch-cards-deck-container" ref={deckRef}>
          {featured.map((sys, idx) => (
            <SystemStackCard
              key={sys.index}
              system={sys}
              style={isCompact ? undefined : cardStyles[idx]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
