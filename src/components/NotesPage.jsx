import React, { useMemo } from 'react';
import { DOMAINS, UI } from '../data/cosmos.js';
import { NOTES } from '../data/notes.js';
import MarkdownView from './MarkdownView.jsx';

export default function NotesPage({ slug, lang, t, navigate }) {
  const activeNote = useMemo(
    () => (slug ? NOTES.find((n) => n.slug === slug) || null : null),
    [slug],
  );

  if (activeNote) {
    const idx = NOTES.findIndex((n) => n.slug === activeNote.slug);
    const prev = NOTES[(idx - 1 + NOTES.length) % NOTES.length];
    const next = NOTES[(idx + 1) % NOTES.length];
    const domain = DOMAINS.find((d) => d.slug === activeNote.domainSlug);
    const moon = domain?.moons?.find((m) => m.id === activeNote.projectId);
    const tags = activeNote.tags?.[lang] || activeNote.tags?.zh || [];
    const mdSource = activeNote.body?.[lang] || activeNote.body?.zh || '';

    return (
      <article
        className="editorial-page page-enter"
        style={domain ? { '--domain-accent': domain.accent } : undefined}
      >
        <div className="subpage-rail">
          <button type="button" className="rail-back mono-label" onClick={() => navigate('#/notes')}>
            ← {t(UI.notes.backList)}
          </button>
          <div className="rail-coord mono-label">
            <span style={domain ? { color: domain.accent } : undefined}>{activeNote.no}</span>
            <span className="sep">·</span>
            <span>{activeNote.date}</span>
            <span className="sep">·</span>
            <span>
              {activeNote.readMinutes} {lang === 'zh' ? '分钟阅读' : 'MIN READ'}
            </span>
          </div>
        </div>

        <header className="note-article-head stagger-1">
          <p className="mono-label eyebrow">
            {t(UI.notes.eyebrow)} · {activeNote.no}
          </p>
          <h1 className="note-article-title">{t(activeNote.title)}</h1>
          <p className="monograph-lead">{t(activeNote.summary)}</p>

          <div className="note-article-meta">
            <div className="note-tags">
              {tags.map((tag) => (
                <span key={tag} className="stack-item mono-label">
                  #{tag}
                </span>
              ))}
            </div>
            {domain && moon && (
              <button
                type="button"
                className="outline-action note-project-link"
                onClick={() => navigate(`#/domains/${domain.slug}?item=${moon.id}`)}
              >
                <span>
                  {moon.code} · {t(moon.name)}
                </span>
                <span aria-hidden="true">→</span>
              </button>
            )}
          </div>
        </header>

        <section className="note-article-body stagger-2">
          <MarkdownView source={mdSource} />
        </section>

        {NOTES.length > 1 && (
          <nav className="adjacent-rail" aria-label="Adjacent notes">
            <button
              type="button"
              className="adjacent-cell"
              onClick={() => navigate(`#/notes/${prev.slug}`)}
            >
              <span className="mono-label muted">← {prev.no}</span>
              <span className="adjacent-name">{t(prev.title)}</span>
            </button>
            <button
              type="button"
              className="adjacent-cell is-right"
              onClick={() => navigate(`#/notes/${next.slug}`)}
            >
              <span className="mono-label muted">{next.no} →</span>
              <span className="adjacent-name">{t(next.title)}</span>
            </button>
          </nav>
        )}
      </article>
    );
  }

  return (
    <article className="editorial-page page-enter">
      <div className="subpage-rail">
        <button type="button" className="rail-back mono-label" onClick={() => navigate('#/')}>
          ← {t(UI.domain.back)}
        </button>
        <div className="rail-actions">
          <button
            type="button"
            className="rail-back mono-label"
            onClick={() => navigate('#/architecture')}
          >
            {t(UI.resume.switchArch)}
          </button>
        </div>
      </div>

      <header className="resume-header stagger-1">
        <p className="mono-label eyebrow">{t(UI.notes.eyebrow)}</p>
        <h1 className="display-title">{t(UI.notes.title)}</h1>
        <p className="monograph-lead">{t(UI.notes.lead)}</p>
      </header>

      <section className="page-section stagger-2">
        <div className="notes-index">
          {NOTES.map((note) => {
            const domain = DOMAINS.find((d) => d.slug === note.domainSlug);
            const tags = note.tags?.[lang] || note.tags?.zh || [];
            return (
              <button
                key={note.slug}
                type="button"
                className="note-row"
                style={domain ? { '--domain-accent': domain.accent } : undefined}
                onClick={() => navigate(`#/notes/${note.slug}`)}
              >
                <div className="note-row-meta mono-label">
                  <span className="note-row-no">{note.no}</span>
                  <span className="muted">{note.date}</span>
                  <span className="muted">
                    {note.readMinutes} {lang === 'zh' ? 'MIN' : 'MIN'}
                  </span>
                </div>

                <div className="note-row-main">
                  <h2 className="note-row-title">{t(note.title)}</h2>
                  <p className="note-row-summary">{t(note.summary)}</p>
                  <div className="note-tags">
                    {tags.map((tag) => (
                      <span key={tag} className="stack-item mono-label">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="row-arrow" aria-hidden="true">→</span>
              </button>
            );
          })}
        </div>
      </section>
    </article>
  );
}
