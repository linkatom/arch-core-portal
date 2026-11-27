import React from 'react';
import { DOMAINS, RESUME, SITE_CONFIG, STATUS, UI } from '../data/cosmos.js';
import StatusMark from './StatusMark.jsx';
import RichText from './RichText.jsx';

export default function ResumePage({ t, navigate, onOpenContact }) {
  return (
    <article className="editorial-page page-enter">
      <div className="subpage-rail">
        <button type="button" className="rail-back mono-label" onClick={() => navigate('#/')}>
          ← {t(UI.domain.back)}
        </button>

        <button
          type="button"
          className="rail-back mono-label"
          onClick={() => navigate('#/architecture')}
        >
          {t(UI.resume.switchArch)}
        </button>
      </div>

      {/* Header */}
      <header className="resume-header stagger-1">
        <p className="mono-label eyebrow">
          {t(UI.resume.eyebrow)} · {t(RESUME.location)}
        </p>
        <h1 className="display-title">{RESUME.codename}</h1>
        <p className="monograph-lead">{t(RESUME.headline)}</p>
        <p className="body-prose">{t(RESUME.bio)}</p>
      </header>

      {/* 01 Capabilities */}
      <section className="page-section stagger-2">
        <h2 className="section-label mono-label">{t(UI.resume.capTitle)}</h2>
        <div className="pillars-grid">
          {RESUME.capabilities.map((cap) => (
            <div key={cap.no} className="pillar-col">
              <span className="mono-label muted">{cap.no}</span>
              <h3 className="pillar-title">{t(cap.title)}</h3>
              <ul className="principle-list">
                {cap.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 02 Domains & Satellites */}
      <section className="page-section stagger-3">
        <h2 className="section-label mono-label">{t(UI.resume.sysTitle)}</h2>
        <div className="planet-index resume-systems">
          {DOMAINS.map((domain) => (
            <div key={domain.slug} className="resume-domain-block">
              <button
                type="button"
                className="index-row"
                style={{ '--domain-accent': domain.accent }}
                onClick={() => navigate(`#/domains/${domain.slug}`)}
              >
                <span className="row-no mono-label">{domain.no}</span>
                <span className="row-main">
                  <span className="row-title">{t(domain.name)}</span>
                  <span className="row-desc">{t(domain.line)}</span>
                </span>
                <span className="row-meta">
                  <StatusMark status={domain.status} size={9} color={domain.accent} />
                  <span className="mono-label row-status">{t(STATUS[domain.status])}</span>
                  <span className="row-arrow" aria-hidden="true">→</span>
                </span>
              </button>

              {domain.moons && domain.moons.length > 0 && (
                <div className="resume-moon-chips">
                  {domain.moons.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className="resume-moon-link"
                      onClick={() => navigate(`#/domains/${domain.slug}?item=${m.id}`)}
                    >
                      <span className="mono-label muted">{m.code}</span>
                      <span>{t(m.name)}</span>
                      <span className="mono-label muted">({m.version})</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 03 Evolution Ledger */}
      <section className="page-section">
        <h2 className="section-label mono-label">{t(UI.resume.ledgerTitle)}</h2>
        <div className="rule-list">
          {RESUME.ledger.map((item) => (
            <div key={item.title.en} className="rule-list-item ledger-item">
              <span className="mono-label muted">{item.period}</span>
              <div>
                <h3 className="item-heading">{t(item.title)}</h3>
                <p className="item-body"><RichText text={t(item.note)} /></p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 Coordinates */}
      <section className="page-section">
        <h2 className="section-label mono-label">{t(UI.resume.contactTitle)}</h2>
        <div className="coords-strip">
          <div className="coords-links">
            <a
              href={SITE_CONFIG.cloudOrigin}
              target="_blank"
              rel="noreferrer"
              className="outline-action"
            >
              <span>CloudBase Portal</span>
              <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="outline-action"
              onClick={onOpenContact}
            >
              <span>{t(UI.nav.contact)}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <p className="muted-copy">{t(SITE_CONFIG.contact.wechatNote)}</p>
        </div>
      </section>
    </article>
  );
}
