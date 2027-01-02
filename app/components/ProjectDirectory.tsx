'use client';

import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Search,
  ChevronLeft,
  ChevronRight,
  Layers,
  Archive,
  Sparkles
} from 'lucide-react';
import HolographicCard from './HolographicCard';
import { sound } from './AudioEngine';
import {
  curatedProjects,
  flagshipProjects,
  engineeringProjects,
  archiveProjects,
  type CuratedProject,
  type ProjectCategory,
  type ProjectTier
} from '../content/projects';

interface ProjectDirectoryProps {
  compact?: boolean;
}

// Projects already showcased in the FeaturedSystemsStack above the directory on
// the homepage. Hidden from the compact (homepage) tiers to avoid duplication;
// the full /projects/ directory still lists them.
const FEATURED_ABOVE_SLUGS = new Set([
  'project-chimera',
  'know-your-parents',
  'live-poll-automation',
  'project-phoenix'
]);

const ENGINEERING_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'E-Commerce & Web Systems',
  'Clinical & Health AI',
  'Developer Tools',
  'Distributed AI & Production',
  'Applied AI & Education'
];

function getLinkBadge(p: CuratedProject) {
  return p.links.find((l) => l.kind === 'live') ?? p.links[0] ?? null;
}

export default function ProjectDirectory({ compact = false }: ProjectDirectoryProps) {
  const [activeTier, setActiveTier] = useState<'all' | ProjectTier>(compact ? 'engineering' : 'all');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const [showArchiveInCompact, setShowArchiveInCompact] = useState(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const toolsGridRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [canScrollToolsPrev, setCanScrollToolsPrev] = useState(false);
  const [canScrollToolsNext, setCanScrollToolsNext] = useState(true);

  const syncCarouselButtons = useCallback(() => {
    const track = carouselRef.current;
    if (track) {
      setCanScrollPrev(track.scrollLeft > 12);
      setCanScrollNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 12);
    }
    const toolsTrack = toolsGridRef.current;
    if (toolsTrack) {
      setCanScrollToolsPrev(toolsTrack.scrollLeft > 12);
      setCanScrollToolsNext(toolsTrack.scrollLeft + toolsTrack.clientWidth < toolsTrack.scrollWidth - 12);
    }
  }, []);

  useEffect(() => {
    syncCarouselButtons();
    window.addEventListener('resize', syncCarouselButtons);
    return () => window.removeEventListener('resize', syncCarouselButtons);
  }, [syncCarouselButtons, activeTier, selectedCategory, query]);

  const scrollCarousel = (dir: -1 | 1) => {
    const track = carouselRef.current;
    if (!track) return;
    sound.click();
    const step = Math.max(280, Math.round(track.clientWidth * 0.85));
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const scrollToolsCarousel = (dir: -1 | 1) => {
    const track = toolsGridRef.current;
    if (!track) return;
    sound.click();
    const step = Math.max(280, Math.round(track.clientWidth * 0.85));
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const normalizedQuery = query.trim().toLowerCase();

  const matchesSearch = useCallback(
    (p: CuratedProject) => {
      if (!normalizedQuery) return true;
      const haystack = [
        p.title,
        p.shortTitle,
        p.tagline,
        p.classification,
        p.category,
        p.role,
        ...p.tech,
        ...p.keywords
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    },
    [normalizedQuery]
  );

  const filteredFlagships = useMemo(
    () =>
      flagshipProjects
        .filter((p) => !compact || !FEATURED_ABOVE_SLUGS.has(p.slug))
        .filter(matchesSearch),
    [matchesSearch, compact]
  );

  const filteredEngineering = useMemo(
    () =>
      engineeringProjects.filter((p) => {
        if (compact && FEATURED_ABOVE_SLUGS.has(p.slug)) return false;
        const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
        return catMatch && matchesSearch(p);
      }),
    [selectedCategory, matchesSearch, compact]
  );

  const filteredArchive = useMemo(
    () => archiveProjects.filter(matchesSearch),
    [matchesSearch]
  );

  return (
    <div className="project-tiers-wrapper">
      {!compact && (
        <div className="directory-controls-bar">
          <div className="directory-tier-tabs" role="tablist" aria-label="Project tier filters">
            {(
              [
                { id: 'all', label: `All (${curatedProjects.length})` },
                { id: 'flagship', label: `Flagship Case Studies (${flagshipProjects.length})` },
                { id: 'engineering', label: `Engineering Gallery (${engineeringProjects.length})` },
                { id: 'archive', label: `Archive (${archiveProjects.length})` }
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTier === tab.id}
                className={`directory-filter-btn ${activeTier === tab.id ? 'active' : ''}`}
                onClick={() => {
                  sound.click();
                  setActiveTier(tab.id);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <label className="directory-search-box">
            <Search size={15} className="text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stack, domain, project..."
              aria-label="Search curated projects"
            />
          </label>
        </div>
      )}

      {/* TIER 1: FLAGSHIP CASE STUDIES */}
      {(!compact && (activeTier === 'all' || activeTier === 'flagship')) || compact ? (
        <div className="tier-block">
          <div className="tier-header-row">
            <div>
              <span className="tier-overline">TIER 01 // FLAGSHIP CASE STUDIES</span>
              <h3 className="tier-heading">Deep Technical Systems &amp; Production Ownership</h3>
            </div>
            <div className="tier-header-actions">
              <div className="flagship-carousel-nav" role="group" aria-label="Flagship carousel controls">
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  aria-label="Scroll flagship case studies left"
                  disabled={!canScrollPrev}
                  onClick={() => scrollCarousel(-1)}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  aria-label="Scroll flagship case studies right"
                  disabled={!canScrollNext}
                  onClick={() => scrollCarousel(1)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
              {compact && (
                <Link
                  href="/projects/"
                  className="tier-view-all-link"
                  onClick={() => sound.click()}
                >
                  Open Full Directory <ArrowUpRight size={14} />
                </Link>
              )}
            </div>
          </div>

          {filteredFlagships.length === 0 ? (
            <p className="directory-empty-note">No flagship projects match &ldquo;{query}&rdquo;.</p>
          ) : (
            <div
              ref={carouselRef}
              className="flagship-carousel-track"
              onScroll={syncCarouselButtons}
              aria-label="Flagship case studies carousel"
            >
              {filteredFlagships.map((p) => {
                const liveLink = p.links.find((l) => l.kind === 'live');
                const ghLink = p.links.find((l) => l.kind === 'github');
                return (
                  <HolographicCard key={p.slug} className="tool-card flagship-card-accent flagship-carousel-item">
                    <article className="tool-card-inner">
                      <div className="tool-top-row">
                        <span className="tool-highlight-badge">
                          {p.number} · {p.status}
                        </span>
                        <span className="flagship-timeframe">{p.timeframe}</span>
                      </div>

                      <h4 className="tool-name">{p.shortTitle}</h4>
                      <p className="tool-tagline">{p.tagline}</p>

                      <div className="flagship-mini-stats">
                        {p.highlights.slice(0, 3).map((hl) => (
                          <div key={hl.label} className="flagship-mini-stat">
                            <span>{hl.label}</span>
                            <b>{hl.value}</b>
                          </div>
                        ))}
                      </div>

                      <div className="tool-tech-list">
                        {p.tech.slice(0, 5).map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>

                      <div className="flagship-card-actions">
                        <Link
                          href={`/projects/${p.slug}/`}
                          className="case-study-cta-link"
                          onClick={() => sound.click()}
                          onMouseEnter={() => sound.hover()}
                        >
                          Read Case Study <ChevronRight size={14} />
                        </Link>
                        {liveLink && (
                          <a
                            href={liveLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tool-github-link"
                            onClick={() => sound.click()}
                          >
                            Live <ExternalLink size={13} />
                          </a>
                        )}
                        {ghLink && (
                          <a
                            href={ghLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tool-github-link"
                            onClick={() => sound.click()}
                          >
                            <Github size={13} /> Code
                          </a>
                        )}
                      </div>
                    </article>
                  </HolographicCard>
                );
              })}
            </div>
          )}
        </div>
      ) : null}

      {/* TIER 2: ENGINEERING PROJECTS GALLERY */}
      {(!compact && (activeTier === 'all' || activeTier === 'engineering')) || compact ? (
        <div className="tier-block">
          <div className="tier-header-row">
            <div>
              <span className="tier-overline">TIER 02 // ENGINEERING GALLERY</span>
              <h3 className="tier-heading">Applied Platforms, Developer Tools &amp; Commerce Builds</h3>
            </div>
            <div className="tier-header-actions">
              <div className="flagship-carousel-nav tools-carousel-nav" role="group" aria-label="Engineering gallery carousel controls">
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  aria-label="Scroll engineering gallery left"
                  disabled={!canScrollToolsPrev}
                  onClick={() => scrollToolsCarousel(-1)}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  aria-label="Scroll engineering gallery right"
                  disabled={!canScrollToolsNext}
                  onClick={() => scrollToolsCarousel(1)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
              {compact && (
                <label className="directory-search-box compact-search">
                  <Search size={14} className="text-muted" aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter tools & stacks..."
                    aria-label="Filter engineering projects"
                  />
                </label>
              )}
            </div>
          </div>

          <div className="engineering-filter-chips" role="group" aria-label="Engineering categories">
            {ENGINEERING_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`category-chip-btn ${selectedCategory === cat ? 'active' : ''}`}
                aria-pressed={selectedCategory === cat}
                onClick={() => {
                  sound.click();
                  setSelectedCategory(cat);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredEngineering.length === 0 ? (
            <p className="directory-empty-note">No engineering projects match this filter.</p>
          ) : (
            <div
              ref={toolsGridRef}
              className="tools-grid"
              onScroll={syncCarouselButtons}
              aria-label="Engineering gallery carousel"
            >
              {filteredEngineering.map((p) => {
                const primaryExt = getLinkBadge(p);
                const ghLink = p.links.find((l) => l.kind === 'github');
                return (
                  <HolographicCard key={p.slug} className="tool-card">
                    <article className="tool-card-inner">
                      <div className="tool-top-row">
                        <span className="tool-highlight-badge">{p.status}</span>
                        {primaryExt && (
                          <a
                            href={primaryExt.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tool-external-link"
                            aria-label={`Open ${p.shortTitle}`}
                            onClick={() => sound.click()}
                            onMouseEnter={() => sound.hover()}
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                      <h4 className="tool-name">{p.shortTitle}</h4>
                      <p className="tool-tagline">{p.tagline}</p>
                      <div className="tool-tech-list">
                        {p.tech.slice(0, 4).map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      <div className="flagship-card-actions">
                        <Link
                          href={`/projects/${p.slug}/`}
                          className="tool-github-link case-link-highlight"
                          onClick={() => sound.click()}
                        >
                          <Layers size={13} /> Engineering Spec <ArrowUpRight size={13} />
                        </Link>
                        {ghLink && (
                          <a
                            href={ghLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tool-github-link"
                            onClick={() => sound.click()}
                          >
                            <Github size={14} /> Code <ArrowUpRight size={13} />
                          </a>
                        )}
                      </div>
                    </article>
                  </HolographicCard>
                );
              })}
            </div>
          )}
        </div>
      ) : null}

      {/* TIER 3: PROJECT ARCHIVE */}
      {(!compact && (activeTier === 'all' || activeTier === 'archive')) || compact ? (
        <div className="tier-block archive-tier-block">
          <div className="tier-header-row">
            <div>
              <span className="tier-overline">TIER 03 // PROJECT ARCHIVE</span>
              <h3 className="tier-heading">Older Prototypes, Hackathon Experiments &amp; Sandboxes</h3>
            </div>
            {compact && (
              <button
                type="button"
                className="archive-toggle-btn"
                aria-expanded={showArchiveInCompact}
                onClick={() => {
                  sound.click();
                  setShowArchiveInCompact((prev) => !prev);
                }}
              >
                <Archive size={14} />
                {showArchiveInCompact
                  ? 'Hide Archive'
                  : `Inspect Archive (${filteredArchive.length})`}
              </button>
            )}
          </div>

          {(!compact || showArchiveInCompact) && (
            <div className="archive-compact-list">
              {filteredArchive.map((item) => (
                <article key={item.slug} className="archive-row-card">
                  <div className="archive-row-main">
                    <div className="archive-row-title-line">
                      <span className="archive-num">{item.number}</span>
                      <h4>{item.shortTitle}</h4>
                      <span className="archive-timeframe">{item.timeframe}</span>
                    </div>
                    <p>{item.tagline}</p>
                  </div>
                  <div className="archive-row-meta">
                    <div className="archive-tech-row">
                      {item.tech.slice(0, 3).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="archive-links-row">
                      {item.architectureModules.length > 0 && (
                        <Link href={`/projects/${item.slug}/`} onClick={() => sound.click()}>
                          Case Study <ArrowUpRight size={12} />
                        </Link>
                      )}
                      {item.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => sound.click()}
                        >
                          {l.label} <ArrowUpRight size={12} />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {compact && !showArchiveInCompact && (
            <p className="archive-note-summary">
              Includes archived hackathon entries (Smart India Hackathon), Sensei web utilities, and early sandboxes.{' '}
              <Link href="/projects/" className="inline-cyan-link">
                Browse complete 3-tier archive <Sparkles size={12} style={{ display: 'inline' }} />
              </Link>
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
