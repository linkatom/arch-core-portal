import React, { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../utils/assetUrl.js';

const SOURCE_LABELS = {
  live: { zh: '实机 LIVE', en: 'LIVE', glyph: 'solid' },
  render: { zh: '渲染 RENDER', en: 'RENDER', glyph: 'diamond' },
  diagram: { zh: '图解 DIAGRAM', en: 'DIAGRAM', glyph: 'frame' },
  loop: { zh: '样片 LOOP', en: 'LOOP', glyph: 'ring' },
  schematic: { zh: '线稿 SCHEMATIC', en: 'SCHEMATIC', glyph: 'frame' },
};

function SourceBadge({ kind, lang }) {
  const cfg = SOURCE_LABELS[kind] || SOURCE_LABELS.live;
  const label = lang === 'zh' ? cfg.zh : cfg.en;
  return (
    <span className="fig-source mono-label">
      <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true">
        {cfg.glyph === 'solid' && <circle cx="5" cy="5" r="3.2" fill="currentColor" />}
        {cfg.glyph === 'diamond' && (
          <polygon points="5,1.2 8.8,5 5,8.8 1.2,5" fill="none" stroke="currentColor" strokeWidth="1.2" />
        )}
        {cfg.glyph === 'frame' && (
          <rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
        )}
        {cfg.glyph === 'ring' && (
          <>
            <circle cx="5" cy="5" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.1" />
            <circle cx="5" cy="5" r="1.4" fill="currentColor" />
          </>
        )}
      </svg>
      <span>{label}</span>
    </span>
  );
}

/**
 * Unified editorial figure plate (`FIG` frame).
 * Supports four domain material surfaces (`instrument`, `blueprint`, `oscilloscope`, `paper`),
 * a plotter clip-path entrance reveal, source type badge, and a "Look here" visual callout.
 */
export default function FigPlate({
  figCode,
  sourceKind = 'live',
  surface = 'instrument',
  caption,
  callout,
  marginNote,
  layout = 'main',
  onZoom,
  lang,
  t,
  children,
  media,
}) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !('IntersectionObserver' in window);
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || revealed) return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [revealed]);

  const resolvedKind = media?.type === 'video' && !media?.sourceKind ? 'loop' : (media?.sourceKind || sourceKind);
  const resolvedCaption = media?.caption ? t(media.caption) : (caption ? t(caption) : '');
  const resolvedCallout = media?.callout ? t(media.callout) : (callout ? t(callout) : '');
  const resolvedMargin = media?.marginNote ? t(media.marginNote) : (marginNote ? t(marginNote) : '');

  return (
    <figure
      ref={ref}
      className={`fig-plate surface-${surface} layout-${layout} ${revealed ? 'is-revealed' : ''}`}
    >
      <div className="fig-plate-head">
        <span className="fig-code mono-label">{media?.figCode || figCode}</span>
        <div className="fig-head-right">
          {resolvedMargin && <span className="fig-margin mono-label">{resolvedMargin}</span>}
          <SourceBadge kind={resolvedKind} lang={lang} />
        </div>
      </div>

      <div className="fig-stage">
        {children ? (
          children
        ) : media ? (
          <button
            type="button"
            className="fig-zoom-btn"
            onClick={onZoom}
            aria-label={`${resolvedCaption} (${lang === 'zh' ? '点击放大' : 'Enlarge'})`}
          >
            {media.type === 'video' ? (
              <video
                src={assetUrl(media.src)}
                poster={media.poster ? assetUrl(media.poster) : undefined}
                width={media.w}
                height={media.h}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              />
            ) : (
              <img
                src={assetUrl(media.src)}
                alt={resolvedCaption}
                width={media.w}
                height={media.h}
                loading="lazy"
                decoding="async"
              />
            )}
            <span className="media-zoom-tag mono-label">
              {media.type === 'video' ? 'LOOP ↗' : 'ZOOM ↗'}
            </span>
          </button>
        ) : null}
      </div>

      {(resolvedCaption || resolvedCallout) && (
        <figcaption className="fig-plate-foot">
          {resolvedCaption && <p className="fig-caption">{resolvedCaption}</p>}
          {resolvedCallout && (
            <p className="fig-callout">
              <span className="fig-callout-arrow" aria-hidden="true">↳</span>
              <span className="fig-callout-prefix mono-label">
                {lang === 'zh' ? '看这里' : 'LOOK HERE'}
              </span>
              <span>{resolvedCallout}</span>
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}
