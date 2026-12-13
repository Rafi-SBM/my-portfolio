'use client';

import { useState, useEffect, useRef, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Command,
  FileText,
  ExternalLink,
  Volume2,
  Cpu,
  Layers,
  Award,
  Terminal,
  Briefcase,
  Sparkles,
  X
} from 'lucide-react';
import { sound } from './AudioEngine';
import { RESUME_PATH } from '../data';
import { navigateToSection } from '../lib/navigation';

interface CommandItem {
  id: string;
  category: 'Systems' | 'Experience' | 'Hackathons' | 'Actions' | 'Tools';
  title: string;
  subtitle: string;
  action: () => void;
  icon: ReactNode;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const statusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasOpenRef = useRef(false);

  const showTemporaryStatus = (message: string) => {
    setStatusMessage(message);
    if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    statusTimerRef.current = setTimeout(() => {
      setStatusMessage(null);
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, []);

  const closeAndNavigate = (hash: string) => {
    setIsOpen(false);
    setTimeout(() => {
      navigateToSection(hash);
    }, 60);
  };

  const items: CommandItem[] = [
    {
      id: 'jaithraya',
      category: 'Experience',
      title: 'Jaithraya — Founding AI Engineer',
      subtitle: 'Distributed PostgreSQL, Redis, BullMQ & Job Pipeline · Oct 2026 – Present',
      action: () => closeAndNavigate('#journey'),
      icon: <Briefcase size={16} />
    },
    {
      id: 'prakul',
      category: 'Tools',
      title: 'PraKul (Co-Author & Contributor)',
      subtitle: 'Production Software Platform · https://prakul.co.in/',
      action: () => closeAndNavigate('#tools'),
      icon: <ExternalLink size={16} />
    },
    {
      id: 'vaidyam',
      category: 'Tools',
      title: 'Vaidyam Storefront (Zero-to-Launch)',
      subtitle: 'Kerala Ayurveda Ltd. · Custom Shopify Plus Storefront',
      action: () => closeAndNavigate('#tools'),
      icon: <Layers size={16} />
    },
    {
      id: 'memo-no-sekai',
      category: 'Tools',
      title: 'Memo no Sekai — Japanese & English Learning',
      subtitle: 'Interactive Study System · Built with Web & Spacing Techniques',
      action: () => closeAndNavigate('#tools'),
      icon: <Sparkles size={16} />
    },
    {
      id: 'mission',
      category: 'Systems',
      title: 'Digital Immortality — Lifelong Research Mission',
      subtitle: 'Memory Preservation, Personal Knowledge Graphs & Identity Ethics',
      action: () => closeAndNavigate('#mission'),
      icon: <Sparkles size={16} />
    },
    {
      id: 'chimera',
      category: 'Systems',
      title: 'Project Chimera',
      subtitle: 'NASA Space Apps 2025 · 5-Agent Bioscience Reasoning Prototype',
      action: () => closeAndNavigate('#systems'),
      icon: <Cpu size={16} />
    },
    {
      id: 'family',
      category: 'Systems',
      title: 'Know Your Parents',
      subtitle: 'Local-First Multimodal GraphRAG Memory Archive Prototype',
      action: () => closeAndNavigate('#systems'),
      icon: <Layers size={16} />
    },
    {
      id: 'poll',
      category: 'Systems',
      title: 'AI Poll Automation Platform',
      subtitle: 'IIT Ropar Internship · Real-Time Streaming Whisper AI',
      action: () => closeAndNavigate('#systems'),
      icon: <Terminal size={16} />
    },
    {
      id: 'phoenix',
      category: 'Systems',
      title: 'Project Phoenix',
      subtitle: 'Autonomous Self-Healing Software Recovery Prototype',
      action: () => closeAndNavigate('#systems'),
      icon: <Cpu size={16} />
    },
    {
      id: 'google-hack',
      category: 'Hackathons',
      title: 'Google Cloud Agentic AI Grand Finalist',
      subtitle: 'Guinness World Record Event · Bengaluru Finals',
      action: () => closeAndNavigate('#hackathons'),
      icon: <Award size={16} />
    },
    {
      id: 'pysan',
      category: 'Tools',
      title: 'PySan (Client-Side AST Visualizer)',
      subtitle: '100% In-Browser Python Package & Bloat Analysis',
      action: () => {
        window.open('https://rafi-sbm.github.io/PySan', '_blank', 'noopener,noreferrer');
        setIsOpen(false);
      },
      icon: <ExternalLink size={16} />
    },
    {
      id: 'resume',
      category: 'Actions',
      title: 'Download Resume PDF (April 2026 Edition)',
      subtitle: 'S.B.M. Rafi · Previous Resume PDF Baseline',
      action: () => {
        const link = document.createElement('a');
        link.href = RESUME_PATH;
        link.download = 'S_B_M_Rafi_Resume_2026.pdf';
        link.click();
        setIsOpen(false);
      },
      icon: <FileText size={16} />
    },
    {
      id: 'email',
      category: 'Actions',
      title: 'Copy Email to Clipboard',
      subtitle: 's.b.m.rafi01@gmail.com',
      action: () => {
        if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
          showTemporaryStatus('Clipboard unavailable. Email: s.b.m.rafi01@gmail.com');
          return;
        }
        navigator.clipboard
          .writeText('s.b.m.rafi01@gmail.com')
          .then(() => {
            sound.playBeep(880, 0.08, 'sine', 0.05);
            showTemporaryStatus('Copied s.b.m.rafi01@gmail.com to clipboard.');
          })
          .catch(() => {
            showTemporaryStatus('Copy failed — reach out at s.b.m.rafi01@gmail.com');
          });
      },
      icon: <Command size={16} />
    },
    {
      id: 'audio-toggle',
      category: 'Actions',
      title: 'Toggle Haptic Sound Engine',
      subtitle: 'Web Audio API micro-sound feedback',
      action: () => {
        sound.toggle();
        setIsOpen(false);
      },
      icon: <Volume2 size={16} />
    }
  ];

  const filtered = items.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  const safeIndex = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : -1;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        sound.click();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      setTimeout(() => inputRef.current?.focus(), 20);
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && safeIndex >= 0) {
      itemRefs.current[safeIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [isOpen, safeIndex]);

  const handleSelect = (item: CommandItem) => {
    sound.click();
    item.action();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSelectedIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSelectedIndex(filtered.length - 1);
    } else if (e.key === 'Enter' && safeIndex >= 0 && filtered[safeIndex]) {
      e.preventDefault();
      handleSelect(filtered[safeIndex]);
    }
  };

