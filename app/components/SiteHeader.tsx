'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import CommandPalette from './CommandPalette';
import ThemeToggle from './ThemeToggle';
import { EMAIL_ADDRESS, RESUME_PATH, ResearchPrototype } from '../data';

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#research', label: 'Research' },
  { href: '#mission', label: 'Mission' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
];

export function navigateToSection(hash: string, updateHistory = true) {
  if (!hash.startsWith('#') || hash.length < 2) return;
  const rawFragment = hash.slice(1);
  let targetId: string;
  try {
    targetId = decodeURIComponent(rawFragment);
  } catch {
    return;
  }
  if (!targetId) return;

  // Use getElementById instead of querySelector so malformed or special-character hashes never throw
  const target = document.getElementById(targetId);
  if (!target) return;

  const canonicalHash = `#${encodeURIComponent(targetId)}`;
  if (updateHistory && window.location.hash !== canonicalHash) {
    window.history.pushState(null, '', canonicalHash);
  }

  target.scrollIntoView();

  // Move focus to the section heading (or section container) after layout/dialog exit
  const heading = target.querySelector<HTMLElement>('h1, h2') ?? target;
  if (!heading.hasAttribute('tabindex')) {
    heading.setAttribute('tabindex', '-1');
  }
  heading.focus({ preventScroll: true });
}

export default function SiteHeader({
  onSelectCaseStudy,
  onSelectResearchPrototype,
}: {
  onSelectCaseStudy: (id: string) => void;
  onSelectResearchPrototype: (id: ResearchPrototype['id']) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pendingHashRef = useRef<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (mobileOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      setMobileOpen(false);
      const pending = pendingHashRef.current;
      if (pending) {
        pendingHashRef.current = null;
        // Wait one animation frame after native dialog focus restoration finishes
        window.requestAnimationFrame(() => {
          navigateToSection(pending, true);
        });
      }
    };

    const mq = window.matchMedia('(min-width: 961px)');
    const onWide = () => {
      if (mq.matches) {
        pendingHashRef.current = null;
        setMobileOpen(false);
      }
    };

    const onHashOrPop = () => {
      const hash = window.location.hash;
      if (hash) {
        navigateToSection(hash, false);
      }
    };

    dialog.addEventListener('close', onClose);
    mq.addEventListener('change', onWide);
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);

    return () => {
      dialog.removeEventListener('close', onClose);
      mq.removeEventListener('change', onWide);
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  const handleMobileNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    pendingHashRef.current = href;
    setMobileOpen(false);
    dialogRef.current?.close();
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-mark">
          <span className="brand-seal" aria-hidden="true">R</span>
          <span className="brand-text">
            <strong>Rafi</strong>
            <span className="brand-sub">S.B.M.</span>
          </span>
          <span className="visually-hidden"> — Shaik Balaji Mahammad Rafi, back to top</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          <ul className="nav-list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <CommandPalette
            onSelectCaseStudy={onSelectCaseStudy}
            onSelectResearchPrototype={onSelectResearchPrototype}
          />
          <ThemeToggle />
          <a href={RESUME_PATH} download className="btn btn-sm btn-primary header-resume-btn">
            <Download size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Resume</span>
          </a>
          <button
            type="button"
            className="icon-btn mobile-menu-trigger"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-dialog"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-nav-dialog"
        className="mobile-drawer-dialog"
        aria-labelledby="mobile-drawer-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            pendingHashRef.current = null;
            setMobileOpen(false);
          }
        }}
      >
        <div className="mobile-drawer-panel">
          <div className="mobile-drawer-head">
            <h2 id="mobile-drawer-title" className="mobile-drawer-title">
              Navigation
            </h2>
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                pendingHashRef.current = null;
                setMobileOpen(false);
              }}
              aria-label="Close navigation menu"
            >
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile">
            <ul className="mobile-nav-list">
              {NAV_LINKS.map((item, idx) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="mobile-nav-link"
                    onClick={(e) => handleMobileNavClick(e, item.href)}
                  >
                    <span className="mono-num">0{idx + 1}</span>
                    <span>{item.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-drawer-footer">
            <a href={`mailto:${EMAIL_ADDRESS}`} className="btn btn-secondary btn-block">
              {EMAIL_ADDRESS}
            </a>
            <a href={RESUME_PATH} download className="btn btn-primary btn-block">
              <Download size={15} aria-hidden="true" />
              <span>Download Resume PDF</span>
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
