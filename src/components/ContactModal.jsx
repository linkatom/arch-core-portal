import React, { useState } from 'react';
import { SITE_CONFIG } from '../data/cosmos.js';

export default function ContactModal({ open, onClose, lang, t }) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopy = async (val) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="cmd-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="cmd-box contact-box" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-bar">
          <span className="mono-label">
            {lang === 'zh' ? 'COORDINATES // 联络方式与外部入口' : 'COORDINATES // CONTACT & CHANNELS'}
          </span>
          <button type="button" className="mono-label cmd-esc" onClick={onClose}>
            {lang === 'zh' ? 'ESC 关闭' : 'ESC'}
          </button>
        </div>

        <div className="contact-body">
          {SITE_CONFIG.contact.channels.map((ch) => (
            <div key={ch.label} className="contact-row">
              <span className="mono-label muted">{ch.label}</span>
              <div className="contact-row-right">
                {ch.href ? (
                  <a
                    href={ch.href}
                    target="_blank"
                    rel="noreferrer"
                    className="quiet-link mono-value"
                  >
                    {t(ch.value)} ↗
                  </a>
                ) : ch.copyValue ? (
                  <button
                    type="button"
                    className="tool-link mono-value"
                    onClick={() => handleCopy(ch.copyValue)}
                  >
                    {ch.copyValue} ·{' '}
                    <span className="mono-label signal-text">
                      {copied
                        ? lang === 'zh' ? '已复制' : 'Copied'
                        : lang === 'zh' ? '复制' : 'Copy'}
                    </span>
                  </button>
                ) : (
                  <span className="mono-value muted">{t(ch.value)}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="contact-note">{t(SITE_CONFIG.contact.wechatNote)}</p>
      </div>
    </div>
  );
}
