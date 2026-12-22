'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Command,
  Copy,
  FlaskConical,
  Github,
  Linkedin,
  Mail
} from 'lucide-react';
import { sound } from './AudioEngine';
import { RESUME_PATH } from '../data';

export default function UniqueFooter() {
  const [istTime, setIstTime] = useState<string>('--:-- IST');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [spotlight, setSpotlight] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false
  });
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('UTC+05:30');
      }
    };

    updateClock();
    const interval = setInterval(updateClock, 30_000);
    return () => {
      clearInterval(interval);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = () => {
    sound.click();
    setCopyError(false);

    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
      setCopyError(true);
      return;
    }

    navigator.clipboard
      .writeText('s.b.m.rafi01@gmail.com')
      .then(() => {
        sound.playBeep(880, 0.08, 'sine', 0.05);
        setCopiedEmail(true);
        if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
        copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2600);
      })
      .catch(() => {
        setCopyError(true);
      });
  };

  const triggerCommandPalette = () => {
    sound.click();
    const isMac = typeof navigator !== 'undefined' && /Mac/i.test(navigator.platform);
    window.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'k',
        metaKey: isMac,
        ctrlKey: !isMac,
        bubbles: true
      })
    );
  };

  const scrollToTop = () => {
    sound.click();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  const handleWordmarkMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !wordmarkRef.current) return;
    const rect = wordmarkRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  return (
    <footer className="rafi-footer" aria-label="Site Footer">
      <div className="rafi-footer-inner">
        {/* TOP TELEMETRY & NAVIGATION GRID */}
        <div className="rafi-footer-top-grid">
          {/* Identity & Live Coordinates Column */}
          <div className="rafi-footer-identity">
            <div className="rafi-footer-eyebrow-row">
              <span className="footer-time-chip" aria-label="Local time in India">
                {istTime} · UTC+05:30
              </span>
            </div>

            <p className="rafi-footer-statement">
              Engineered around <strong>Kaizen (改善)</strong> - quiet, reliable production
              systems today, principled computational connectomics &amp; digital memory research
              tomorrow.
            </p>

            <div className="rafi-footer-actions-row">
              <button
                type="button"
                className="footer-pill-action"
                onClick={handleCopyEmail}
                onMouseEnter={() => sound.hover()}
              >
                {copiedEmail ? (
                  <>
                    <Check size={14} className="text-emerald" aria-hidden="true" />
                    <span>Copied s.b.m.rafi01@gmail.com</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>{copyError ? 'Email: s.b.m.rafi01@gmail.com' : 'Copy Email'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                className="footer-pill-action"
                onClick={triggerCommandPalette}
                onMouseEnter={() => sound.hover()}
              >
                <Command size={14} aria-hidden="true" />
                <span>Quick Jump (⌘K)</span>
              </button>
            </div>
          </div>

          {/* Curated Columns */}
          <nav className="rafi-footer-nav-columns" aria-label="Footer Directory">
            <div className="rafi-footer-col">
              <h2 className="rafi-footer-col-title">FLAGSHIP CASES</h2>
              <ul>
                <li>
                  <Link href="/projects/jaithraya/" onClick={() => sound.click()}>
                    Jaithraya Systems <ArrowUpRight size={12} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link href="/projects/prakul/" onClick={() => sound.click()}>
                    PraKul Ayurveda EdTech <ArrowUpRight size={12} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link href="/projects/project-chimera/" onClick={() => sound.click()}>
                    Project Chimera (NASA) <ArrowUpRight size={12} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link href="/projects/know-your-parents/" onClick={() => sound.click()}>
                    Know Your Parents <ArrowUpRight size={12} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link href="/projects/" onClick={() => sound.click()}>
                    All 3-Tier Projects <ArrowUpRight size={12} aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rafi-footer-col">
              <h2 className="rafi-footer-col-title">RESEARCH &amp; WRITING</h2>
              <ul>
                <li>
                  <Link href="/research/" onClick={() => sound.click()}>
                    <FlaskConical size={12} aria-hidden="true" /> Connectomes Lab
                  </Link>
                </li>
                <li>
                  <Link href="/#mission" onClick={() => sound.click()}>
                    Digital Immortality Vision
                  </Link>
                </li>
                <li>
                  <Link href="/journal/" onClick={() => sound.click()}>
                    Research Journal
                  </Link>
                </li>
                <li>
                  <Link
                    href="/journal/why-versioned-connectomes-break-circuit-pipelines/"
                    onClick={() => sound.click()}
                  >
                    Circuit Reproducibility Note
                  </Link>
                </li>
                <li>
                  <Link href="/#journey" onClick={() => sound.click()}>
                    Experience &amp; Mentors
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rafi-footer-col">
              <h2 className="rafi-footer-col-title">CONNECT &amp; ARCHIVE</h2>
              <ul>
                <li>
                  <a
                    href="https://github.com/Rafi-SBM"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.click()}
                  >
                    <Github size={12} aria-hidden="true" /> GitHub / Rafi-SBM
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/rafi-s-b-m/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.click()}
                  >
                    <Linkedin size={12} aria-hidden="true" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a href="mailto:s.b.m.rafi01@gmail.com" onClick={() => sound.click()}>
                    <Mail size={12} aria-hidden="true" /> s.b.m.rafi01@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@sbmtech2389"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.click()}
                  >
                    YouTube (@sbmtech2389)
                  </a>
                </li>
                <li>
                  <a href={RESUME_PATH} download onClick={() => sound.click()}>
                    Résumé PDF
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* ARCHITECTURAL INTERACTIVE WORDMARK SPECIMEN */}
        <div
          ref={wordmarkRef}
          className={`rafi-footer-wordmark-stage ${spotlight.active ? 'spotlight-active' : ''}`}
          onPointerMove={handleWordmarkMove}
          onPointerLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
          style={
            {
              '--spot-x': `${spotlight.x}%`,
              '--spot-y': `${spotlight.y}%`
            } as React.CSSProperties
          }
        >
          <div className="wordmark-display-row">
            <div className="wordmark-typo" aria-hidden="true">
              RAFI<span className="wordmark-dot">.</span>SBM
            </div>
            <button
              type="button"
              className="footer-top-return-btn"
              onClick={scrollToTop}
              onMouseEnter={() => sound.hover()}
              aria-label="Return to origin, scroll to top"
            >
              <span>RETURN TO ORIGIN</span>
              <ArrowUp size={15} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* BOTTOM COLOPHON LINE */}
        <div className="rafi-footer-bottom-bar">
          <div className="colophon-left">
            <span>© 2026 SHAIK BALAJI MAHAMMAD RAFI</span>
            <span className="footer-divider" aria-hidden="true">
              {'//'}
            </span>
            <span>BUILDING TODAY. RESEARCHING TOMORROW.</span>
          </div>

          <div className="colophon-right">
            <span className="footer-kaizen-kanji">改善 KAIZEN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
