import React, { useEffect } from 'react';
import { assetUrl } from '../utils/assetUrl.js';

export default function MediaLightbox({ items, index, onChangeIndex, onClose, lang, t }) {
  const isOpen = index != null && index >= 0 && index < items.length;
  const current = isOpen ? items[index] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        e.preventDefault();
        onChangeIndex((index + 1) % items.length);
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        e.preventDefault();
        onChangeIndex((index - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [index, isOpen, items.length, onChangeIndex, onClose]);

  if (!current) return null;

  return (
    <div
      className="lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={t(current.caption)}
      onClick={onClose}
    >
      <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-bar">
          <span className="mono-label muted">
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <div className="lightbox-actions">
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  className="tool-link mono-label"
                  onClick={() => onChangeIndex((index - 1 + items.length) % items.length)}
                  aria-label={lang === 'zh' ? '上一张' : 'Previous'}
                >
                  ← {lang === 'zh' ? '上一张' : 'Prev'}
                </button>
                <span className="tool-sep" aria-hidden="true" />
                <button
                  type="button"
                  className="tool-link mono-label"
                  onClick={() => onChangeIndex((index + 1) % items.length)}
                  aria-label={lang === 'zh' ? '下一张' : 'Next'}
                >
                  {lang === 'zh' ? '下一张' : 'Next'} →
                </button>
                <span className="tool-sep" aria-hidden="true" />
              </>
            )}
            <button type="button" className="tool-link mono-label" onClick={onClose}>
              {lang === 'zh' ? 'ESC 关闭' : 'ESC CLOSE'}
            </button>
          </div>
        </div>

        <div className="lightbox-stage">
          {current.type === 'video' ? (
            <video
              key={current.src}
              src={assetUrl(current.src)}
              poster={current.poster ? assetUrl(current.poster) : undefined}
              controls
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            <img src={assetUrl(current.src)} alt={t(current.caption)} />
          )}
        </div>

        <p className="lightbox-caption">{t(current.caption)}</p>
      </div>
    </div>
  );
}
