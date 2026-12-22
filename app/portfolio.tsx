'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, useScroll, useSpring, AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowUp,
  Download,
  Github,
  Linkedin,
  Youtube,
  Award,
  Cpu,
  Trophy,
  Brain,
  Infinity,
  Database,
  FlaskConical,
  BookOpen
} from 'lucide-react';
import Preloader from './components/Preloader';
const HeroScene = dynamic(() => import('./components/HeroScene'), { ssr: false });
import { SiteHeader, SiteFooter } from './components/SiteChrome';
const FeaturedSystemsStack = dynamic(() => import('./components/FeaturedSystemsStack'));
const FeaturedJourneyStack = dynamic(() => import('./components/FeaturedJourneyStack'));
const ProjectDirectory = dynamic(() => import('./components/ProjectDirectory'));
const ResearchJournalList = dynamic(() => import('./components/ResearchJournalList'));
const HackathonGallery = dynamic(() => import('./components/HackathonGallery'));
import HolographicCard from './components/HolographicCard';
const CustomCursor = dynamic(() => import('./components/CustomCursor'), { ssr: false });
const ContactForm = dynamic(() => import('./components/ContactForm'));
import { sound } from './components/AudioEngine';
import { navigateToSection } from './lib/navigation';
import {
  RESUME_PATH,
  PROFILE_PATH,
  PROFILE_SM_PATH,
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

export default function Portfolio() {
  const prefersReducedMotion = useReducedMotion();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [enableHeroScene, setEnableHeroScene] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    const activate = () => setEnableHeroScene(true);

    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(activate, { timeout: 650 });
    } else {
      timeoutId = setTimeout(activate, 350);
    }

    return () => {
      if (idleId !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  useEffect(() => {
    const handleHashNavigation = () => {
      if (window.location.hash) {
        navigateToSection(window.location.hash, false);
      }
    };

    if (window.location.hash) {
      requestAnimationFrame(handleHashNavigation);
    }

    document.title = 'Shaik Balaji Mahammad Rafi (Rafi S.B.M.) | Founding AI Engineer';

    const handleScroll = () => {
      const heroEl = document.getElementById('top') || document.querySelector('.edition-hero');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setShowBackToTop(rect.bottom <= 40);
      } else {
        setShowBackToTop(window.scrollY > 600);
      }
    };

    window.addEventListener('hashchange', handleHashNavigation);
    window.addEventListener('popstate', handleHashNavigation);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('hashchange', handleHashNavigation);
      window.removeEventListener('popstate', handleHashNavigation);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    sound.click();
    if (!href.startsWith('#')) return;
    e.preventDefault();
    navigateToSection(href, true);
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#content">
        Skip to main content
      </a>

      <Preloader />
      <CustomCursor />
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />

      <SiteHeader isHome />

      <main id="content">
        <section className="edition-hero" id="top">
          {enableHeroScene ? <HeroScene /> : null}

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
              <strong>Shaik Balaji Mahammad Rafi</strong> (<strong>Rafi S.B.M.</strong>) - Founding AI Engineer at <strong>Jaithraya</strong>.
            </motion.p>

            <div className="hero-dimensions-strip" aria-label="Core Positioning Dimensions">
              <span>Production Engineering</span>
              <span aria-hidden="true">·</span>
              <span>Applied AI &amp; Distributed Systems</span>
              <span aria-hidden="true">·</span>
              <span>Versioned Connectomes &amp; Digital Memory Research</span>
            </div>

            <motion.div
              className="hero-action-cluster"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.75, delay: 0.55 }}
            >
              <Link
                href="/projects/"
                className="hero-primary-btn"
                onClick={() => sound.click()}
                onMouseEnter={() => sound.hover()}
              >
                Explore Case Studies <ArrowUpRight size={15} />
              </Link>

              <Link
                href="/research/"
                className="hero-secondary-btn"
                onClick={() => sound.click()}
                onMouseEnter={() => sound.hover()}
              >
                <FlaskConical size={15} /> Research Lab
              </Link>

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
          </div>

          <div className="hero-bottom-bar">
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
                <b>01</b> Research Lab &amp; Mission
              </a>
              <a
                href="#tools"
                onClick={(e) => handleAnchorClick(e, '#tools')}
                onMouseEnter={() => sound.hover()}
              >
                <b>02</b> Case Studies &amp; Tiers
              </a>
              <a
                href="#journey"
                onClick={(e) => handleAnchorClick(e, '#journey')}
                onMouseEnter={() => sound.hover()}
              >
                <b>03</b> Work Experience
              </a>
              <a
                href="#hackathons"
                onClick={(e) => handleAnchorClick(e, '#hackathons')}
                onMouseEnter={() => sound.hover()}
              >
                <b>04</b> Global Hackathons
              </a>
              <Link
                href="/journal/"
                onClick={() => sound.click()}
                onMouseEnter={() => sound.hover()}
              >
                <b>05</b> Research Journal
              </Link>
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
                    loading="lazy"
                    decoding="async"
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
                    <strong>Shaik Balaji Mahammad Rafi</strong> (commonly known as{' '}
                    <strong>Rafi S.B.M.</strong> or <strong>Rafi SBM</strong>) is Founding AI Engineer
                    at <strong className="text-highlight">Jaithraya</strong> and a 2026 B.Tech Computer
                    Science and Engineering graduate of Vasireddy Venkatadri International Technological
                    University (VVIT, <strong>8.97/10 CGPA</strong>). Previously an Agentic AI Intern
                    at Kerala Ayurveda Ltd., a Summer Intern at IIT Ropar - VLED Labs, and sole software
                    engineer of PraKul, he has been recognized as a Google Cloud Agentic AI Day Grand
                    Finalist, selected by Prof. Avishek Parui for the 2026 IIT Madras NPTEL Pre-Doc
                    research project <em>&ldquo;Memory, Media, and Affect in an Age of Artificial
                    Intelligence&rdquo;</em>, and honored as an NPTEL Discipline Star.
                  </p>
                  <p>
                    At <strong className="text-highlight">Jaithraya</strong>, I lead distributed job
                    discovery spanning 12 ATS platforms, deterministic eligibility filtering, and concurrent
                    LLM resume pipelines cutting end-to-end processing time by 80% on PostgreSQL, Redis,
                    and BullMQ. Previously, I delivered redesigned production Shopify PDPs (52% QoQ growth
                    in PDP-attributed revenue Q2 vs Q1 2026), built the zero-to-launch{' '}
                    <strong className="text-highlight">Vaidyam</strong> storefront, and engineered a
                    242-asana deterministic yoga platform &amp; Ayurvedic Agentic RAG (DeepEval/Ragas) at{' '}
                    <strong className="text-highlight">Kerala Ayurveda Ltd.</strong>, plus a real-time
                    speech-to-poll platform at <strong className="text-highlight">IIT Ropar</strong>.
                  </p>
                  <p>
                    Guided by <em>Kaizen</em> (continuous incremental improvement), I study Japanese alongside
                    engineering while focusing my research direction on reproducible circuit analysis for
                    versioned connectomes and ethical long-horizon personal memory systems.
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
              <span className="hero-gradient-text">Digital Immortality &amp; Connectomes Lab.</span>
            </h2>
            <p className="mission-lead-manifesto">
              A lifelong applied research direction exploring how verifiable personal memory graphs,
              fault-tolerant circuit analysis for versioned connectomes, and ethical cognitive models
              can endure across decades - without confusing engineering substrates with subjective consciousness.
            </p>

            <div className="active-research-callout">
              <div className="callout-badge-row">
                <span className="tool-highlight-badge">ACTIVE RESEARCH LAB DIRECTION</span>
                <span className="research-status-tag status-badge-progress">IN PROGRESS / PROPOSED</span>
              </div>
              <h3>Self-Healing, Reproducible Circuit Analysis for Versioned Connectomes</h3>
              <p>
                Investigating version-aware DAGs, content-addressed lineage diffs across open EM datasets
                (FlyWire, H01, MICrONS), and sandbox-gated operator repair so proofreading updates do not
                silently invalidate downstream circuit findings.
              </p>
              <div className="callout-actions">
                <Link
                  href="/research/"
                  className="launch-card-btn launch-primary-btn"
                  onClick={() => sound.click()}
                >
                  <FlaskConical size={15} />
                  <span>Open Research Lab</span>
                  <ArrowUpRight size={14} />
                </Link>
                <Link
                  href="/journal/why-versioned-connectomes-break-circuit-pipelines/"
                  className="case-study-cta-link"
                  onClick={() => sound.click()}
                >
                  Read Research Note <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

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
                <h3 className="mission-card-title">Pillar 02: Cognitive &amp; Circuit Modeling</h3>
                <p className="mission-card-desc">
                  Studying reproducible circuit analysis over versioned connectomes and grounded retrieval over reasoning styles - distinct from consciousness transfer itself.
                </p>
                <div className="mission-card-meta">
                  <span className="meta-tag">GROUNDED IN</span>
                  <span className="meta-val">Connectomes Lab &amp; Chimera</span>
                </div>
              </div>

              <div className="mission-card">
                <div className="mission-card-icon">
                  <Infinity size={22} className="text-emerald" />
                </div>
                <h3 className="mission-card-title">Pillar 03: Longevity &amp; Self-Healing Substrate</h3>
                <p className="mission-card-desc">
                  Content-addressed storage and sandbox-verified repair pipelines designed so archives and scientific analyses survive schema evolution across decades.
                </p>
                <div className="mission-card-meta">
                  <span className="meta-tag">GROUNDED IN</span>
                  <span className="meta-val">Project Phoenix Prototype</span>
                </div>
              </div>
            </div>

            <div className="mission-quote-box">
              <p className="mission-quote-text">
                &ldquo;Memory preservation is an engineering discipline: building ethical, verifiable digital archives so lived wisdom endures beyond biological fragility - while remaining honest about the philosophical boundary between identity, memory, and consciousness.&rdquo;
              </p>
              <div className="mission-lineage-tags">
                <span className="lineage-label">INTELLECTUAL LINEAGE:</span>
                <span>Martine Rothblatt (Terasem)</span>
                <span>•</span>
                <span>Gordon Bell (MyLifeBits)</span>
                <span>•</span>
                <span>Dorkenwald / FlyWire</span>
                <span>•</span>
                <span>Shapson-Coe / H01</span>
              </div>
            </div>
          </Reveal>
        </section>

        <FeaturedSystemsStack />

        <section className="edition-tools-section" id="tools">
          <Reveal>
            <div className="section-overline">CURATED PROJECTS // THREE-TIER ARCHITECTURE</div>
            <h2 className="section-heading">
              Flagship case studies &amp;
              <br />
              production engineering.
            </h2>
            <p className="section-sub">
              Prioritized into Flagship Case Studies (deep architecture &amp; trade-offs), a filterable
              Engineering Gallery, and an indexed Archive of prototypes.
            </p>

            <ProjectDirectory compact />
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

        <section className="edition-journal-section" id="journal">
          <Reveal>
            <div className="tier-header-row">
              <div>
                <div className="section-overline">RESEARCH JOURNAL &amp; ENGINEERING NOTES</div>
                <h2 className="section-heading">
                  Writing on systems, failures &amp;
                  <br />
                  computational connectomics.
                </h2>
              </div>
              <Link
                href="/journal/"
                className="tier-view-all-link"
                onClick={() => sound.click()}
              >
                <BookOpen size={14} /> Open Full Journal <ArrowUpRight size={14} />
              </Link>
            </div>

            <ResearchJournalList compact limit={3} />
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
                    href="https://www.youtube.com/@sbmtech2389"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                    onClick={() => sound.click()}
                    onMouseEnter={() => sound.hover()}
                  >
                    <Youtube size={15} /> YouTube
                  </a>
                </div>
              </div>

              <div className="contact-right-col">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </section>

        <section className="edition-faq-section" id="faq" aria-labelledby="faq-heading">
          <div className="section-overline">ENTITY OVERVIEW &amp; FAQ</div>
          <h2 id="faq-heading" className="section-heading">
            About Rafi S.B.M. &amp; Core Focus
          </h2>

          <div className="faq-grid faq-grid-two">
            <article className="faq-card">
              <h3>Who is Shaik Balaji Mahammad Rafi (Rafi S.B.M.)?</h3>
              <p>
                <strong>Shaik Balaji Mahammad Rafi</strong> (also known as{' '}
                <strong>Rafi S.B.M.</strong>, <strong>Rafi SBM</strong>, or{' '}
                <strong>S.B.M. Rafi</strong>) is a Founding AI Engineer at{' '}
                <strong>Jaithraya</strong> and a 2026 B.Tech CSE graduate from Vasireddy Venkatadri
                International Technological University (VVIT, 8.97/10 CGPA). He previously worked as
                an Agentic AI Intern at Kerala Ayurveda Ltd., Summer Intern at IIT Ropar - VLED Labs,
                and was selected by Prof. Avishek Parui for the 2026 IIT Madras NPTEL Pre-Doc
                research project on Memory, Media, and Affect in AI.
              </p>
            </article>

            <article className="faq-card">
              <h3>What does Rafi S.B.M. build at Jaithraya and in his research?</h3>
              <p>
                At <strong>Jaithraya</strong>, he architects distributed PostgreSQL, Redis, and BullMQ
                pipelines spanning 12 ATS platforms alongside concurrent LLM candidate matching and
                resume generation systems (reducing processing time by 80%). In independent research,
                he investigates{' '}
                <em>Self-Healing, Reproducible Circuit Analysis for Versioned Connectomes</em> and
                local-first personal memory preservation toward ethical digital continuity.
              </p>
            </article>

            <article className="faq-card">
              <h3>What are Rafi S.B.M.&apos;s notable projects and achievements?</h3>
              <p>
                Notable systems include <strong>PraKul</strong> (built end-to-end),{' '}
                <strong>Project Chimera</strong> (NASA Space Apps LangGraph &amp; GraphRAG engine),{' '}
                <strong>Know Your Parents</strong> (zero-cloud local-first family memory archive),{' '}
                <strong>Yuki</strong> (LiveKit WebRTC &amp; Kokoro-82M voice AI),{' '}
                <strong>Live Poll Automation Platform</strong> (IIT Ropar),{' '}
                <strong>Project Phoenix</strong>, and <strong>Vaidyam</strong>. Honors include Google
                Cloud Agentic AI Day 2025 Grand Finalist (57,000+ developers) and NPTEL Discipline Star.
              </p>
            </article>

            <article className="faq-card">
              <h3>How can I contact or verify Rafi S.B.M.&apos;s profiles?</h3>
              <p>
                Email{' '}
                <a href="mailto:s.b.m.rafi01@gmail.com" className="inline-cyan-link">
                  s.b.m.rafi01@gmail.com
                </a>
                , inspect official profiles on{' '}
                <a
                  href="https://www.linkedin.com/in/rafi-s-b-m/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-cyan-link"
                >
                  LinkedIn
                </a>
                ,{' '}
                <a
                  href="https://github.com/Rafi-SBM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-cyan-link"
                >
                  GitHub
                </a>
                , and{' '}
                <a
                  href="https://www.youtube.com/@sbmtech2389"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-cyan-link"
                >
                  YouTube (@sbmtech2389)
                </a>
                , or send an inquiry via{' '}
                <a href="#contact" className="inline-cyan-link">
                  #contact
                </a>
                .
              </p>
            </article>
          </div>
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

      <SiteFooter />
    </MotionConfig>
  );
}
