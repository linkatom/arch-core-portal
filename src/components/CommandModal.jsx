import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CORE, DOMAINS, STATUS, UI } from '../data/cosmos.js';
import { NOTES } from '../data/notes.js';

export default function CommandModal({
  open,
  onClose,
  navigate,
  lang,
  onToggleLang,
  onOpenContact,
  audioEnabled,
  onToggleAudio,
  t,
}) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const moonEntries = DOMAINS.flatMap((d) =>
      (d.moons || []).map((m) => ({
        id: `${d.slug}-${m.id}`,
        no: m.code,
        accent: d.accent,
        label: `${t(m.name)} — ${t(d.name)}`,
        meta: t(STATUS[m.status]),
        run: () => navigate(`#/domains/${d.slug}?item=${m.id}`),
      })),
    );

    const noteEntries = NOTES.map((n) => ({
      id: `note-${n.slug}`,
      no: n.no,
      label: t(n.title),
      meta: n.date,
      run: () => navigate(`#/notes/${n.slug}`),
    }));

    const base = [
      { id: 'home', no: '00', label: t(UI.nav.home), meta: '#/', run: () => navigate('#/') },
      {
        id: 'architecture',
        no: '00',
        label: `${CORE.codename} — ${t(UI.nav.architecture)}`,
        meta: '#/architecture',
        run: () => navigate('#/architecture'),
      },
      {
        id: 'resume',
        no: '00',
        label: t(UI.nav.resume),
        meta: '#/resume',
        run: () => navigate('#/resume'),
      },
      {
        id: 'notes',
        no: '00',
        label: t(UI.nav.notes),
        meta: '#/notes',
        run: () => navigate('#/notes'),
      },
      ...DOMAINS.map((d) => ({
        id: d.slug,
        no: d.no,
        accent: d.accent,
        label: `${t(d.name)} — ${t(d.line)}`,
        meta: t(STATUS[d.status]),
        run: () => navigate(`#/domains/${d.slug}`),
      })),
      ...moonEntries,
      ...noteEntries,
      {
        id: 'audio',
        no: 'M',
        label: lang === 'zh'
          ? (audioEnabled ? '关闭背景声轨' : '开启背景声轨')
          : (audioEnabled ? 'Mute Ambient Track' : 'Play Ambient Track'),
        meta: audioEnabled ? 'ON' : 'OFF',
        run: () => onToggleAudio(),
      },
      {
        id: 'contact',
        no: 'CT',
        label: lang === 'zh' ? '打开联络与账号坐标' : 'Open Contact & Channels',
        meta: 'DIALOG',
        run: () => onOpenContact(),
      },
      {
        id: 'lang',
        no: 'LN',
        label: lang === 'zh' ? 'Switch to English' : '切换为中文',
        meta: lang === 'zh' ? 'EN' : '中文',
        run: () => onToggleLang(),
      },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.no.toLowerCase().includes(q),
    );
  }, [audioEnabled, lang, navigate, onOpenContact, onToggleAudio, onToggleLang, query, t]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setSelected(0);
    window.setTimeout(() => inputRef.current?.focus(), 16);
  }, [open]);

  useEffect(() => {
    setSelected((cur) => Math.min(cur, Math.max(0, items.length - 1)));
  }, [items.length]);

  if (!open) return null;

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((i) => (items.length ? (i + 1) % items.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((i) => (items.length ? (i - 1 + items.length) % items.length : 0));
    } else if (e.key === 'Enter' && items[selected]) {
      e.preventDefault();
      items[selected].run();
      onClose();
    }
  };

  return (
    <div className="cmd-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="cmd-box" onClick={(e) => e.stopPropagation()} onKeyDown={onKeyDown}>
        <div className="cmd-bar">
          <span className="mono-label muted">{t(UI.nav.search)}</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI.cmd.placeholder)}
          />
          <button type="button" className="mono-label cmd-esc" onClick={onClose}>
            {t(UI.cmd.esc)}
          </button>
        </div>

        <div className="cmd-list" role="listbox">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={idx === selected}
              className={`cmd-row ${idx === selected ? 'is-selected' : ''}`}
              style={item.accent ? { '--row-accent': item.accent } : undefined}
              onMouseEnter={() => setSelected(idx)}
              onClick={() => {
                item.run();
                onClose();
              }}
            >
              <span className="cmd-row-left">
                <span className="mono-label muted">{item.no}</span>
                <span>{item.label}</span>
              </span>
              <span className="mono-label muted">{item.meta}</span>
            </button>
          ))}
          {items.length === 0 && <div className="cmd-empty">{t(UI.cmd.empty)}</div>}
        </div>
      </div>
    </div>
  );
}
