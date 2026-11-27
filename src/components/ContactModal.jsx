import React, { useState } from 'react';
import { CORE, OWNER, SITE_CONFIG, UI } from '../data/cosmos.js';

export function isLocalHost() {
  if (typeof window === 'undefined') return false;
  return window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
}

export function buildActiveChannels(lang) {
  const list = [];
  if (SITE_CONFIG.contact?.email) {
    list.push({
      label: 'Email',
      value: SITE_CONFIG.contact.email,
      copyValue: SITE_CONFIG.contact.email,
    });
  }
  if (SITE_CONFIG.contact?.github) {
    list.push({
      label: 'GitHub',
      value: SITE_CONFIG.contact.github.replace(/^https?:\/\//, ''),
      href: SITE_CONFIG.contact.github,
    });
  }
  if (SITE_CONFIG.cloudOrigin) {
    list.push({
      label: 'CloudBase',
      value: lang === 'zh' ? '线上作品演示站点' : 'Online Demo Host',
      href: SITE_CONFIG.cloudOrigin,
    });
  }
  for (const extra of SITE_CONFIG.contact?.extra || []) {
    if (extra?.href || extra?.copyValue) {
      list.push(extra);
    }
  }
  return list;
}

export default function ContactModal({ open, onClose, lang, t }) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const channels = buildActiveChannels(lang);
  const missingIdentity =
    !OWNER.name || !SITE_CONFIG.contact?.email || !SITE_CONFIG.contact?.github;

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
            {lang === 'zh' ? 'COORDINATES // 联络与线上入口' : 'COORDINATES // CONTACT & CHANNELS'}
          </span>
          <button type="button" className="mono-label cmd-esc" onClick={onClose}>
            {lang === 'zh' ? 'ESC 关闭' : 'ESC'}
          </button>
        </div>

        <div className="contact-body">
          {channels.map((ch) => (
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
                    {typeof ch.value === 'string' ? ch.value : t(ch.value)} ↗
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
                  <span className="mono-value muted">
                    {typeof ch.value === 'string' ? ch.value : t(ch.value)}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="contact-note">
          {OWNER.name ? `${t(OWNER.name)} · ` : `${CORE.codename} · `}
          {t(OWNER.availability)}
          {!SITE_CONFIG.contact?.email && (
            <>
              {' — '}
              {t(UI.resume.contactPublicHint)}
            </>
          )}
        </p>

        {isLocalHost() && missingIdentity && (
          <p className="contact-dev-hint mono-label">
            {lang === 'zh'
              ? 'LOCAL DEV: 可在 src/data/cosmos.js 中补齐 OWNER.name / email / github'
              : 'LOCAL DEV: configure OWNER.name / email / github in src/data/cosmos.js'}
          </p>
        )}
      </div>
    </div>
  );
}
