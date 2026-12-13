'use client';

import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Globe,
  GraduationCap,
  Users,
} from 'lucide-react';
import {
  ExperienceTrackId,
  experienceTracks,
  freelanceExperiences,
  leadershipExperiences,
  mentorExperiences,
  workExperiences,
} from '../data';

export default function ExperienceSection({
  onOpenKalDossier,
}: {
  onOpenKalDossier: () => void;
}) {
  const [activeTrack, setActiveTrack] = useState<ExperienceTrackId>('work');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const currentMeta = experienceTracks.find((t) => t.id === activeTrack)!;

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = experienceTracks.length;
    let nextIndex: number | null = null;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (index + 1) % count;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex = (index - 1 + count) % count;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveTrack(experienceTracks[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const renderTrackIcon = (id: ExperienceTrackId) => {
    switch (id) {
      case 'work':
        return <Briefcase size={15} strokeWidth={1.6} aria-hidden="true" />;
      case 'freelance':
        return <Globe size={15} strokeWidth={1.6} aria-hidden="true" />;
      case 'leadership':
        return <Users size={15} strokeWidth={1.6} aria-hidden="true" />;
      case 'mentors':
        return <GraduationCap size={15} strokeWidth={1.6} aria-hidden="true" />;
    }
  };

  return (
    <section className="section section-alt" id="experience">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">03 / Professional Experience &amp; Track Record</p>
            <h2 className="section-title">From student researcher to founding engineer.</h2>
          </div>
          <p className="section-lead">
            Chronological industry roles alongside freelance architecture, student leadership, and
            first-principles algorithmic mentorship.
          </p>
        </div>

        <div className="track-tabs" role="tablist" aria-label="Experience tracks">
          {experienceTracks.map((track, idx) => {
            const selected = activeTrack === track.id;
            return (
              <button
                key={track.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`exp-tab-${track.id}`}
                tabIndex={selected ? 0 : -1}
                aria-selected={selected}
                aria-controls={`exp-panel-${track.id}`}
                className={`track-tab ${selected ? 'is-active' : ''}`}
                onClick={() => setActiveTrack(track.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                {renderTrackIcon(track.id)}
                <span>{track.label}</span>
                <span className="filter-count">{track.count}</span>
              </button>
            );
          })}
        </div>

        <div className="track-focus-bar">
          <span>{currentMeta.focus}</span>
          <span className="mono-num">
            {currentMeta.count} {currentMeta.count === 1 ? 'Entry' : 'Entries'}
          </span>
        </div>

        <div
          id="exp-panel-work"
          role="tabpanel"
          aria-labelledby="exp-tab-work"
          tabIndex={activeTrack === 'work' ? 0 : undefined}
          hidden={activeTrack !== 'work'}
          className="experience-list"
        >
          {workExperiences.map((exp, idx) => (
              <article key={`${exp.organization}-${exp.title}`} className="exp-row">
                <div className="exp-meta">
                  <div className="exp-num-row">
                    <span className="mono-num">0{idx + 1}</span>
                    <span className="status-tag">{exp.badge}</span>
                  </div>
                  <h3 className="exp-role">{exp.title}</h3>
                  <p className="exp-org">
                    {exp.organization} · <span>{exp.location}</span>
                  </p>
                  <p className="exp-period">{exp.period}</p>

                  <div className="exp-actions">
                    {exp.link && (
                      <a
                        href={exp.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <span>{exp.link.label}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                    {exp.hasDossierButton && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={onOpenKalDossier}
                      >
                        <BookOpen size={14} aria-hidden="true" />
                        <span>Inspect Kerala Ayurveda Case Studies</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="exp-body">
                  <p className="exp-summary">{exp.summary}</p>
                  <ul className="dossier-list">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <ul className="tag-list">
                    {exp.skills.map((s) => (
                      <li key={s} className="tag-item">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
        </div>

        <div
          id="exp-panel-freelance"
          role="tabpanel"
          aria-labelledby="exp-tab-freelance"
          tabIndex={activeTrack === 'freelance' ? 0 : undefined}
          hidden={activeTrack !== 'freelance'}
          className="experience-list"
        >
          {freelanceExperiences.map((client, idx) => (
              <article key={client.clientName} className="exp-row">
                <div className="exp-meta">
                  <div className="exp-num-row">
                    <span className="mono-num">0{idx + 1}</span>
                    <span className="status-tag">{client.badge}</span>
                  </div>
                  <h3 className="exp-role">{client.clientName}</h3>
                  <p className="exp-org">{client.role}</p>
                  <p className="exp-period">{client.period}</p>
                  <ul className="tag-list">
                    {client.skills.map((s) => (
                      <li key={s} className="tag-item">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="exp-body">
                  <p className="exp-summary">{client.summary}</p>
                  <div className="workstream-stack">
                    {client.workStreams.map((ws) => (
                      <div key={ws.title} className="workstream-card">
                        <div className="workstream-head">
                          <h4 className="workstream-title">{ws.title}</h4>
                          {ws.metric && <span className="status-tag">{ws.metric}</span>}
                        </div>
                        <p className="workstream-desc">{ws.description}</p>
                        <div className="workstream-foot">
                          <ul className="tag-list">
                            {ws.skills.map((sk) => (
                              <li key={sk} className="tag-item">
                                {sk}
                              </li>
                            ))}
                          </ul>
                          {ws.link && (
                            <a
                              href={ws.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-secondary btn-sm"
                            >
                              <span>{ws.linkLabel || 'Visit'}</span>
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
        </div>

        <div
          id="exp-panel-leadership"
          role="tabpanel"
          aria-labelledby="exp-tab-leadership"
          tabIndex={activeTrack === 'leadership' ? 0 : undefined}
          hidden={activeTrack !== 'leadership'}
          className="experience-list"
        >
          {leadershipExperiences.map((item, idx) => (
              <article key={item.title} className="exp-row">
                <div className="exp-meta">
                  <div className="exp-num-row">
                    <span className="mono-num">0{idx + 1}</span>
                    <span className="status-tag">{item.badge}</span>
                  </div>
                  <h3 className="exp-role">{item.title}</h3>
                  <p className="exp-org">
                    {item.organization} · <span>{item.location}</span>
                  </p>
                  <p className="exp-period">{item.period}</p>
                </div>

                <div className="exp-body">
                  <p className="exp-summary">{item.summary}</p>
                  <ul className="dossier-list">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <ul className="tag-list">
                    {item.skills.map((s) => (
                      <li key={s} className="tag-item">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
        </div>

        <div
          id="exp-panel-mentors"
          role="tabpanel"
          aria-labelledby="exp-tab-mentors"
          tabIndex={activeTrack === 'mentors' ? 0 : undefined}
          hidden={activeTrack !== 'mentors'}
          className="experience-list"
        >
          {mentorExperiences.map((m, idx) => (
              <article key={m.mentorName} className="exp-row">
                <div className="exp-meta">
                  <div className="exp-num-row">
                    <span className="mono-num">0{idx + 1}</span>
                    <span className="status-tag">{m.badge}</span>
                  </div>
                  <h3 className="exp-role">{m.mentorName}</h3>
                  <p className="exp-org">{m.mentorRole}</p>
                  <p className="exp-period">{m.period}</p>
                </div>

                <div className="exp-body">
                  <p className="exp-summary">{m.summary}</p>
                  <ul className="dossier-list">
                    {m.learnings.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <blockquote className="mentor-quote">{m.philosophy}</blockquote>
                  <ul className="tag-list">
                    {m.tags.map((t) => (
                      <li key={t} className="tag-item">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}
