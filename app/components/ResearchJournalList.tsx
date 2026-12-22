'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Calendar, ChevronDown, Clock, Search, Tag } from 'lucide-react';
import HolographicCard from './HolographicCard';
import { sound } from './AudioEngine';
import {
  journalEntries,
  JOURNAL_CATEGORIES,
  type JournalCategory
} from '../content/research';
import { getProjectBySlug } from '../content/projects';

interface ResearchJournalListProps {
  compact?: boolean;
  limit?: number;
}

export default function ResearchJournalList({
  compact = false,
  limit
}: ResearchJournalListProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | JournalCategory>('All');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [showAllTags, setShowAllTags] = useState(false);
  const [query, setQuery] = useState('');

  const allTags = useMemo(() => {
    const freq = new Map<string, number>();
    journalEntries.forEach((e) =>
      e.tags.forEach((t) => freq.set(t, (freq.get(t) ?? 0) + 1))
    );
    return Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag]) => tag);
  }, []);

  const primaryTags = useMemo(() => {
    const base = allTags.slice(0, 6);
    if (selectedTag !== 'All' && !base.includes(selectedTag)) {
      return ['All', selectedTag, ...base];
    }
    return ['All', ...base];
  }, [allTags, selectedTag]);

  const visibleTags = showAllTags ? ['All', ...allTags] : primaryTags;
  const hiddenTagCount = Math.max(0, allTags.length - (primaryTags.length - 1));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = journalEntries.filter((entry) => {
      const catOk = selectedCategory === 'All' || entry.category === selectedCategory;
      const tagOk = selectedTag === 'All' || entry.tags.includes(selectedTag);
      const qOk =
        !q ||
        entry.title.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && tagOk && qOk;
    });
    return typeof limit === 'number' ? list.slice(0, limit) : list;
  }, [selectedCategory, selectedTag, query, limit]);

  return (
    <div className="journal-list-wrapper">
      {!compact && (
        <div className="journal-filter-toolbar">
          <div className="journal-toolbar-top">
            <div className="engineering-filter-chips" role="group" aria-label="Journal categories">
              {JOURNAL_CATEGORIES.map((cat) => (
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

            <label className="directory-search-box">
              <Search size={14} className="text-muted" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notes, topics, tags..."
                aria-label="Search journal articles"
              />
            </label>
          </div>

          <div className="journal-tag-row" role="group" aria-label="Topic tags">
            <span className="tag-row-label">
              <Tag size={12} /> Topics:
            </span>
            <div className={`journal-tag-strip ${showAllTags ? 'expanded' : ''}`}>
              {visibleTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`journal-tag-pill ${selectedTag === tag ? 'active' : ''}`}
                  aria-pressed={selectedTag === tag}
                  onClick={() => {
                    sound.click();
                    setSelectedTag(tag);
                  }}
                >
                  {tag}
                </button>
              ))}
              {hiddenTagCount > 0 && (
                <button
                  type="button"
                  className="journal-tag-more-btn"
                  aria-expanded={showAllTags}
                  onClick={() => {
                    sound.click();
                    setShowAllTags((prev) => !prev);
                  }}
                >
                  <span>{showAllTags ? 'Fewer topics' : `+${hiddenTagCount} topics`}</span>
                  <ChevronDown
                    size={13}
                    style={{
                      transform: showAllTags ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s ease'
                    }}
                  />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="directory-empty-note">No journal notes match the active filters.</p>
      ) : (
        <div className="journal-cards-grid">
          {filtered.map((entry) => (
            <HolographicCard key={entry.slug} className="tool-card journal-entry-card">
              <article className="tool-card-inner">
                <div className="tool-top-row">
                  <span className="tool-highlight-badge">{entry.category}</span>
                  <span className="journal-meta-date">
                    <Calendar size={12} /> {entry.publishedAt}
                  </span>
                </div>

                <h3 className="tool-name">{entry.title}</h3>
                <p className="tool-tagline">{entry.summary}</p>

                <div className="tool-tech-list">
                  {entry.tags.map((t) => (
                    <span key={t}>#{t}</span>
                  ))}
                </div>

                {entry.relatedProjectSlugs.length > 0 && (
                  <div className="journal-crosslinks">
                    <span className="crosslink-label">Linked systems:</span>
                    {entry.relatedProjectSlugs.map((slug) => {
                      const proj = getProjectBySlug(slug);
                      if (!proj) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/projects/${slug}/`}
                          className="journal-project-pill"
                          onClick={() => sound.click()}
                        >
                          {proj.shortTitle}
                        </Link>
                      );
                    })}
                  </div>
                )}

                <div className="flagship-card-actions">
                  <Link
                    href={`/journal/${entry.slug}/`}
                    className="case-study-cta-link"
                    onClick={() => sound.click()}
                  >
                    <BookOpen size={13} /> Read Note <ArrowUpRight size={13} />
                  </Link>
                  <span className="journal-read-time">
                    <Clock size={12} /> {entry.readingTime}
                  </span>
                </div>
              </article>
            </HolographicCard>
          ))}
        </div>
      )}
    </div>
  );
}
