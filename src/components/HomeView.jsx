import React, { useEffect, useMemo, useState } from 'react';
import { ARCHIVE_BELT, CORE, DOMAINS, OWNER, STATUS, UI } from '../data/cosmos.js';
import EphemerisPlate from './EphemerisPlate.jsx';
import StatusMark from './StatusMark.jsx';

function formatClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  const offsetMin = -now.getTimezoneOffset();
  const sign = offsetMin >= 0 ? '+' : '-';
  const hours = Math.floor(Math.abs(offsetMin) / 60);
  return `UTC${sign}${hours} ${hh}:${mm}:${ss}`;
}

export default function HomeView({ lang, t, navigate }) {
  const [activeSlug, setActiveSlug] = useState(null);
  const [clock, setClock] = useState(formatClock);

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatClock()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Instrument-style keys: 1–4 open a domain sheet, 0 opens the core.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || document.querySelector('.cmd-overlay')) return;
      if (e.key === '0') {
        navigate('#/architecture');
        return;
      }
      if (e.key.toLowerCase() === 'n') {
        navigate('#/notes');
        return;
      }
      const n = Number(e.key);
      const visible = DOMAINS.filter((d) => d.visibility !== 'archive');
      if (Number.isInteger(n) && n >= 1 && n <= visible.length) {
        navigate(`#/domains/${visible[n - 1].slug}`);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);

  const featuredDomains = useMemo(
    () => DOMAINS.filter((d) => d.visibility !== 'archive'),
    [],
  );

  const counts = useMemo(() => {
    const domainCount = String(featuredDomains.length).padStart(2, '0');
    const moonTotal = featuredDomains.reduce((sum, d) => sum + (d.moons?.length || 0), 0);
    const moonCount = String(moonTotal).padStart(2, '0');
    const archiveCount = String(ARCHIVE_BELT.items.length).padStart(2, '0');
    return { domainCount, moonCount, archiveCount };
  }, [featuredDomains]);

  const claimLines = CORE.claim[lang] || CORE.claim.zh;

  return (
    <section className="home-plate page-enter">
      <div className="home-grid">
        {/* Left Editorial Column: Primary Claim + Domain Index */}
        <div className="home-editorial">
          <div className="editorial-head stagger-1">
            <p className="mono-label eyebrow">
              {OWNER.name ? `${t(OWNER.name)} / ${CORE.codename}` : `${CORE.codename} / ${t(CORE.index)}`}
            </p>
            <h1 className="display-title">
              {claimLines.map((line) => (
                <span key={line} className="display-line">
                  {line}
                </span>
              ))}
            </h1>
            <p className="editorial-lead">{t(CORE.lead)}</p>
            <div className="identity-strip">
              <span className="identity-role">{t(OWNER.role)}</span>
              <span className="identity-now">
                <span className="identity-dot" aria-hidden="true" />
                <span>{t(OWNER.now)}</span>
              </span>
            </div>
          </div>

          <div className="index-section stagger-2">
            <div className="index-header mono-label">
              <span>{lang === 'zh' ? '工程领域行星索引' : 'DOMAIN ORBIT INDEX'}</span>
              <span>01 — {counts.domainCount}</span>
            </div>

            <div className="planet-index" role="list">
              {featuredDomains.map((domain) => {
                const isActive = activeSlug === domain.slug;
                const moonLen = String(domain.moons?.length || 0).padStart(2, '0');
                return (
                  <button
                    key={domain.slug}
                    type="button"
                    role="listitem"
                    className={`index-row ${isActive ? 'is-active' : ''}`}
                    style={{ '--domain-accent': domain.accent }}
                    onMouseEnter={() => setActiveSlug(domain.slug)}
                    onMouseLeave={() => setActiveSlug((cur) => (cur === domain.slug ? null : cur))}
                    onFocus={() => setActiveSlug(domain.slug)}
                    onBlur={() => setActiveSlug((cur) => (cur === domain.slug ? null : cur))}
                    onClick={() => navigate(`#/domains/${domain.slug}`)}
                  >
                    <span className="row-no mono-label">{domain.no}</span>
                    <span className="row-main">
                      <span className="row-title">{t(domain.name)}</span>
                      <span className="row-desc">{t(domain.line)}</span>
                    </span>
                    <span className="row-meta">
                      <span className="mono-label row-moons" title={lang === 'zh' ? '挂载项目数' : 'Moons'}>
                        {moonLen}
                      </span>
                      <StatusMark
                        status={domain.status}
                        size={9}
                        color={isActive ? domain.accent : undefined}
                      />
                      <span className="mono-label row-status">{t(STATUS[domain.status])}</span>
                      <span className="row-arrow" aria-hidden="true">→</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Core Navigation Links (Star Core / Star Path) */}
          <div className="core-strip stagger-3">
            <span className="mono-label core-strip-no">00</span>
            <button
              type="button"
              className="core-strip-link is-primary"
              onMouseEnter={() => setActiveSlug('core')}
              onMouseLeave={() => setActiveSlug(null)}
              onClick={() => navigate('#/architecture')}
            >
              <span>{t(UI.nav.architecture)}</span>
              <span className="row-arrow" aria-hidden="true">→</span>
            </button>
            <span className="core-strip-sep" aria-hidden="true">/</span>
            <button
              type="button"
              className="core-strip-link"
              onMouseEnter={() => setActiveSlug('core')}
              onMouseLeave={() => setActiveSlug(null)}
              onClick={() => navigate('#/resume')}
            >
              <span>{t(UI.nav.resume)}</span>
              <span className="row-arrow" aria-hidden="true">→</span>
            </button>
            <span className="core-strip-sep" aria-hidden="true">/</span>
            <button
              type="button"
              className="core-strip-link"
              onClick={() => navigate('#/notes')}
            >
              <span>{t(UI.nav.notes)}</span>
              <span className="row-arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        {/* Right Ephemeris Technical Plate */}
        <div className="home-diagram stagger-2">
          <EphemerisPlate
            activeSlug={activeSlug}
            onHoverSlug={setActiveSlug}
            navigate={navigate}
            t={t}
          />
        </div>
      </div>

      {/* Dynamic Telemetry Footer */}
      <footer className="plate-footer">
        <span className="mono-label">
          {lang === 'zh'
            ? `${counts.domainCount} 领域行星 · ${counts.moonCount} 项目星体 · ${counts.archiveCount} 归档`
            : `${counts.domainCount} DOMAINS · ${counts.moonCount} MOONS · ${counts.archiveCount} ARCHIVED`}
        </span>
        <span className="mono-label footer-mid">{t(UI.plate.footerKeys)}</span>
        <span className="mono-label footer-clock">{clock}</span>
      </footer>
    </section>
  );
}
