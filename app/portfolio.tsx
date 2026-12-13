'use client';

import { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  Download,
  Github,
  Linkedin,
  Mail,
  Trophy,
} from 'lucide-react';
import SiteHeader from './components/SiteHeader';
import CaseStudiesSection from './components/CaseStudiesSection';
import ExperienceSection from './components/ExperienceSection';
import ResearchSection from './components/ResearchSection';
import MissionSection from './components/MissionSection';
import HackathonGallery from './components/HackathonGallery';
import ContactForm from './components/ContactForm';
import {
  CertificationDomain,
  EMAIL_ADDRESS,
  GITHUB_URL,
  LINKEDIN_URL,
  PROFILE_PATH,
  RESUME_PATH,
  ResearchPrototype,
  capabilityGroups,
  certifications,
  hackathons,
} from './data';

const CERT_FILTERS: { id: CertificationDomain; label: string }[] = [
  { id: 'all', label: 'All Credentials' },
  { id: 'ai-cloud', label: 'AI & Cloud' },
  { id: 'cs-data', label: 'CS & Data' },
  { id: 'japanese-ux', label: 'Japanese & UX' },
];

export default function Portfolio() {
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<string | null>(null);
  const [activeResearchId, setActiveResearchId] = useState<ResearchPrototype['id']>('chimera');
  const [certFilter, setCertFilter] = useState<CertificationDomain>('all');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredCerts =
    certFilter === 'all'
      ? certifications
      : certifications.filter((c) => c.domain === certFilter);

  const openKalCaseStudies = () => {
    setActiveCaseStudyId('ayurveda-rag');
  };

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to main content
      </a>

      <SiteHeader
        onSelectCaseStudy={(id) => setActiveCaseStudyId(id)}
        onSelectResearchPrototype={(id) => setActiveResearchId(id)}
      />

      <main id="content" tabIndex={-1}>
        <section className="hero-section" id="top">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">
                <span>Shaik Balaji Mahammad Rafi</span>
                <span className="meta-dot" aria-hidden="true">·</span>
                <span>Founding AI Engineer at Jaithraya</span>
              </p>

              <h1 className="hero-title">
                Engineering systems that hold.
                <br />
                Researching memory that lasts.
              </h1>

              <p className="hero-lead">
                I design and ship production AI workflows, distributed backend queues, and
                full-stack web products. Long-term, I aim to research{' '}
                <strong>digital immortality</strong> — how personal archives and knowledge graphs
                can faithfully preserve human memory and identity.
              </p>

              <div className="hero-actions">
                <a href="#work" className="btn btn-primary">
                  <span>Explore Case Studies</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a href={RESUME_PATH} download className="btn btn-secondary">
                  <Download size={15} aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
                <a href="#contact" className="btn btn-ghost">
                  <span>Contact</span>
                </a>
              </div>
              <p className="resume-note">
                PDF edition dated April 2026 (pre-Jaithraya); this site reflects experience through
                December 2026.
              </p>
            </div>

            <aside className="hero-dossier" aria-label="Profile overview and section index">
              <div className="dossier-card-head">
                <span className="dossier-card-kicker">Profile Summary</span>
                <span className="status-tag">B.Tech CSE ’26</span>
              </div>

              <dl className="dossier-facts">
                <div className="dossier-fact-row">
                  <dt>Current Role</dt>
                  <dd>Founding AI Engineer, Jaithraya</dd>
                </div>
                <div className="dossier-fact-row">
                  <dt>Education</dt>
                  <dd>VVIT · 8.97 / 10 CGPA</dd>
                </div>
                <div className="dossier-fact-row">
                  <dt>Recognition</dt>
                  <dd>Google Agentic AI Grand Finalist</dd>
                </div>
                <div className="dossier-fact-row">
                  <dt>Discipline</dt>
                  <dd>Business Japanese Top 5 · Kaizen</dd>
                </div>
                <div className="dossier-fact-row">
                  <dt>Research Focus</dt>
                  <dd>Digital Memory &amp; GraphRAG</dd>
                </div>
              </dl>

              <nav className="hero-index" aria-label="Page sections">
                <a href="#about">
                  <span className="mono-num">01</span> About &amp; Story
                </a>
                <a href="#work">
                  <span className="mono-num">02</span> Featured Case Studies
                </a>
                <a href="#experience">
                  <span className="mono-num">03</span> Experience Track
                </a>
                <a href="#research">
                  <span className="mono-num">04</span> Research &amp; Open Source
                </a>
                <a href="#mission">
                  <span className="mono-num">05</span> Digital Immortality
                </a>
                <a href="#credentials">
                  <span className="mono-num">06</span> Honors &amp; Credentials
                </a>
              </nav>
            </aside>
          </div>
        </section>

        <section className="section section-alt" id="about">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">01 / About &amp; Engineering Philosophy</p>
                <h2 className="section-title">Grounded in craft, curious about permanence.</h2>
              </div>
            </div>

            <div className="about-layout">
              <figure className="portrait-card">
                <div className="portrait-frame">
                  <img
                    src={PROFILE_PATH}
                    srcSet={`${PROFILE_PATH.replace('profile-rafi.webp', 'profile-rafi-sm.webp')} 450w, ${PROFILE_PATH} 675w`}
                    sizes="(max-width: 819px) 90vw, 300px"
                    alt="Portrait of Shaik Balaji Mahammad Rafi"
                    width={675}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    className="portrait-img"
                  />
                </div>
                <figcaption className="portrait-caption">
                  <strong>Shaik Balaji Mahammad Rafi</strong>
                  <span>Founding AI Engineer · Guntur &amp; Bengaluru, India</span>
                </figcaption>
              </figure>

              <div className="about-body">
                <div className="about-prose">
                  <p>
                    I graduated in Computer Science and Engineering from VVIT in 2026 with an
                    8.97 CGPA and now serve as Founding AI Engineer at{' '}
                    <a
                      href="https://www.jaithraya.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      Jaithraya
                    </a>
                    . What I enjoy most in engineering is taking an ambiguous, real-world problem
                    all the way from first whiteboard sketch to a system that stays dependable
                    under real users.
                  </p>
                  <p>
                    My path was shaped by building across very different constraints: real-time
                    speech-to-poll research at <strong>IIT Ropar</strong>, clinical RAG, Shopify
                    storefronts, and zero-cost edge audio systems at{' '}
                    <strong>Kerala Ayurveda Ltd.</strong>, and now distributed worker queues,
                    PostgreSQL operations, and LLM cost engineering at Jaithraya.
                  </p>
                  <p>
                    Outside software, I study Japanese language and practice{' '}
                    <em>Kaizen</em> — steady, measurable improvement over flashy rewrites. That
                    mindset also drives my long-term ambition: becoming a researcher working on{' '}
                    <strong>digital immortality</strong>, exploring how multimodal archives and
                    personal knowledge graphs can preserve human stories honestly for the people
                    who come after us.
                  </p>
                </div>

                <div className="metrics-strip">
                  <div className="metric-box">
                    <strong className="metric-num">8.97 / 10</strong>
                    <span className="metric-label">B.Tech CSE · VVIT 2026</span>
                  </div>
                  <div className="metric-box">
                    <strong className="metric-num">57,000+</strong>
                    <span className="metric-label">Google Agentic AI Cohort · Finalist</span>
                  </div>
                  <div className="metric-box">
                    <strong className="metric-num">135+ hrs</strong>
                    <span className="metric-label">DSA Mentorship · IIT Madras</span>
                  </div>
                  <div className="metric-box">
                    <strong className="metric-num">Top 5</strong>
                    <span className="metric-label">in India · NPTEL Business Japanese</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CaseStudiesSection
          activeCaseStudyId={activeCaseStudyId}
          onSelectCaseStudy={setActiveCaseStudyId}
        />

        <ExperienceSection onOpenKalDossier={openKalCaseStudies} />

        <ResearchSection
          activeId={activeResearchId}
          onSelectPrototype={setActiveResearchId}
        />

        <MissionSection />

        <section className="section" id="credentials">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">06 / Hackathons, Expertise &amp; Credentials</p>
                <h2 className="section-title">Tested under pressure, backed by fundamentals.</h2>
              </div>
              <p className="section-lead">
                Global and national hackathons, core technical capabilities, academic honors
                (including NPTEL Discipline Star at IIT Madras), and verified certifications.
              </p>
            </div>

            <div className="hackathons-stack">
              {hackathons.map((h, idx) => (
                <article key={h.id} className="hackathon-card">
                  <div className={`hackathon-grid ${idx % 2 === 1 ? 'is-reversed' : ''}`}>
                    <div className="hackathon-info">
                      <div className="hackathon-top">
                        <span className="status-tag">
                          <Trophy size={13} aria-hidden="true" />
                          <span>{h.badge}</span>
                        </span>
                        <span className="hackathon-period">
                          {h.period} · {h.location}
                        </span>
                      </div>

                      <h3 className="hackathon-title">{h.title}</h3>
                      <p className="hackathon-role">
                        <strong>{h.role}</strong> · {h.highlight}
                      </p>
                      <p className="hackathon-desc">{h.description}</p>

                      <dl className="hackathon-stats">
                        {h.stats.map((st) => (
                          <div key={st.label} className="hackathon-stat">
                            <dt>{st.label}</dt>
                            <dd>{st.val}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div className="hackathon-media">
                      <HackathonGallery images={h.images} title={h.title} />
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="capabilities-block" id="expertise">
              <div className="subsection-head">
                <h3 className="subsection-title">Technical Expertise</h3>
                <p className="subsection-sub">
                  Languages, distributed infrastructure, AI pipelines, and frontend craft used in
                  production.
                </p>
              </div>

              <div className="capabilities-grid">
                {capabilityGroups.map((group) => (
                  <div key={group.title} className="capability-card">
                    <h4 className="capability-title">{group.title}</h4>
                    <ul className="capability-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="certs-block" id="certifications">
              <div className="subsection-head">
                <div>
                  <h3 className="subsection-title">Academic Honors &amp; Certifications</h3>
                  <p className="subsection-sub">
                    Recognized as an <strong>NPTEL Discipline Star</strong> (invited to IIT Madras),
                    alongside 16 credentials across AI, cloud, data, and Japanese language.
                  </p>
                </div>
              </div>

              <div className="filter-bar" role="group" aria-label="Filter certifications by area">
                {CERT_FILTERS.map((f) => {
                  const count =
                    f.id === 'all'
                      ? certifications.length
                      : certifications.filter((c) => c.domain === f.id).length;
                  const active = certFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      className={`filter-btn ${active ? 'is-active' : ''}`}
                      aria-pressed={active}
                      onClick={() => setCertFilter(f.id)}
                    >
                      <span>{f.label}</span>
                      <span className="filter-count">{count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="certs-grid">
                {filteredCerts.map((cert) => {
                  const inner = (
                    <>
                      <div className="cert-top">
                        <span className="cert-issuer">{cert.issuer}</span>
                        <span className="mono-num">{cert.year}</span>
                      </div>
                      <h4 className="cert-title">{cert.name}</h4>
                      <div className="cert-foot">
                        <span className="status-tag">
                          <Award size={12} aria-hidden="true" />
                          <span>{cert.level}</span>
                        </span>
                        {cert.link && (
                          <span className="cert-verify">
                            Verify <ArrowUpRight size={13} aria-hidden="true" />
                          </span>
                        )}
                      </div>
                    </>
                  );

                  return cert.link ? (
                    <a
                      key={cert.name}
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-card is-linked"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={cert.name} className="cert-card">
                      {inner}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="contact">
          <div className="container contact-grid">
            <div className="contact-info">
              <p className="eyebrow">07 / Contact</p>
              <h2 className="section-title">Let’s talk engineering or research.</h2>
              <p className="contact-copy">
                Open to thoughtful conversations on applied AI systems, founding-stage product
                engineering, distributed architecture, and long-term research in digital memory.
              </p>

              <a href={`mailto:${EMAIL_ADDRESS}`} className="contact-email">
                <Mail size={18} aria-hidden="true" />
                <span>{EMAIL_ADDRESS}</span>
              </a>

              <div className="contact-socials">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <Linkedin size={15} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a href={RESUME_PATH} download className="btn btn-primary">
                  <Download size={15} aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              </div>
              <p className="resume-note">
                Note: downloadable PDF is the April 2026 edition; current roles (including
                Jaithraya) are documented above.
              </p>
            </div>

            <div className="contact-form-panel">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-copy">
            © 2026 Shaik Balaji Mahammad Rafi · Built with Next.js &amp; Kaizen discipline.
          </p>
          <a href="#top" className="footer-top-link">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>

      {showBackToTop && (
        <button
          type="button"
          className="back-to-top-btn"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0 })}
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