  const activeItem = safeIndex >= 0 ? filtered[safeIndex] : undefined;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="cmd-k-trigger-btn"
        onClick={() => {
          sound.click();
          setIsOpen(true);
        }}
        title="Open Command Palette (Cmd + K)"
      >
        <Search size={13} aria-hidden="true" />
        <span className="cmd-trigger-label">Search</span>
        <span className="sr-only"> command palette</span>
        <kbd aria-hidden="true">⌘K</kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="cmd-k-overlay" onClick={() => setIsOpen(false)}>
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              className="cmd-k-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -15 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="cmd-k-search-bar">
                <Search size={18} className="cmd-search-icon" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  role="combobox"
                  aria-expanded={isOpen}
                  aria-controls="cmd-k-listbox"
                  aria-activedescendant={activeItem ? `cmd-option-${activeItem.id}` : undefined}
                  aria-label="Search commands, systems, and experience"
                  placeholder="Type a command, system name, or skill..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSelectedIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                />
                <button
                  type="button"
                  className="cmd-close-btn"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Command Palette"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="sr-only" aria-live="polite">
                {statusMessage || `${filtered.length} matching results${activeItem ? `, active: ${activeItem.title}` : ''}`}
              </div>

              {statusMessage && (
                <div className="cmd-k-feedback" role="status">
                  {statusMessage}
                </div>
              )}

              <div id="cmd-k-listbox" role="listbox" aria-label="Command results" className="cmd-k-results-list">
                {filtered.length === 0 ? (
                  <div className="cmd-no-results">No matching systems or actions found.</div>
                ) : (
                  filtered.map((item, idx) => (
                    <button
                      key={item.id}
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      type="button"
                      id={`cmd-option-${item.id}`}
                      role="option"
                      aria-selected={idx === safeIndex}
                      className={`cmd-k-result-item ${idx === safeIndex ? 'selected' : ''}`}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => {
                        sound.hover();
                        setSelectedIndex(idx);
                      }}
                    >
                      <div className="cmd-item-icon">{item.icon}</div>
                      <div className="cmd-item-text">
                        <div className="cmd-item-title">{item.title}</div>
                        <div className="cmd-item-sub">{item.subtitle}</div>
                      </div>
                      <span className="cmd-item-category">{item.category}</span>
                    </button>
                  ))
                )}
              </div>

              <div className="cmd-k-footer">
                <span>Navigate: ↑ ↓</span>
                <span>Select: Enter</span>
                <span>Close: Esc</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
