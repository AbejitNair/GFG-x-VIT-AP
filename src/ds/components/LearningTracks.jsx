import React from "react";
import { useMemo, useState } from 'react';
import { LEARNING_TRACKS, POTD_URL } from '../data/learningTracks.js';

const SUGGESTIONS = ['Web Development', 'DSA', 'AI', 'Design', 'Cloud'];

export default function LearningTracks() {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('All');

  const levels = useMemo(() => ['All', ...new Set(LEARNING_TRACKS.map((t) => t.level))], []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEARNING_TRACKS.filter((t) => {
      const matchesQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.skills.some((s) => s.toLowerCase().includes(q));
      const matchesLevel = level === 'All' || t.level === level;
      return matchesQuery && matchesLevel;
    });
  }, [query, level]);

  return (
    <section id="learn" className="section section--alt">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Learning</p>
          <h2 className="section-title">Learn. Build. Grow.</h2>
          <p className="lede">
            Six tracks, each with curated GeeksforGeeks resources. Search or filter to find where to
            start.
          </p>
        </header>

        <div className="potd">
          <div>
            <h3>Problem of the Day</h3>
            <p>
              A new problem every day on GeeksforGeeks. Solve it, keep your streak alive, and bring
              questions back to the community.
            </p>
          </div>
          <a href={POTD_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
            Open Problem of the Day ↗
          </a>
        </div>

        <div className="filters">
          <label className="field field--search">
            <span className="sr-only">Search learning tracks</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tracks, skills, topics…"
            />
          </label>

          <div className="chips" role="group" aria-label="Filter by level">
            {levels.map((l) => (
              <button
                key={l}
                type="button"
                className={`chip ${level === l ? 'is-on' : ''}`}
                onClick={() => setLevel(l)}
                aria-pressed={level === l}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty">
            <p className="empty__title">
              No tracks match {query ? <strong>&quot;{query}&quot;</strong> : 'that search'}.
            </p>
            <p className="empty__sub">Try one of these instead:</p>
            <div className="chips empty__chips">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="chip"
                  onClick={() => {
                    setQuery(s);
                    setLevel('All');
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid--3">
            {filtered.map((t) => (
              <article
                key={t.id}
                className="card track-card"
                style={{ '--accent': t.accent }}
              >
                <div className="track-card__head">
                  <span className="track-card__icon" aria-hidden="true">
                    {t.icon}
                  </span>
                  <span className="tag">{t.level}</span>
                </div>
                <h3>{t.title}</h3>
                <p className="card__text">{t.description}</p>

                <ul className="skill-list">
                  {t.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>

                <div className="track-card__links">
                  {t.resources.map((r) => (
                    <a key={r.href} href={r.href} target="_blank" rel="noopener noreferrer">
                      {r.label} ↗
                    </a>
                  ))}
                </div>

                <a href="#join" className="btn btn--outline btn--sm">
                  {t.cta}
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}