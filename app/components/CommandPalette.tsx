'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  Check,
  Compass,
  Copy,
  FileText,
  FolderGit2,
  Search,
  Sparkles,
  SunMoon,
  X,
} from 'lucide-react';
import {
  EMAIL_ADDRESS,
  RESUME_PATH,
  caseStudies,
  openSourceTools,
  researchPrototypes,
} from '../data';
import { applyThemePreference } from './ThemeToggle';

interface CommandItem {
  id: string;
  group: 'Case Studies' | 'Sections' | 'Research & Tools' | 'Actions';
  title: string;
  subtitle: string;
  keywords: string;
  icon: 'case' | 'section' | 'research' | 'action' | 'theme' | 'copy' | 'resume';
  run: () => void;
}

export default function CommandPalette({
  onSelectCaseStudy,
}: {
  onSelectCaseStudy: (id: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const jumpTo = (selector: string) => {
    setIsOpen(false);
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView();
  };

  const items: CommandItem[] = useMemo(
    () => [
      ...caseStudies.map((cs) => ({
        id: `cs-${cs.id}`,
        group: 'Case Studies' as const,
        title: cs.title,
        subtitle: `${cs.organization} · ${cs.categoryLabel}`,
        keywords: `${cs.tech.join(' ')} ${cs.role}`,
        icon: 'case' as const,
        run: () => {
          setIsOpen(false);
          onSelectCaseStudy(cs.id);
        },
      })),
      {
        id: 'sec-about',
        group: 'Sections',
        title: 'About & Engineering Philosophy',
        subtitle: 'VVIT ’26 (8.97 CGPA) · Kaizen · Founding AI Engineer',
        keywords: 'about bio kaizen japanese vvit',
        icon: 'section',
        run: () => jumpTo('#about'),
      },
      {
        id: 'sec-experience',
        group: 'Sections',
        title: 'Professional Experience',
        subtitle: 'Jaithraya · Kerala Ayurveda Ltd. · IIT Ropar · Leadership',
        keywords: 'experience work freelance leadership mentors pandu rangan',
        icon: 'section',
        run: () => jumpTo('#experience'),
      },
      {
        id: 'sec-mission',
        group: 'Sections',
        title: 'Digital Immortality — Lifelong Mission',
        subtitle: 'Personal archives, GraphRAG, ethics & identity vs consciousness',
        keywords: 'digital immortality memory identity consciousness mindfiles',
        icon: 'section',
        run: () => jumpTo('#mission'),
      },
      {
        id: 'sec-credentials',
        group: 'Sections',
        title: 'Hackathons, Skills & Certifications',
        subtitle: 'Google Cloud Grand Finalist · NASA Space Apps · 16 Credentials',
        keywords: 'hackathons skills certifications nptel aws google columbia',
        icon: 'section',
        run: () => jumpTo('#credentials'),
      },
      ...researchPrototypes.map((rp) => ({
        id: `rp-${rp.id}`,
        group: 'Research & Tools' as const,
        title: rp.title,
        subtitle: rp.tagline,
        keywords: rp.tech.join(' '),
        icon: 'research' as const,
        run: () => jumpTo('#research'),
      })),
      ...openSourceTools.map((tool) => ({
        id: `tool-${tool.name}`,
        group: 'Research & Tools' as const,
        title: tool.name,
        subtitle: tool.focus,
        keywords: tool.tech.join(' '),
        icon: 'research' as const,
        run: () => jumpTo('#open-source'),
      })),
      {
        id: 'act-theme',
        group: 'Actions',
        title: 'Toggle Light / Dark Theme',
        subtitle: 'Switch between Warm Paper and Deep Ink themes',
        keywords: 'theme dark light color mode',
        icon: 'theme',
        run: () => {
          const isDark =
            document.documentElement.dataset.theme === 'dark' ||
            (!document.documentElement.dataset.theme &&
              window.matchMedia('(prefers-color-scheme: dark)').matches);
          const next = isDark ? 'light' : 'dark';
          const sys = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
          applyThemePreference(next === sys ? 'system' : next);
          window.dispatchEvent(new Event('rafi-theme-change'));
          setIsOpen(false);
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        title: 'Download Resume PDF',
        subtitle: 'Shaik Balaji Mahammad Rafi — Resume',
        keywords: 'resume cv pdf download',
        icon: 'resume',
        run: () => {
          const a = document.createElement('a');
          a.href = RESUME_PATH;
          a.download = 'Resume_Rafi.S.B.M.pdf';
          a.click();
          setIsOpen(false);
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        title: 'Copy Email Address',
        subtitle: EMAIL_ADDRESS,
        keywords: 'email contact mail',
        icon: 'copy',
        run: () => {
          navigator.clipboard?.writeText(EMAIL_ADDRESS).catch(() => {});
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 2000);
          setIsOpen(false);
        },
      },
    ],
    [onSelectCaseStudy]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      setTimeout(() => inputRef.current?.focus(), 10);
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const onClose = () => setIsOpen(false);
    dialog?.addEventListener('close', onClose);

    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => {
      dialog?.removeEventListener('close', onClose);
      window.removeEventListener('keydown', onGlobalKey);
    };
  }, []);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
    }
  };

  const renderIcon = (kind: CommandItem['icon']) => {
    switch (kind) {
      case 'case':
        return <Briefcase size={16} strokeWidth={1.5} aria-hidden="true" />;
      case 'section':
        return <Compass size={16} strokeWidth={1.5} aria-hidden="true" />;
      case 'research':
        return <FolderGit2 size={16} strokeWidth={1.5} aria-hidden="true" />;
      case 'theme':
        return <SunMoon size={16} strokeWidth={1.5} aria-hidden="true" />;
      case 'resume':
        return <FileText size={16} strokeWidth={1.5} aria-hidden="true" />;
      case 'copy':
        return copiedEmail ? (
          <Check size={16} strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
        );
      default:
        return <Sparkles size={16} strokeWidth={1.5} aria-hidden="true" />;
    }
  };

  return (
    <>
      <button
        type="button"
        className="cmd-trigger"
        onClick={() => setIsOpen(true)}
        aria-label="Search portfolio and commands (Command + K)"
      >
        <Search size={14} strokeWidth={1.75} aria-hidden="true" />
        <span className="cmd-trigger-label">Search</span>
        <kbd className="kbd">⌘K</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className="cmd-dialog"
        aria-labelledby="cmd-dialog-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) setIsOpen(false);
        }}
      >
        <div className="cmd-panel">
          <div className="cmd-header">
            <h2 id="cmd-dialog-title" className="visually-hidden">
              Portfolio Command Palette
            </h2>
            <Search size={17} className="cmd-search-icon" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Search case studies, roles, skills, or actions"
              aria-label="Search case studies, roles, skills, or actions"
              className="cmd-input"
            />
            <button
              type="button"
              className="icon-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close search"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <ul className="cmd-results" role="listbox" aria-label="Search results">
            {filtered.length === 0 ? (
              <li className="cmd-empty">No matching case studies, sections, or actions.</li>
            ) : (
              filtered.map((item, idx) => (
                <li key={item.id} role="option" aria-selected={idx === activeIndex}>
                  <button
                    type="button"
                    className={`cmd-item ${idx === activeIndex ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.run}
                  >
                    <span className="cmd-item-icon">{renderIcon(item.icon)}</span>
                    <span className="cmd-item-body">
                      <span className="cmd-item-title">{item.title}</span>
                      <span className="cmd-item-sub">{item.subtitle}</span>
                    </span>
                    <span className="cmd-item-group">{item.group}</span>
                  </button>
                </li>
              ))
            )}
          </ul>

          <div className="cmd-footer">
            <span>
              <kbd className="kbd">↑</kbd> <kbd className="kbd">↓</kbd> Navigate
            </span>
            <span>
              <kbd className="kbd">↵</kbd> Open
            </span>
            <span>
              <kbd className="kbd">Esc</kbd> Close
            </span>
          </div>
        </div>
      </dialog>
    </>
  );
}
