'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, useScroll, useSpring, AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowUp,
  Download,
  Github,
  Linkedin,
  Menu,
  X,
  Volume2,
  VolumeX,
  ExternalLink,
  Award,
  Sparkles,
  Cpu,
  Trophy,
  Brain,
  Infinity,
  Database,
  Network,
  Briefcase,
  ChevronDown,
  Terminal,
  User
} from 'lucide-react';
import Preloader from './components/Preloader';
const HeroScene = dynamic(() => import('./components/HeroScene'), { ssr: false });
import FeaturedSystemsStack from './components/FeaturedSystemsStack';
import FeaturedJourneyStack from './components/FeaturedJourneyStack';
import HackathonGallery from './components/HackathonGallery';
import CommandPalette from './components/CommandPalette';
import HolographicCard from './components/HolographicCard';
import CustomCursor from './components/CustomCursor';
import ContactForm from './components/ContactForm';
import { sound } from './components/AudioEngine';
import { navigateToSection } from './lib/navigation';
import {
  RESUME_PATH,
  PROFILE_PATH,
  PROFILE_SM_PATH,
  additionalProjects,
  hackathons,
  certifications,
  skills
} from './data';

const Reveal = ({
  children,
  delay = 0,
  y = 35
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
}) => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

interface NavDropdownItem {
  label: string;
  href: string;
  desc: string;
  icon: React.ReactNode;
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

export default function Portfolio() {
  const prefersReducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [audioActive, setAudioActive] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mobileMenuBtnRef = useRef<HTMLButtonElement | null>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setAudioActive(sound.isEnabled());

    const handleHashNavigation = () => {
      if (window.location.hash) {
        navigateToSection(window.location.hash, false);
      }
    };

    if (window.location.hash) {
      requestAnimationFrame(handleHashNavigation);
    }

    document.title = 'Shaik Balaji Mahammad Rafi | Founding AI Engineer';

    const handleScroll = () => {
      const heroEl = document.getElementById('top') || document.querySelector('.edition-hero');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setShowBackToTop(rect.bottom <= 40);
      } else {
        setShowBackToTop(window.scrollY > 600);
      }
    };

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    };

    window.addEventListener('hashchange', handleHashNavigation);
    window.addEventListener('popstate', handleHashNavigation);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleGlobalKeyDown);
    handleScroll();

    return () => {
      window.removeEventListener('hashchange', handleHashNavigation);
      window.removeEventListener('popstate', handleHashNavigation);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleGlobalKeyDown);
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

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMenu = false
  ) => {
    sound.click();
    if (!href.startsWith('#')) return;
    e.preventDefault();
    setOpenDropdown(null);
    if (closeMenu) {
      setMenuOpen(false);
      setTimeout(() => {
        navigateToSection(href, true);
      }, 45);
    } else {
      navigateToSection(href, true);
    }
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const toggleAudio = () => {
    const next = sound.toggle();
    setAudioActive(next);
  };

  const navCategories: NavCategory[] = [
    {
      id: 'overview',
      label: 'Overview',
      tagline: 'PROFILE & PHILOSOPHY',
      items: [
        {
          label: 'About Me',
          href: '#about',
          desc: 'Academic profile, leadership trajectory & core values',
          icon: <User size={17} />,
          gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(37, 99, 235, 0.15))',
          iconColor: '#38bdf8'
        },
        {
          label: 'Engineering Philosophy',
          href: '#mission',
          desc: 'First-principles manifesto, Kaizen discipline & digital substrate',
          icon: <Brain size={17} />,
          gradient: 'linear-gradient(135deg, rgba(192, 132, 252, 0.22), rgba(147, 51, 234, 0.15))',
          iconColor: '#c084fc'
        }
      ]
    },
    {
      id: 'systems',
      label: 'Systems & Tools',
      tagline: 'PRODUCTION ARCHITECTURES',
      items: [
        {
          label: 'Featured Systems',
          href: '#systems',
          desc: 'NASA Chimera, GraphRAG, Speech AI & Project Phoenix',
          icon: <Cpu size={17} />,
          gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(16, 185, 129, 0.15))',
          iconColor: '#38bdf8'
        },
        {
          label: 'Production & Open Source',
          href: '#tools',
          desc: 'Jaithraya, PraKul, Vaidyam, Memo no Sekai & PySan',
          icon: <Terminal size={17} />,
          gradient: 'linear-gradient(135deg, rgba(251, 191, 36, 0.22), rgba(249, 115, 22, 0.15))',
          iconColor: '#fbbf24'
        }
      ]
    },
    {
      id: 'journey',
      label: 'Journey & Honors',
      tagline: 'EXPERIENCE & VALIDATION',
      items: [
        {
          label: 'Professional Journey',
          href: '#journey',
          desc: 'Work Experience, Freelancing, Leadership & Mentor Learnings',
          icon: <Briefcase size={17} />,
          gradient: 'linear-gradient(135deg, rgba(129, 140, 248, 0.22), rgba(56, 189, 248, 0.15))',
          iconColor: '#818cf8'
        },
        {
          label: 'Hackathons & Honors',
          href: '#hackathons',
          desc: 'Google Cloud Grand Finalist & NASA Space Apps Global',
          icon: <Trophy size={17} />,
          gradient: 'linear-gradient(135deg, rgba(250, 204, 21, 0.22), rgba(234, 88, 12, 0.15))',
          iconColor: '#facc15'
        }
      ]
    },
    {
      id: 'expertise',
      label: 'Expertise',
      tagline: 'STACK & CERTIFICATION',
      items: [
        {
          label: 'Technical Capabilities',
          href: '#capabilities',
          desc: 'Multi-agent swarms, verifiable graph memory & cloud infrastructure',
          icon: <Network size={17} />,
          gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(168, 85, 247, 0.15))',
          iconColor: '#38bdf8'
        },
        {
          label: 'Verified Certifications',
          href: '#certifications',
          desc: 'Google Cloud, AWS, IITs NPTEL & Columbia University',
          icon: <Award size={17} />,
          gradient: 'linear-gradient(135deg, rgba(52, 211, 153, 0.22), rgba(5, 150, 105, 0.15))',
          iconColor: '#34d399'
        }
      ]
    }
  ];

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#content">
        Skip to main content
      </a>

      <Preloader />
      <CustomCursor />
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />

      <header className="edition-header">
        <a
          href="#top"
          className="edition-logo"
          onClick={(e) => handleAnchorClick(e, '#top')}
          onMouseEnter={() => sound.hover()}
        >
          <span className="logo-box">R</span>
          <span className="logo-text">
            <b>RAFI</b> EDITIONS ’26
          </span>
        </a>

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
                          <a
                            key={item.label}
                            href={item.href}
                            className="nav-dropdown-item"
                            onClick={(e) => handleAnchorClick(e, item.href)}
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
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <a
            href="#contact"
            className="nav-category-trigger"
            onClick={(e) => handleAnchorClick(e, '#contact')}
            onMouseEnter={() => sound.hover()}
          >
            <span>Contact</span>
          </a>
        </nav>

        <div className="header-actions">
          <CommandPalette />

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
                      <a
                        key={item.label}
                        href={item.href}
                        className="mobile-nav-item"
                        onClick={(e) => handleAnchorClick(e, item.href, true)}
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
                      </a>
                    ))}
                  </div>
                ))}
                <div className="mobile-nav-group">
                  <div className="mobile-nav-group-title">DIRECT CONNECT</div>
                  <a
                    href="#contact"
                    className="mobile-nav-item"
                    onClick={(e) => handleAnchorClick(e, '#contact', true)}
                  >
                    <div className="mobile-nav-item-icon">
                      <Sparkles size={16} />
                    </div>
                    <div className="mobile-nav-item-content">
                      <span className="mobile-nav-item-title">Contact & Inquiries</span>
                      <span className="mobile-nav-item-desc">Reach out for engineering roles</span>
                    </div>
                    <ArrowUpRight size={15} className="text-muted" />
                  </a>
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

      <main id="content">
        <section className="edition-hero" id="top">
          <HeroScene />

          <div className="hero-monumental-stage">
            <motion.h1
              className="hero-monumental-heading"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
            >
              Building Today.
              <br />
              Researching <span className="hero-gradient-text">Tomorrow.</span>
            </motion.h1>

            <motion.p
              className="hero-monumental-subtitle"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.85, delay: 0.4 }}
            >
              <strong>Shaik Balaji Mahammad Rafi</strong> — Founding AI Engineer at <strong>Jaithraya</strong>.
              Architecting distributed PostgreSQL &amp; Redis workers, production multi-agent systems,
              and long-horizon personal memory &amp; digital immortality research.
            </motion.p>

            <motion.div
              className="hero-action-cluster"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.75, delay: 0.55 }}
            >
              <a
                href="#mission"
                className="hero-primary-btn"
                onClick={(e) => handleAnchorClick(e, '#mission')}
                onMouseEnter={() => sound.hover()}
              >
                The Lifelong Mission <Infinity size={15} />
              </a>

              <a
                href="#systems"
                className="hero-secondary-btn"
                onClick={(e) => handleAnchorClick(e, '#systems')}
                onMouseEnter={() => sound.hover()}
              >
                Explore Systems <ArrowUpRight size={15} />
              </a>

              <a
                href={RESUME_PATH}
                download
                className="hero-secondary-btn"
                onClick={() => sound.click()}
                onMouseEnter={() => sound.hover()}
              >
                <Download size={15} /> Resume PDF
              </a>
            </motion.div>

            <p className="hero-resume-note">
              Résumé PDF reflects the April 2026 baseline prior to joining Jaithraya.
            </p>
          </div>

          <div className="hero-bottom-bar">
            <div className="hero-statement">
              <p>
                <strong>Featured System Architectures</strong> — Production workers at Jaithraya &amp;
                Kerala Ayurveda alongside open multi-agent research prototypes.
              </p>
            </div>

            <div className="hero-system-index">
              <a
                href="#about"
                onClick={(e) => handleAnchorClick(e, '#about')}
                onMouseEnter={() => sound.hover()}
              >
                <b>00</b> Profile &amp; Background
              </a>
              <a
                href="#mission"
                onClick={(e) => handleAnchorClick(e, '#mission')}
                onMouseEnter={() => sound.hover()}
              >
                <b>01</b> Lifelong Mission
              </a>
              <a
                href="#capabilities"
                onClick={(e) => handleAnchorClick(e, '#capabilities')}
                onMouseEnter={() => sound.hover()}
              >
                <b>02</b> Capabilities Radar
              </a>
              <a
                href="#certifications"
                onClick={(e) => handleAnchorClick(e, '#certifications')}
                onMouseEnter={() => sound.hover()}
              >
                <b>03</b> Verified Credentials
              </a>
              <a
                href="#journey"
                onClick={(e) => handleAnchorClick(e, '#journey')}
                onMouseEnter={() => sound.hover()}
              >
                <b>04</b> Work Experience
              </a>
              <a
                href="#hackathons"
                onClick={(e) => handleAnchorClick(e, '#hackathons')}
                onMouseEnter={() => sound.hover()}
              >
                <b>05</b> Global Hackathons
              </a>
            </div>
          </div>
        </section>

        <section className="edition-about-section" id="about">
          <Reveal>
            <div className="section-overline">PROFILE &amp; BACKGROUND</div>
            <h2 className="section-heading">
              Architecting Intelligence.
              <br />
              Driven by Kaizen.
            </h2>

            <div className="about-split-layout">
              <div className="about-profile-card">
                <div className="profile-img-frame">
                  <img
                    src={PROFILE_PATH}
                    srcSet={`${PROFILE_SM_PATH} 480w, ${PROFILE_PATH} 1200w`}
                    sizes="(max-width: 768px) 92vw, 380px"
                    alt="Shaik Balaji Mahammad Rafi"
                    className="profile-img"
                  />
                </div>

                <div className="profile-name-block">
                  <h3>Shaik Balaji Mahammad Rafi</h3>
                  <p>Founding AI Engineer at Jaithraya · B.Tech CSE &apos;26</p>
                </div>
              </div>

              <div className="about-bio-column">
                <div className="about-bio-text">
                  <p>
                    I&apos;m <strong>Shaik Balaji Mahammad Rafi</strong>, Founding AI Engineer at{' '}
                    <strong className="text-highlight">Jaithraya</strong> and a 2026 Computer Science
                    graduate (B.Tech, VVIT, <strong>8.97 CGPA</strong>). My engineering focuses on
                    distributed job discovery pipelines, structured LLM document generation, and reliable
                    PostgreSQL + Redis + BullMQ systems.
                  </p>
                  <p>
                    Before leading platform architecture at Jaithraya, I shipped the zero-to-launch{' '}
                    <strong className="text-highlight">Vaidyam</strong> storefront and Ayurvedic Agentic RAG at{' '}
                    <strong className="text-highlight">Kerala Ayurveda Ltd.</strong>, engineered a real-time
                    speech-to-poll platform at <strong className="text-highlight">IIT Ropar</strong>,
                    co-authored <strong className="text-highlight">PraKul</strong>, and competed in
                    Bengaluru as a <strong className="text-highlight">Google Cloud Agentic AI Day Grand Finalist</strong>.
                  </p>
                  <p>
                    Guided by <em>Kaizen</em> (continuous incremental improvement), I study Japanese alongside
                    engineering — earning an <strong>Elite Silver Medal (Top 5 in India)</strong> in Business
                    Japanese from NPTEL &amp; IIT Madras — while dedicating my long-term research curiosity
                    to human memory preservation and digital continuity.
                  </p>
                </div>

                <div className="about-metrics-grid">
                  <div className="metric-cell">
                    <b>8.97</b>
                    <span>CGPA · B.Tech CSE, VVIT &apos;26</span>
                  </div>
                  <div className="metric-cell">
                    <b>57K+</b>
                    <span>Competitors · Google Finalist</span>
                  </div>
                  <div className="metric-cell">
                    <b>16</b>
                    <span>Verified Certifications</span>
                  </div>
                  <div className="metric-cell">
                    <b>Top 5</b>
                    <span>in India · NPTEL Japanese</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="edition-mission-section" id="mission">
          <Reveal>
            <h2 className="mission-main-heading">
              Preserving Human Legacy:
              <br />
              <span className="hero-gradient-text">Digital Immortality.</span>
            </h2>
            <p className="mission-lead-manifesto">
              A lifelong applied research direction exploring how multimodal archives, verifiable personal
              knowledge graphs, and ethical cognitive models might preserve human memory and intellectual
              continuity across decades.
            </p>

            <div className="mission-pillars-grid">
              <div className="mission-card">
                <div className="mission-card-icon">
                  <Database size={22} className="text-cyan" />
                </div>
                <h3 className="mission-card-title">Pillar 01: Multimodal Archives</h3>
                <p className="mission-card-desc">
                  High-integrity capture of oral histories, personal writings, and lived context organized into encrypted, verifiable knowledge graphs with explicit consent boundaries.
                </p>
                <div className="mission-card-meta">
                  <span className="meta-tag">GROUNDED IN</span>
                  <span className="meta-val">Know Your Parents Prototype</span>
                </div>
              </div>

              <div className="mission-card">
                <div className="mission-card-icon">
                  <Brain size={22} className="text-purple" />
                </div>
                <h3 className="mission-card-title">Pillar 02: Cognitive Modeling</h3>
                <p className="mission-card-desc">
                  Studying persona representation as faithful retrieval over an individual&apos;s grounded reasoning style and values — distinct from consciousness transfer itself.
                </p>
                <div className="mission-card-meta">
                  <span className="meta-tag">GROUNDED IN</span>
                  <span className="meta-val">Project Chimera Prototypes</span>
                </div>
              </div>

              <div className="mission-card">
                <div className="mission-card-icon">
                  <Infinity size={22} className="text-emerald" />
                </div>
                <h3 className="mission-card-title">Pillar 03: Longevity Substrate</h3>
                <p className="mission-card-desc">
                  Resilient, format-agnostic storage architectures designed so personal archives remain readable and verifiable across shifting compute and storage generations.
                </p>
                <div className="mission-card-meta">
                  <span className="meta-tag">GROUNDED IN</span>
                  <span className="meta-val">Project Phoenix Prototype</span>
                </div>
              </div>
            </div>

            <div className="mission-quote-box">
              <p className="mission-quote-text">
                &ldquo;Memory preservation is an engineering discipline: building ethical, verifiable digital archives so lived wisdom endures beyond biological fragility — while remaining honest about the philosophical boundary between identity, memory, and consciousness.&rdquo;
              </p>
              <div className="mission-lineage-tags">
                <span className="lineage-label">INTELLECTUAL LINEAGE:</span>
                <span>Martine Rothblatt (Terasem)</span>
                <span>•</span>
                <span>Gordon Bell (MyLifeBits)</span>
                <span>•</span>
                <span>Ray Kurzweil</span>
                <span>•</span>
                <span>Berggruen Institute</span>
              </div>
            </div>
          </Reveal>
        </section>

        <FeaturedSystemsStack />

        <section className="edition-tools-section" id="tools">
          <Reveal>
            <div className="section-overline">FEATURED PROJECTS &amp; OPEN SOURCE</div>
            <h2 className="section-heading">
              Production applications.
              <br />
              Engineered for impact.
            </h2>
            <p className="section-sub">
              Production platforms, gamified learning apps, in-browser AST static analyzers, and developer tools.
            </p>

            <div className="tools-grid">
              {additionalProjects.map((p) => (
                <HolographicCard key={p.name} className="tool-card">
                  <article className="tool-card-inner">
                    <div className="tool-top-row">
                      <span className="tool-highlight-badge">{p.highlight}</span>
                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tool-external-link"
                          aria-label={`Open ${p.name}`}
                          onClick={() => sound.click()}
                          onMouseEnter={() => sound.hover()}
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                    <h3 className="tool-name">{p.name}</h3>
                    <p className="tool-tagline">{p.tagline}</p>
                    <div className="tool-tech-list">
                      {p.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tool-github-link"
                        onClick={() => sound.click()}
                        onMouseEnter={() => sound.hover()}
                      >
                        <Github size={14} /> Code <ArrowUpRight size={13} />
                      </a>
                    )}
                  </article>
                </HolographicCard>
              ))}
            </div>
          </Reveal>
        </section>

        <FeaturedJourneyStack />

        <section className="edition-hackathons-section" id="hackathons">
          <Reveal>
            <div className="section-overline">WORLD-SCALE VALIDATION</div>
            <h2 className="section-heading">
              Built under pressure.
              <br />
              Recognized on the global stage.
            </h2>
            <p className="section-sub">
              From breaking Guinness World Records with Google Cloud to engineering bio-intelligence for NASA.
            </p>

            <div className="hackathons-container">
              {hackathons.map((h, idx) => (
                <div key={h.id} className={`hackathon-spotlight-card spotlight-${h.id}`}>
                  <article className="hack-spotlight-inner">
                    <div className="hack-top-bar">
                      <div className="hack-award-pill">
                        <Trophy size={14} className="trophy-icon" />
                        <span>{h.badge}</span>
                      </div>
                      <span className="hack-period-tag">{h.period} • {h.location}</span>
                    </div>

                    <div className={`hack-body-layout ${idx % 2 === 1 ? 'hack-body-reversed' : ''}`}>
                      <div className="hack-content-left">
                        <h3 className="hack-spotlight-title">{h.title}</h3>
                        <div className="hack-role-subtitle">
                          <b>{h.role}</b> - <span className="text-cyan">{h.highlight}</span>
                        </div>
                        <p className="hack-spotlight-desc">{h.description}</p>

                        {h.stats && (
                          <div className="hack-stats-row">
                            {h.stats.map((st) => (
                              <div key={st.label} className="hack-stat-pill">
                                <span className="stat-num">{st.val}</span>
                                <span className="stat-txt">{st.label}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="hack-gallery-right">
                        <HackathonGallery images={h.images} title={h.title} />
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="edition-capabilities-section" id="capabilities">
          <Reveal>
            <div className="section-overline">CAPABILITIES RADAR</div>
            <h2 className="section-heading">
              Comprehensive toolkit for
              <br />
              intelligent architectures.
            </h2>

            <div className="capabilities-columns">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="capability-col">
                  <div className="cap-col-header">
                    <Cpu size={16} />
                    <h3>{category}</h3>
                  </div>
                  <div className="cap-items-list">
                    {items.map((item) => (
                      <div key={item} className="cap-item">
                        <span className="cap-dot" />
                        <span className="cap-name">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="edition-certs-section" id="certifications">
          <Reveal>
            <div className="section-overline">VERIFIED CREDENTIALS</div>
            <h2 className="section-heading">
              Continuous mastery &amp;
              <br />
              accredited standards.
            </h2>
            <p className="section-sub">
              16 verified professional credentials and competitive academic awards across AI safety, cloud architecture, and languages.
            </p>

            <div className="certs-grid">
              {certifications.map((c) => (
                <HolographicCard key={c.name} className="cert-card-wrap">
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-card"
                    onClick={() => sound.click()}
                    onMouseEnter={() => sound.hover()}
                  >
                    <div className="cert-top">
                      <span className="cert-issuer">{c.issuer}</span>
                      <span className="cert-year">{c.year}</span>
                    </div>
                    <h3 className="cert-name">{c.name}</h3>
                    <div className="cert-foot">
                      <span
                        className={`cert-level-badge ${
                          c.level.includes('Silver')
                            ? 'level-silver'
                            : c.level.includes('Professional')
                            ? 'level-pro'
                            : 'level-elite'
                        }`}
                      >
                        <Award size={12} /> {c.level}
                      </span>
                      <span className="cert-verify-link">
                        Verify <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </a>
                </HolographicCard>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="edition-contact-section" id="contact">
          <Reveal>
            <div className="section-overline">INITIATE COLLABORATION</div>
            <div className="contact-split-stage">
              <div className="contact-left-col">
                <p className="contact-subhead">Ready to engineer high-impact intelligence?</p>
                <h2 className="contact-main-heading">
                  Let’s build
                  <br />
                  together.
                </h2>

                <a
                  className="contact-email-link"
                  href="mailto:s.b.m.rafi01@gmail.com"
                  onClick={() => sound.click()}
                  onMouseEnter={() => sound.hover()}
                >
                  <span>s.b.m.rafi01@gmail.com</span>
                  <ArrowUpRight className="contact-arrow" />
                </a>

                <div className="contact-links-row">
                  <a
                    href="https://www.linkedin.com/in/rafi-s-b-m/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                    onClick={() => sound.click()}
                    onMouseEnter={() => sound.hover()}
                  >
                    <Linkedin size={15} /> LinkedIn
                  </a>
                  <a
                    href="https://github.com/Rafi-SBM"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                    onClick={() => sound.click()}
                    onMouseEnter={() => sound.hover()}
                  >
                    <Github size={15} /> GitHub
                  </a>
                  <a
                    href={RESUME_PATH}
                    download
                    className="social-pill"
                    onClick={() => sound.click()}
                    onMouseEnter={() => sound.hover()}
                  >
                    <Download size={15} /> Resume PDF (Apr 2026)
                  </a>
                </div>
                <p className="contact-resume-note">
                  Note: downloadable PDF reflects the April 2026 baseline prior to joining Jaithraya; latest experience is up to date on this page.
                </p>
              </div>

              <div className="contact-right-col">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </section>

        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.7, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 15 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="back-to-top-floating"
              onClick={() => {
                sound.click();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Back to top"
            >
              <ArrowUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>
      </main>

      <footer className="edition-colophon">
        <div className="colophon-left">
          <span>© 2026 SHAIK BALAJI MAHAMMAD RAFI</span>
          <span>{'// ALL RIGHTS RESERVED'}</span>
        </div>
      </footer>
    </MotionConfig>
  );
}
