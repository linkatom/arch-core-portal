import React from 'react';
import { CORE, DOMAINS, UI } from '../data/cosmos.js';

/**
 * Every page is treated as one sheet of a drawing set:
 * 01 Atlas · 02 Core · 03 Path, with domain monographs as detail sheets of 01.
 */
export function sheetFor(route) {
  if (route.view === 'architecture') return { code: '02/03', name: UI.nav.architecture };
  if (route.view === 'resume') return { code: '03/03', name: UI.nav.resume };
  if (route.view === 'domain') {
    const domain = DOMAINS.find((d) => d.slug === route.slug) || DOMAINS[0];
    return { code: `01.${domain.no}`, name: domain.plateLabel || domain.name };
  }
  return { code: '01/03', name: UI.nav.home };
}

export default function Colophon({ route, lang, t }) {
  const sheet = sheetFor(route);
  return (
    <footer className="colophon">
      <div className="colophon-inner">
        <div className="colophon-cell">
          <span className="mono-label muted">{lang === 'zh' ? '图集' : 'Set'}</span>
          <span className="mono-label">
            {CORE.codename} — {t(CORE.index)}
          </span>
        </div>
        <div className="colophon-cell">
          <span className="mono-label muted">{lang === 'zh' ? '图号' : 'Sheet'}</span>
          <span className="mono-label">
            {sheet.code} · {t(sheet.name)}
          </span>
        </div>
        <div className="colophon-cell">
          <span className="mono-label muted">{lang === 'zh' ? '规范' : 'Spec'}</span>
          <span className="mono-label">{lang === 'zh' ? '天文星图 / 技术图版 · v2.1' : 'Ephemeris / Technical Plate · v2.1'}</span>
        </div>
        <button
          type="button"
          className="colophon-top mono-label"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          {lang === 'zh' ? '回到图首' : 'Back to top'} ↑
        </button>
      </div>
    </footer>
  );
}
