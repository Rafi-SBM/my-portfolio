'use client';

import { useState, useEffect, useRef, type ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Command,
  FileText,
  ExternalLink,
  Volume2,
  Sun,
  Cpu,
  Layers,
  Award,
  Terminal,
  Briefcase,
  Sparkles,
  FlaskConical,
  BookOpen,
  X
} from 'lucide-react';
import { sound } from './AudioEngine';
import { RESUME_PATH } from '../data';
import { navigateToSection } from '../lib/navigation';
import { toggleTheme } from '../lib/theme';

interface CommandItem {
  id: string;
  category: 'Case Studies' | 'Research & Journal' | 'Experience' | 'Hackathons' | 'Actions' | 'Tools';
  title: string;
  subtitle: string;
  action: () => void;
  icon: ReactNode;
}

export default function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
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
    if (pathname === '/' || pathname === '') {
      setTimeout(() => {
        navigateToSection(hash);
      }, 60);
    } else {
      router.push(`/${hash}`);
    }
  };

  const closeAndRoute = (path: string) => {
    setIsOpen(false);
    router.push(path);
  };

  const items: CommandItem[] = [
    {
      id: 'jaithraya',
      category: 'Case Studies',
      title: 'Jaithraya - Proprietary Production System',
      subtitle: 'Founding AI Engineer · PostgreSQL, Redis & BullMQ Workflows · Oct 2026 - Present',
      action: () => closeAndRoute('/projects/jaithraya/'),
      icon: <Briefcase size={16} />
    },
    {
      id: 'prakul',
      category: 'Case Studies',
      title: 'PraKul - Ayurveda Digital Learning Case Study',
      subtitle: 'Sole Engineer · Next.js 16 Turborepo, Prisma & 3D Labs · prakul.co.in',
      action: () => closeAndRoute('/projects/prakul/'),
      icon: <ExternalLink size={16} />
    },
    {
      id: 'contextforge',
      category: 'Case Studies',
      title: 'ContextForge - Reconstructive Agent Memory Runtime',
      subtitle: '8-stage critique-gated memory · pgvector / Milvus / Redis · CoT-free write-back',
      action: () => closeAndRoute('/projects/contextforge/'),
      icon: <Layers size={16} />
    },
    {
      id: 'project-aether',
      category: 'Case Studies',
      title: 'Project Aether - Rust Transactional Runtime',
      subtitle: 'Policy engine, tar quarantine undo/redo, SHA-256 SQLite WAL & stdio worker',
      action: () => closeAndRoute('/projects/project-aether/'),
      icon: <Terminal size={16} />
    },
    {
      id: 'loadforge-ai',
      category: 'Case Studies',
      title: 'LoadForge AI - Fault Injection & k6 Reliability Lab',
      subtitle: 'Cloudflare Workers + D1 control plane, allowlisted k6 & Toxiproxy scenarios',
      action: () => closeAndRoute('/projects/loadforge-ai/'),
      icon: <Cpu size={16} />
    },
    {
      id: 'universal-browser-search-api',
      category: 'Case Studies',
      title: 'Universal Web Search & Browser API',
      subtitle: '9 FastAPI routers, MCP JSON-RPC 2024-11-05, SSRF guards & Next.js playground',
      action: () => closeAndRoute('/projects/universal-browser-search-api/'),
      icon: <Search size={16} />
    },
    {
      id: 'four-in-a-row',
      category: 'Case Studies',
      title: '4-in-a-Row - Go WebSocket & Kafka Multiplayer',
      subtitle: 'Gorilla WebSockets, 10s tactical bot fallback, 30s reconnect & Kafka analytics',
      action: () => closeAndRoute('/projects/four-in-a-row/'),
      icon: <Cpu size={16} />
    },
    {
      id: 'aurascribe',
      category: 'Case Studies',
      title: 'AuraScribe - Local-First Speech Transcription Studio',
      subtitle: '16 kHz PCM WAV in IndexedDB, TXT/JSON/SRT/VTT exports & faster-whisper sidecar',
      action: () => closeAndRoute('/projects/aurascribe/'),
      icon: <Volume2 size={16} />
    },
    {
      id: 'project-raseed',
      category: 'Case Studies',
      title: 'Project Raseed - Google Agentic AI Day Receipt Manager',
      subtitle: 'Team Mugiwara no Ichimi · Flutter + Firebase client & multimodal parsing flows',
      action: () => closeAndRoute('/projects/project-raseed/'),
      icon: <Award size={16} />
    },
    {
      id: 'dilsedaan',
      category: 'Case Studies',
      title: 'DilSeDaan - Blockchain Donation Accountability Prototype',
      subtitle: '4 Solidity OpenZeppelin contracts, Express/MongoDB API & Ethers v6 client',
      action: () => closeAndRoute('/projects/dilsedaan/'),
      icon: <Layers size={16} />
    },
    {
      id: 'research-lab',
      category: 'Research & Journal',
      title: 'Research Lab - Versioned Connectome Circuit Analysis',
      subtitle: 'Self-Healing, Reproducible Circuit Analysis & Digital Immortality Mission',
      action: () => closeAndRoute('/research/'),
      icon: <FlaskConical size={16} />
    },
    {
      id: 'research-journal',
      category: 'Research & Journal',
      title: 'Research Journal - Systems, Connectomics & Failures',
      subtitle: 'Searchable technical notes, postmortems & architecture essays',
      action: () => closeAndRoute('/journal/'),
      icon: <BookOpen size={16} />
    },
    {
      id: 'projects-directory',
      category: 'Case Studies',
      title: 'All Projects Directory (3 Tiers)',
      subtitle: 'Flagship Case Studies, Filterable Engineering Gallery & Archive',
      action: () => closeAndRoute('/projects/'),
      icon: <Layers size={16} />
    },
    {
      id: 'vaidyam',
      category: 'Case Studies',
      title: 'Vaidyam Storefront - Zero-to-Launch Case Study',
      subtitle: 'Kerala Ayurveda Ltd. · Custom Shopify Plus Storefront',
      action: () => closeAndRoute('/projects/vaidyam/'),
      icon: <Layers size={16} />
    },
    {
      id: 'memo-no-sekai',
      category: 'Tools',
      title: 'Memo no Sekai - Encrypted Offline Notes',
      subtitle: 'Interactive Study & Note System · AES Offline PWA',
      action: () => closeAndRoute('/projects/memo-no-sekai/'),
      icon: <Sparkles size={16} />
    },
    {
      id: 'mission',
      category: 'Research & Journal',
      title: 'Digital Immortality - Lifelong Research Mission',
      subtitle: 'Memory Preservation, Personal Knowledge Graphs & Identity Ethics',
      action: () => closeAndNavigate('#mission'),
      icon: <Sparkles size={16} />
    },
    {
      id: 'chimera',
      category: 'Case Studies',
      title: 'Project Chimera - Case Study & Interactive Demo',
      subtitle: 'NASA Space Apps 2025 · 5-Agent Bioscience Reasoning Prototype',
      action: () => closeAndRoute('/projects/project-chimera/'),
      icon: <Cpu size={16} />
    },
    {
      id: 'family',
      category: 'Case Studies',
      title: 'Know Your Parents - Case Study & Memory Demo',
      subtitle: 'Browser-First React 19 + Dexie/IndexedDB + Earlier GraphRAG Prototype',
      action: () => closeAndRoute('/projects/know-your-parents/'),
      icon: <Layers size={16} />
    },
    {
      id: 'poll',
      category: 'Case Studies',
      title: 'Live Poll Automation Platform - IIT Ropar Case Study',
      subtitle: 'IIT Ropar Internship · Real-Time Streaming Whisper AI',
      action: () => closeAndRoute('/projects/live-poll-automation/'),
      icon: <Terminal size={16} />
    },
    {
      id: 'phoenix',
      category: 'Case Studies',
      title: 'Project Phoenix - Autonomous Recovery Spec',
      subtitle: 'Python 7-Module Self-Correction, Meta-Learning RL & Rollback Controls',
      action: () => closeAndRoute('/projects/project-phoenix/'),
      icon: <Cpu size={16} />
    },
    {
      id: 'experience-journey',
      category: 'Experience',
      title: 'Professional Journey & Mentors',
      subtitle: 'Work History, Freelancing, Leadership & Mentor Learnings',
      action: () => closeAndNavigate('#journey'),
      icon: <Briefcase size={16} />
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
      title: 'Download Resume PDF',
      subtitle: 'Shaik Balaji Mahammad Rafi · Updated Curriculum Vitae',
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
            showTemporaryStatus('Copy failed - reach out at s.b.m.rafi01@gmail.com');
          });
      },
      icon: <Command size={16} />
    },
    {
      id: 'theme-toggle',
      category: 'Actions',
      title: 'Toggle Light / Dark Theme',
      subtitle: 'Switch between obsidian dark mode and editorial light mode',
      action: () => {
        const next = toggleTheme();
        sound.click();
        showTemporaryStatus(`Switched to ${next} mode.`);
        setIsOpen(false);
      },
      icon: <Sun size={16} />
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
