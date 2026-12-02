import React from 'react';
import { CORE, DOMAINS, UI } from '../data/cosmos.js';
import { NOTES } from '../data/notes.js';
import { resolveWorkContext } from './WorkPage.jsx';

/**
 * Every page is treated as one sheet of a drawing set:
 * 01 Works · 02 Method · 03 Resume · 04 Notes, with detail sheets 01.0n / 01.xx / 04.0n.
 */
export function sheetFor(route) {
  if (route.view === 'architecture') return { code: '02/04', name: UI.nav.architecture };
  if (route.view === 'resume') return { code: '03/04', name: UI.nav.resume };
  if (route.view === 'notes') {
    if (route.slug) {
      const idx = NOTES.findIndex((n) => n.slug === route.slug);
      if (idx >= 0) {
        return {
          code: `04.0${idx + 1}`,
          name: NOTES[idx].title,
        };
      }
    }
    return { code: '04/04', name: UI.nav.notes };
  }
  if (route.view === 'work') {
    const { work } = resolveWorkContext(route.slug);
    if (work) {
      return { code: work.code, name: work.name };
    }
  }
  if (route.view === 'domain') {
    const domain = DOMAINS.find((d) => d.slug === route.slug) || DOMAINS[0];
    return { code: `01.${domain.no}`, name: domain.plateLabel || domain.name };
  }
  return { code: '01/04', name: UI.nav.home };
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
          <span className="mono-label">{lang === 'zh' ? '天文星图 / 技术图版 · v3.1' : 'Ephemeris / Technical Plate · v3.1'}</span>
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
