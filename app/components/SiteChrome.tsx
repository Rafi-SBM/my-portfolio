'use client';

import { useState, useEffect, useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Menu,
  X,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Award,
  Sparkles,
  Cpu,
  Trophy,
  Brain,
  Network,
  Briefcase,
  ChevronDown,
  Terminal,
  User,
  BookOpen,
  FlaskConical,
  FolderGit2
} from 'lucide-react';
import CommandPalette from './CommandPalette';
import UniqueFooter from './UniqueFooter';
import { sound } from './AudioEngine';
import { navigateToSection } from '../lib/navigation';
import { applyTheme, getStoredTheme, toggleTheme, type ThemeMode } from '../lib/theme';
import { RESUME_PATH } from '../data';

interface NavDropdownItem {
  label: string;
  href: string;
  desc: string;
  icon: ReactNode;
  gradient: string;
  iconColor: string;
  badge?: string;
}

interface NavCategory {
  id: string;
  label: string;
  tagline: string;
  items: NavDropdownItem[];
}

interface SiteHeaderProps {
  isHome?: boolean;
}

export function SiteHeader({ isHome = false }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [audioActive, setAudioActive] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mobileMenuBtnRef = useRef<HTMLButtonElement | null>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setAudioActive(sound.isEnabled());
    setTheme(getStoredTheme());

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    };

    const handleThemeEvent = (e: Event) => {
      const next = (e as CustomEvent<{ theme: ThemeMode }>).detail?.theme;
      if (next === 'light' || next === 'dark') {
        setTheme(next);
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'rafisbm-theme' && (e.newValue === 'light' || e.newValue === 'dark')) {
        applyTheme(e.newValue, false);
        setTheme(e.newValue);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    window.addEventListener('themechange', handleThemeEvent);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
      window.removeEventListener('themechange', handleThemeEvent);
      window.removeEventListener('storage', handleStorage);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => {
      mobileCloseBtnRef.current?.focus();
    }, 30);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const toggleAudio = () => {
    const next = sound.toggle();
    setAudioActive(next);
  };

  const handleToggleTheme = () => {
    sound.click();
    const next = toggleTheme();
    setTheme(next);
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMenu = false
  ) => {
    sound.click();
    setOpenDropdown(null);

    if (isHome && href.startsWith('/#')) {
      e.preventDefault();
      const hash = href.slice(1);
      if (closeMenu) {
        setMenuOpen(false);
        setTimeout(() => {
          navigateToSection(hash, true);
        }, 45);
      } else {
        navigateToSection(hash, true);
      }
      return;
    }

    if (closeMenu) {
      setMenuOpen(false);
    }
  };

  const navCategories: NavCategory[] = [
    {
      id: 'overview',
      label: 'Overview',
      tagline: 'IDENTITY & JOURNEY',
      items: [
        {
          label: 'About Me',
          href: '/#about',
          desc: 'Founding AI Engineer at Jaithraya · B.Tech CSE 8.97 CGPA',
          icon: <User size={17} />,
          gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(37, 99, 235, 0.15))',
          iconColor: '#38bdf8'
        },
        {
          label: 'Professional Journey',
          href: '/#journey',
          desc: 'Jaithraya, Kerala Ayurveda, IIT Ropar, Freelancing & Mentors',
          icon: <Briefcase size={17} />,
          gradient: 'linear-gradient(135deg, rgba(129, 140, 248, 0.22), rgba(56, 189, 248, 0.15))',
          iconColor: '#818cf8'
        },
        {
          label: 'Hackathons & Credentials',
          href: '/#hackathons',
          desc: 'Google Cloud Finalist, NASA Space Apps & 16 Certifications',
          icon: <Trophy size={17} />,
          gradient: 'linear-gradient(135deg, rgba(250, 204, 21, 0.22), rgba(234, 88, 12, 0.15))',
          iconColor: '#facc15'
        },
        {
          label: 'Technical Capabilities',
          href: '/#capabilities',
          desc: 'Distributed systems, agentic orchestration & RAG toolkits',
          icon: <Network size={17} />,
          gradient: 'linear-gradient(135deg, rgba(52, 211, 153, 0.22), rgba(5, 150, 105, 0.15))',
          iconColor: '#34d399'
        }
      ]
    },
    {
      id: 'systems',
      label: 'Systems & Cases',
      tagline: 'THREE-TIER PORTFOLIO',
      items: [
        {
          label: 'All Projects Directory',
          href: '/projects/',
          desc: 'Flagship case studies, filterable engineering gallery & archive',
          icon: <FolderGit2 size={17} />,
          gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(16, 185, 129, 0.15))',
          iconColor: '#38bdf8',
          badge: '3 TIERS'
        },
        {
          label: 'Jaithraya Case Study',
          href: '/projects/jaithraya/',
          desc: 'Distributed PostgreSQL, Redis, BullMQ & LLM discovery pipelines',
          icon: <Terminal size={17} />,
          gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(37, 99, 235, 0.15))',
          iconColor: '#38bdf8',
          badge: 'FLAGSHIP'
        },
        {
          label: 'PraKul Case Study',
          href: '/projects/prakul/',
          desc: 'AI-powered Ayurveda education ecosystem & 3D BAMS labs',
          icon: <Award size={17} />,
          gradient: 'linear-gradient(135deg, rgba(251, 191, 36, 0.22), rgba(249, 115, 22, 0.15))',
          iconColor: '#fbbf24'
        },
        {
          label: 'Interactive System Decks',
          href: '/#systems',
          desc: 'Live runnable simulations for Chimera, GraphRAG, Poll & Phoenix',
          icon: <Cpu size={17} />,
          gradient: 'linear-gradient(135deg, rgba(192, 132, 252, 0.22), rgba(147, 51, 234, 0.15))',
          iconColor: '#c084fc'
        }
      ]
    },
    {
      id: 'research',
      label: 'Research & Journal',
      tagline: 'SCIENCE & WRITING',
      items: [
        {
          label: 'Research Lab - Connectomes',
          href: '/research/',
          desc: 'Self-Healing, Reproducible Circuit Analysis for Versioned Connectomes',
          icon: <FlaskConical size={17} />,
          gradient: 'linear-gradient(135deg, rgba(192, 132, 252, 0.22), rgba(56, 189, 248, 0.15))',
          iconColor: '#c084fc',
          badge: 'LAB'
        },
        {
          label: 'Digital Immortality Mission',
          href: '/#mission',
          desc: 'Lifelong memory archives, ethics & cognitive continuity vision',
          icon: <Brain size={17} />,
          gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(168, 85, 247, 0.15))',
          iconColor: '#38bdf8'
        },
        {
          label: 'Research Journal',
          href: '/journal/',
          desc: 'Technical articles, experiment notes, failures & systems essays',
          icon: <BookOpen size={17} />,
          gradient: 'linear-gradient(135deg, rgba(74, 222, 128, 0.22), rgba(16, 185, 129, 0.15))',
          iconColor: '#4ade80'
        }
      ]
    }
  ];

  return (
    <header className="edition-header">
      <Link
        href={isHome ? '#top' : '/'}
        className="edition-logo"
        onClick={(e) => handleLinkClick(e, '/#top')}
        onMouseEnter={() => sound.hover()}
      >
        <span className="logo-box">R</span>
        <span className="logo-text">
          <b>RAFI</b> EDITIONS ’26
        </span>
      </Link>

      <nav className="desktop-nav" aria-label="Main Navigation">
        {navCategories.map((cat) => {
          const isOpen = openDropdown === cat.id;
          return (
            <div
              key={cat.id}
              className={`nav-category-group ${isOpen ? 'open' : ''}`}
              onMouseEnter={() => {
                if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                sound.hover();
                setOpenDropdown(cat.id);
              }}
              onMouseLeave={() => {
                dropdownTimeoutRef.current = setTimeout(() => {
                  setOpenDropdown(null);
                }, 180);
              }}
            >
              <button
                type="button"
                className={`nav-category-trigger ${isOpen ? 'active' : ''}`}
                aria-expanded={isOpen}
                onClick={() => {
                  sound.click();
                  setOpenDropdown(isOpen ? null : cat.id);
                }}
              >
                <span>{cat.label}</span>
                <ChevronDown size={13} className="nav-chevron" />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    className="nav-dropdown-menu"
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="nav-dropdown-header">
                      <span className="nav-dropdown-tagline">{cat.tagline}</span>
                      <span className="nav-dropdown-dot" />
                    </div>

                    <div className="nav-dropdown-items-stack">
                      {cat.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="nav-dropdown-item"
                          onClick={(e) => handleLinkClick(e, item.href)}
                        >
                          <div
                            className="nav-item-icon-box"
                            style={{
                              background: item.gradient,
                              color: item.iconColor
                            }}
                          >
                            {item.icon}
                          </div>
                          <div className="nav-item-text">
                            <div className="nav-item-title-row">
                              <span className="nav-item-title">{item.label}</span>
                              {item.badge && (
                                <span className="nav-item-badge">{item.badge}</span>
                              )}
                              <ArrowUpRight size={13} className="nav-item-arrow" />
                            </div>
                            <span className="nav-item-desc">{item.desc}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        <Link
          href="/#contact"
          className="nav-category-trigger"
          onClick={(e) => handleLinkClick(e, '/#contact')}
          onMouseEnter={() => sound.hover()}
        >
          <span>Contact</span>
        </Link>
      </nav>

      <div className="header-actions">
        <CommandPalette />

        <button
          type="button"
          className="audio-toggle-btn theme-toggle-btn"
          onClick={handleToggleTheme}
          title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>

        <button
          type="button"
          className="audio-toggle-btn"
          onClick={toggleAudio}
          title={audioActive ? 'Mute audio feedback' : 'Enable haptic audio feedback'}
          aria-label="Toggle audio"
        >
          {audioActive ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>

        <a
          className="resume-pill-btn"
          href={RESUME_PATH}
          download
          onClick={() => sound.click()}
          onMouseEnter={() => sound.hover()}
        >
          <Download size={14} /> Resume
        </a>

        <button
          ref={mobileMenuBtnRef}
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            sound.click();
            setMenuOpen(!menuOpen);
          }}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="mobile-nav-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div className="mobile-drawer-topbar">
              <span className="mobile-nav-group-title">NAVIGATION</span>
              <button
                ref={mobileCloseBtnRef}
                type="button"
                className="mobile-drawer-close-btn"
                onClick={() => {
                  sound.click();
                  setMenuOpen(false);
                  mobileMenuBtnRef.current?.focus();
                }}
                aria-label="Close Navigation Menu"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="mobile-nav-categories" aria-label="Mobile Navigation">
              {navCategories.map((cat) => (
                <div key={cat.id} className="mobile-nav-group">
                  <div className="mobile-nav-group-title">{cat.label}</div>
                  {cat.items.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="mobile-nav-item"
                      onClick={(e) => handleLinkClick(e, item.href, true)}
                    >
                      <div
                        className="mobile-nav-item-icon"
                        style={{
                          background: item.gradient,
                          color: item.iconColor
                        }}
                      >
                        {item.icon}
                      </div>
                      <div className="mobile-nav-item-content">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span className="mobile-nav-item-title">{item.label}</span>
                          {item.badge && (
                            <span className="nav-item-badge">{item.badge}</span>
                          )}
                        </div>
                        <span className="mobile-nav-item-desc">{item.desc}</span>
                      </div>
                      <ArrowUpRight size={15} className="text-muted" />
                    </Link>
                  ))}
                </div>
              ))}
              <div className="mobile-nav-group">
                <div className="mobile-nav-group-title">DIRECT CONNECT</div>
                <Link
                  href="/#contact"
                  className="mobile-nav-item"
                  onClick={(e) => handleLinkClick(e, '/#contact', true)}
                >
                  <div className="mobile-nav-item-icon">
                    <Sparkles size={16} />
                  </div>
                  <div className="mobile-nav-item-content">
                    <span className="mobile-nav-item-title">Contact &amp; Inquiries</span>
                    <span className="mobile-nav-item-desc">Reach out for engineering or research roles</span>
                  </div>
                  <ArrowUpRight size={15} className="text-muted" />
                </Link>
              </div>
            </nav>
            <div className="mobile-nav-footer">
              <a
                href="mailto:s.b.m.rafi01@gmail.com"
                className="mobile-contact-btn"
                onClick={() => sound.click()}
              >
                s.b.m.rafi01@gmail.com
              </a>
              <a
                href={RESUME_PATH}
                download
                className="mobile-resume-btn"
                onClick={() => sound.click()}
              >
                <Download size={16} /> Download Resume PDF
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function SiteFooter() {
  return <UniqueFooter />;
}
