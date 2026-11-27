import React, { useEffect, useRef } from 'react';
import { CORE, UI } from '../data/cosmos.js';
import { sheetFor } from './Colophon.jsx';

function useReadProgress(enabled) {
  const barRef = useRef(null);
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return undefined;
    if (!enabled) {
      bar.style.transform = 'scaleX(0)';
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [enabled]);
  return barRef;
}

export default function Masthead({
  route,
  navigate,
  lang,
  onToggleLang,
  onOpenCmd,
  onOpenContact,
  audioEnabled,
  audioLoading,
  trackTitle,
  onToggleAudio,
  t,
}) {
  const links = [
    { id: 'home', hash: '#/', label: t(UI.nav.home) },
    { id: 'architecture', hash: '#/architecture', label: t(UI.nav.architecture) },
    { id: 'resume', hash: '#/resume', label: t(UI.nav.resume) },
    { id: 'notes', hash: '#/notes', label: t(UI.nav.notes) },
  ];

  const audioTitle = lang === 'zh'
    ? `${audioEnabled ? '暂停背景音轨' : '轻柔播放背景音轨'}（${trackTitle} · 快捷键 M）`
    : `${audioEnabled ? 'Mute ambient track' : 'Play ambient track'} (${trackTitle} · Key M)`;

  const progressRef = useReadProgress(route.view !== 'home');
  const sheet = sheetFor(route);

  return (
    <header className="masthead">
      <span ref={progressRef} className="read-progress" aria-hidden="true" />
      <div className="masthead-inner">
        <button
          type="button"
          className="masthead-brand"
          onClick={() => navigate('#/')}
        >
          <span className="brand-dot" aria-hidden="true" />
          <span className="mono-label brand-code">{CORE.codename}</span>
          <span className="brand-sep">/</span>
          <span className="mono-label brand-year">{CORE.year}</span>
          <span className="brand-sep brand-sheet-sep">/</span>
          <span className="mono-label brand-sheet">SHEET {sheet.code}</span>
        </button>

        <nav className="masthead-nav" aria-label="Primary">
          {links.map((item) => {
            const active =
              route.view === item.id ||
              (item.id === 'home' && route.view === 'domain');
            return (
              <button
                key={item.id}
                type="button"
                className={`masthead-link ${active ? 'is-active' : ''}`}
                onClick={() => navigate(item.hash)}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="masthead-tools">
          <button
            type="button"
            className={`tool-link mono-label audio-toggle ${audioEnabled ? 'is-playing' : ''}`}
            onClick={onToggleAudio}
            aria-pressed={audioEnabled}
            aria-label={audioTitle}
            title={audioTitle}
          >
            <span className="eq-bars" aria-hidden="true">
              <span className="eq-bar b1" />
              <span className="eq-bar b2" />
              <span className="eq-bar b3" />
            </span>
            <span className="audio-label">
              {audioLoading ? '···' : lang === 'zh' ? '声轨' : 'BGM'}
            </span>
          </button>
          <span className="tool-sep" aria-hidden="true" />
          <button
            type="button"
            className="tool-link mono-label"
            onClick={onOpenContact}
          >
            {t(UI.nav.contact)}
          </button>
          <span className="tool-sep" aria-hidden="true" />
          <button
            type="button"
            className="tool-link mono-label"
            onClick={onOpenCmd}
            aria-label={t(UI.nav.search)}
            title={t(UI.nav.search)}
          >
            {t(UI.nav.search)}
          </button>
          <span className="tool-sep" aria-hidden="true" />
          <button
            type="button"
            className="tool-link mono-label lang-switch"
            onClick={onToggleLang}
            aria-label="Toggle language"
          >
            <span className={lang === 'zh' ? 'is-current' : ''}>中</span>
            <span className="lang-slash">/</span>
            <span className={lang === 'en' ? 'is-current' : ''}>EN</span>
          </button>
        </div>
      </div>
    </header>
  );
}
