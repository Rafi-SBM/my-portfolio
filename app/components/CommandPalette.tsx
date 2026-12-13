'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  ResearchPrototype,
  caseStudies,
  openSourceTools,
  researchPrototypes,
} from '../data';
import { applyThemePreference, readStoredThemePreference } from './ThemeToggle';
import { navigateToSection } from './SiteHeader';

interface CommandItem {
  id: string;
  group: 'Case Studies' | 'Sections' | 'Research & Tools' | 'Actions';
  title: string;
  subtitle: string;
  keywords: string;
  icon: 'case' | 'section' | 'research' | 'action' | 'theme' | 'copy' | 'resume';
  run: () => void | Promise<void>;
}

export default function CommandPalette({
  onSelectCaseStudy,
  onSelectResearchPrototype,
}: {
  onSelectCaseStudy: (id: string) => void;
  onSelectResearchPrototype: (id: ResearchPrototype['id']) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [clipboardState, setClipboardState] = useState<'idle' | 'copied' | 'error'>('idle');
  const [announcement, setAnnouncement] = useState('');

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<(HTMLLIElement | null)[]>([]);
  const timerRef = useRef<number | null>(null);
  const pendingActionRef = useRef<(() => void) | null>(null);

  const clearFeedbackTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearFeedbackTimer();
  }, [clearFeedbackTimer]);

  const scheduleAfterClose = useCallback((fn: () => void) => {
    pendingActionRef.current = fn;
    setIsOpen(false);
    dialogRef.current?.close();
  }, []);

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
          scheduleAfterClose(() => onSelectCaseStudy(cs.id));
        },
      })),
      {
        id: 'sec-about',
        group: 'Sections',
        title: 'About & Engineering Philosophy',
        subtitle: 'VVIT ’26 (8.97 CGPA) · Kaizen · Founding AI Engineer',
        keywords: 'about bio kaizen japanese vvit',
        icon: 'section',
        run: () => scheduleAfterClose(() => navigateToSection('#about', true)),
      },
      {
        id: 'sec-experience',
        group: 'Sections',
        title: 'Professional Experience',
        subtitle: 'Jaithraya · Kerala Ayurveda Ltd. · IIT Ropar · Leadership',
        keywords: 'experience work freelance leadership mentors pandu rangan',
        icon: 'section',
        run: () => scheduleAfterClose(() => navigateToSection('#experience', true)),
      },
      {
        id: 'sec-mission',
        group: 'Sections',
        title: 'Digital Immortality — Lifelong Mission',
        subtitle: 'Personal archives, GraphRAG, ethics & identity vs consciousness',
        keywords: 'digital immortality memory identity consciousness mindfiles',
        icon: 'section',
        run: () => scheduleAfterClose(() => navigateToSection('#mission', true)),
      },
      {
        id: 'sec-credentials',
        group: 'Sections',
        title: 'Hackathons, Skills & Certifications',
        subtitle: 'Google Cloud Grand Finalist · NASA Space Apps · 16 Credentials',
        keywords: 'hackathons skills certifications nptel aws google columbia',
        icon: 'section',
        run: () => scheduleAfterClose(() => navigateToSection('#credentials', true)),
      },
      {
        id: 'sec-contact',
        group: 'Sections',
        title: 'Contact & Inquiries',
        subtitle: `${EMAIL_ADDRESS} · LinkedIn · GitHub`,
        keywords: 'contact email form message inquiry',
        icon: 'section',
        run: () => scheduleAfterClose(() => navigateToSection('#contact', true)),
      },
      ...researchPrototypes.map((rp) => ({
        id: `rp-${rp.id}`,
        group: 'Research & Tools' as const,
        title: rp.title,
        subtitle: rp.tagline,
        keywords: rp.tech.join(' '),
        icon: 'research' as const,
        run: () =>
          scheduleAfterClose(() => {
            onSelectResearchPrototype(rp.id);
            navigateToSection('#research', true);
          }),
      })),
      ...openSourceTools.map((tool) => ({
        id: `tool-${tool.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        group: 'Research & Tools' as const,
        title: tool.name,
        subtitle: tool.focus,
        keywords: tool.tech.join(' '),
        icon: 'research' as const,
        run: () => scheduleAfterClose(() => navigateToSection('#open-source', true)),
      })),
      {
        id: 'act-theme',
        group: 'Actions',
        title: 'Cycle Theme (System / Light / Dark)',
        subtitle: 'Switch between OS default, Warm Paper, and Deep Ink themes',
        keywords: 'theme dark light system color mode',
        icon: 'theme',
        run: () => {
          const current = readStoredThemePreference();
          const next = current === 'system' ? 'light' : current === 'light' ? 'dark' : 'system';
          applyThemePreference(next, true);
          window.dispatchEvent(
            new CustomEvent('rafi-theme-change', { detail: { preference: next } })
          );
          setAnnouncement(`Color theme set to ${next}`);
          setIsOpen(false);
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        title: 'Download Resume PDF',
        subtitle: 'Shaik Balaji Mahammad Rafi — April 2026 PDF edition',
        keywords: 'resume cv pdf download',
        icon: 'resume',
        run: () => {
          const a = document.createElement('a');
          a.href = RESUME_PATH;
          a.download = 'Resume_Rafi.S.B.M.pdf';
          a.click();
          setAnnouncement('Downloading Resume PDF');
          setIsOpen(false);
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        title: 'Copy Email Address',
        subtitle: EMAIL_ADDRESS,
        keywords: 'email contact mail clipboard',
        icon: 'copy',
        run: async () => {
          clearFeedbackTimer();
          try {
            if (!navigator.clipboard || !navigator.clipboard.writeText) {
              throw new Error('Clipboard API unavailable');
            }
            await navigator.clipboard.writeText(EMAIL_ADDRESS);
            setClipboardState('copied');
            setAnnouncement(`Copied ${EMAIL_ADDRESS} to clipboard.`);
          } catch {
            setClipboardState('error');
            setAnnouncement(
              `Clipboard access failed. Email address is ${EMAIL_ADDRESS}.`
            );
          }
          timerRef.current = window.setTimeout(() => {
            setClipboardState('idle');
          }, 4000);
        },
      },
    ],
    [clearFeedbackTimer, onSelectCaseStudy, onSelectResearchPrototype, scheduleAfterClose]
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
    if (!isOpen) return;
    if (filtered.length === 0) {
      setAnnouncement('No matching results found.');
    } else {
      const current = filtered[activeIndex];
      setAnnouncement(
        `${filtered.length} ${filtered.length === 1 ? 'result' : 'results'}. ${
          current ? `Active: ${current.title}, ${current.group}.` : ''
        }`
      );
    }
  }, [isOpen, filtered, activeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const node = optionRefs.current[activeIndex];
    node?.scrollIntoView({ block: 'nearest' });
  }, [isOpen, activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      window.requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const onClose = () => {
      setIsOpen(false);
      setClipboardState('idle');
      const action = pendingActionRef.current;
      if (action) {
        pendingActionRef.current = null;
        window.requestAnimationFrame(() => action());
      }
    };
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
    } else if (e.key === 'Home') {
      e.preventDefault();
      if (filtered.length) setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      if (filtered.length) setActiveIndex(filtered.length - 1);
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      void filtered[activeIndex].run();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      pendingActionRef.current = null;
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
        return clipboardState === 'copied' ? (
          <Check size={16} strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
        );
      default:
        return <Sparkles size={16} strokeWidth={1.5} aria-hidden="true" />;
    }
  };

  const activeOptionId =
    isOpen && filtered[activeIndex] ? `cmd-opt-${filtered[activeIndex].id}` : undefined;

  return (
    <>
      <button
        type="button"
        className="cmd-trigger"
        onClick={() => setIsOpen(true)}
        title="Search portfolio and commands (Control or Command + K)"
      >
        <Search size={14} strokeWidth={1.75} aria-hidden="true" />
        <span className="cmd-trigger-label" aria-hidden="true">Search</span>
        <span className="visually-hidden">Search portfolio and commands</span>
        <kbd className="kbd" aria-hidden="true">⌘K</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className="cmd-dialog"
        aria-labelledby="cmd-dialog-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            pendingActionRef.current = null;
            setIsOpen(false);
          }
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
              role="combobox"
              aria-expanded={isOpen}
              aria-controls="cmd-listbox"
              aria-activedescendant={activeOptionId}
              aria-autocomplete="list"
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
              onClick={() => {
                pendingActionRef.current = null;
                setIsOpen(false);
              }}
              aria-label="Close search"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div role="status" aria-live="polite" className="visually-hidden">
            {announcement}
          </div>

          {clipboardState !== 'idle' && (
            <div
              className={`cmd-feedback ${clipboardState === 'copied' ? 'is-success' : 'is-error'}`}
              role="status"
            >
              {clipboardState === 'copied'
                ? `Copied ${EMAIL_ADDRESS} to clipboard.`
                : `Clipboard unavailable. Copy manually: ${EMAIL_ADDRESS}`}
            </div>
          )}

          <ul id="cmd-listbox" className="cmd-results" role="listbox" aria-label="Search results">
            {filtered.length === 0 ? (
              <li className="cmd-empty" role="presentation">
                No matching case studies, sections, or actions.
              </li>
            ) : (
              filtered.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li
                    key={item.id}
                    id={`cmd-opt-${item.id}`}
                    ref={(el) => {
                      optionRefs.current[idx] = el;
                    }}
                    role="option"
                    aria-selected={isSelected}
                    className={`cmd-item ${isSelected ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      void item.run();
                    }}
                  >
                    <span className="cmd-item-icon">{renderIcon(item.icon)}</span>
                    <span className="cmd-item-body">
                      <span className="cmd-item-title">{item.title}</span>
                      <span className="cmd-item-sub">{item.subtitle}</span>
                    </span>
                    <span className="cmd-item-group">{item.group}</span>
                  </li>
                );
              })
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
