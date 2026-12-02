import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CORE, DOMAINS, SITE_CONFIG, STATUS, UI } from '../data/cosmos.js';
import { assetUrl } from '../utils/assetUrl.js';
import FigPlate from './FigPlate.jsx';
import MediaLightbox from './MediaLightbox.jsx';
import RichText from './RichText.jsx';
import SpectrumSchematic from './SpectrumSchematic.jsx';
import StatusMark from './StatusMark.jsx';

function isLocalHost() {
  if (typeof window === 'undefined') return false;
  return window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
}

function formatHostPort(rawUrl) {
  try {
    return new URL(rawUrl).host;
  } catch {
    return rawUrl;
  }
}

/**
 * Animated numeric figure readout: counts up once on viewport entry when numeric,
 * respecting prefers-reduced-motion.
 */
function AnimatedFigure({ value }) {
  const ref = useRef(null);
  const str = String(value);
  const match = str.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
  const numeric = match ? Number(match[1].replace(/,/g, '')) : null;
  const suffix = match ? match[2] : '';
  const hasComma = match ? match[1].includes(',') : false;
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0;

  const [display, setDisplay] = useState(str);
  const started = useRef(false);

  useEffect(() => {
    setDisplay(str);
    started.current = false;
    if (numeric == null || !Number.isFinite(numeric) || numeric === 0) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return undefined;

    const el = ref.current;
    if (!el) return undefined;
    let raf = 0;

    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || started.current) return;
        started.current = true;
        obs.disconnect();
        const t0 = performance.now();
        const dur = 520;
        const step = (now) => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          const cur = numeric * eased;
          const raw = decimals > 0 ? cur.toFixed(decimals) : String(Math.round(cur));
          const formatted = hasComma ? Number(raw).toLocaleString('en-US') : raw;
          setDisplay(p >= 1 ? str : `${formatted}${suffix}`);
          if (p < 1) raf = window.requestAnimationFrame(step);
        };
        raf = window.requestAnimationFrame(step);
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [str, numeric, suffix, hasComma, decimals]);

  return (
    <span ref={ref} className="figure-value">
      {display}
    </span>
  );
}

/**
 * Find a work (moon) across all domains along with its parent domain and previous/next works.
 */
export function resolveWorkContext(workId) {
  const flat = DOMAINS.flatMap((d) => (d.moons || []).map((m) => ({ domain: d, work: m })));
  const idx = flat.findIndex((entry) => entry.work.id === workId);
  const current = idx >= 0 ? flat[idx] : flat[0];
  const currentIdx = idx >= 0 ? idx : 0;
  const prev = flat[(currentIdx - 1 + flat.length) % flat.length];
  const next = flat[(currentIdx + 1) % flat.length];
  return { domain: current.domain, work: current.work, prev, next };
}

export default function WorkPage({ workId, section, lang, t, navigate }) {
  const { domain, work, prev, next } = useMemo(() => resolveWorkContext(workId), [workId]);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    setLightboxIdx(null);
    if (!section) return;
    const el = document.getElementById(`work-${section}`);
    if (el) {
      window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    }
  }, [workId, section]);

  const localEnv = isLocalHost();
  const cloudHref = work?.entry?.cloud
    ? localEnv
      ? `${SITE_CONFIG.cloudOrigin}${work.entry.cloud}`
      : work.entry.cloud
    : null;
  const showLocalUrl = localEnv && Boolean(work?.entry?.local);

  const mediaList = work?.media || [];
  const heroCover = work?.cover || (mediaList[0] ? { ...mediaList[0], figCode: `${work.code}-A` } : null);
  const spreadPlates = mediaList.slice(0, 2);
  const wideDiagram = mediaList.find((m) => m.layout === 'full' || m.wide) || mediaList[2] || null;
  const galleryRemainder = mediaList.filter((m) => !spreadPlates.includes(m) && m !== wideDiagram);

  const surface = domain.surface || 'instrument';
  const pairedPillar = CORE.pillars.find((p) => p.id === domain.quadrantPillarId);
  const fmtDeg = (v) => `${v < 0 ? '−' : '+'}${String(Math.abs(v)).padStart(3, '0')}°`;

  const zoomIndexFor = (item) => {
    if (!item) return 0;
    const idx = mediaList.findIndex((m) => m.src === item.src);
    return idx >= 0 ? idx : 0;
  };

  return (
    <article
      className="editorial-page work-dossier page-enter"
      style={{ '--domain-accent': domain.accent }}
    >
      {/* Top Breadcrumb Rail */}
      <div className="subpage-rail">
        <button
          type="button"
          className="rail-back mono-label"
          onClick={() => navigate(`#/domains/${domain.slug}`)}
        >
          ← {domain.no} {t(domain.plateLabel || domain.name)}
        </button>
        <div className="rail-coord mono-label">
          <span className="rail-domain-badge" style={{ color: domain.accent }}>
            DOSSIER {work.code}
          </span>
          <span className="sep">·</span>
          <span>{work.latin}</span>
        </div>
      </div>

      {/* 21:9 Full-Bleed Cover Plate */}
      <header className="work-hero stagger-1">
        {work.hasSchematic ? (
          <div className={`work-hero-schematic surface-${surface}`}>
            <div className="work-hero-schematic-head">
              <span className="mono-label" style={{ color: domain.accent }}>
                FIG {work.code}-A // {lang === 'zh' ? '工作台设计蓝图' : 'WORKBENCH SCHEMATIC'}
              </span>
              <span className="mono-label muted">
                {t(STATUS[work.status])} · {work.version}
              </span>
            </div>
            <div className="work-hero-schematic-scroll">
              <SpectrumSchematic lang={lang} />
            </div>
            <div className="work-hero-overlay is-static">
              <div className="monograph-kicker">
                <span className="kicker-status">
                  <StatusMark status={work.status} size={9} color={domain.accent} />
                  <span className="mono-label" style={{ color: domain.accent }}>
                    {t(STATUS[work.status])}
                  </span>
                </span>
                <span className="sep">·</span>
                <span className="mono-label muted">{work.version}</span>
              </div>
              <h1 className="display-title">{t(work.name)}</h1>
              <p className="monograph-lead">{t(work.line)}</p>
            </div>
          </div>
        ) : heroCover ? (
          <div className={`work-cover surface-${surface}`}>
            <button
              type="button"
              className="work-cover-trigger"
              onClick={() => setLightboxIdx(zoomIndexFor(heroCover))}
              aria-label={t(work.name)}
            >
              {heroCover.type === 'video' ? (
                <video
                  src={assetUrl(heroCover.src)}
                  poster={heroCover.poster ? assetUrl(heroCover.poster) : undefined}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              ) : (
                <img src={assetUrl(heroCover.src)} alt={t(heroCover.caption || work.name)} />
              )}
            </button>
            <div className="work-cover-vignette" aria-hidden="true" />
            <span className="work-cover-fig mono-label">
              {heroCover.figCode || `FIG ${work.code}-A`}
            </span>
            <div className="work-hero-overlay">
              <div className="monograph-kicker">
                <span className="kicker-status">
                  <StatusMark status={work.status} size={9} color={domain.accent} />
                  <span className="mono-label" style={{ color: domain.accent }}>
                    {t(STATUS[work.status])}
                  </span>
                </span>
                <span className="sep">·</span>
                <span className="mono-label muted">{work.version}</span>
              </div>
              <h1 className="display-title">{t(work.name)}</h1>
              <p className="monograph-lead">{t(work.line)}</p>
            </div>
          </div>
        ) : null}

        {/* Metadata + Actions Bar */}
        <div className="work-meta-bar">
          <dl className="work-meta-items">
            <div>
              <dt className="mono-label muted">{t(UI.domain.meta.role)}</dt>
              <dd>{t(work.role)}</dd>
            </div>
            <div>
              <dt className="mono-label muted">{t(UI.domain.meta.year)}</dt>
              <dd className="mono-value">{work.year}</dd>
            </div>
            <div>
              <dt className="mono-label muted">{t(UI.domain.meta.stack)}</dt>
              <dd className="mono-value">{work.stack.slice(0, 5).join(' · ')}</dd>
            </div>
          </dl>

          <div className="work-meta-actions">
            {cloudHref ? (
              <a
                href={cloudHref}
                target="_blank"
                rel="noreferrer"
                className="signal-action domain-cta"
                style={{ backgroundColor: domain.accent, borderColor: domain.accent }}
              >
                <span>{t(work.entry.label)}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : showLocalUrl ? (
              <a
                href={work.entry.local}
                target="_blank"
                rel="noreferrer"
                className="outline-action"
                style={{ borderColor: domain.accent, color: domain.accent }}
              >
                <span>{t(work.entry.label)}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="planned-action mono-label">{t(work.entry.label)}</span>
            )}

            {work.entry?.relay && (
              <a
                href={localEnv ? `${SITE_CONFIG.cloudOrigin}${work.entry.relay}` : work.entry.relay}
                target="_blank"
                rel="noreferrer"
                className="outline-action"
              >
                <span>{lang === 'zh' ? '协作看板' : 'Relay Board'}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}

            {work.github && (
              <a
                href={work.github}
                target="_blank"
                rel="noreferrer"
                className="outline-action"
              >
                <span>{t(UI.domain.meta.githubOpen)}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}

            {work.noteSlug && (
              <button
                type="button"
                className="outline-action"
                onClick={() => navigate(`#/notes/${work.noteSlug}`)}
              >
                <span>{t(UI.domain.readNote)}</span>
                <span aria-hidden="true">→</span>
              </button>
            )}

            {cloudHref && showLocalUrl && (
              <a
                href={work.entry.local}
                target="_blank"
                rel="noreferrer"
                title={work.entry.local}
                className="quiet-link mono-label"
              >
                {t(UI.domain.meta.localEntry)} ({formatHostPort(work.entry.local)}) ↗
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Key Figures Band */}
      {work.figures && work.figures.length > 0 && (
        <div className="figures-strip stagger-2">
          {work.figures.map((fig) => (
            <div key={fig.label.en} className="figure-cell">
              <AnimatedFigure value={fig.value} />
              <span className="mono-label muted">{t(fig.label)}</span>
            </div>
          ))}
        </div>
      )}

      {/* §1 Problem & Context + Right Margin Note */}
      <section id="work-s1" className="dossier-section stagger-3">
        <div className="dossier-two-col">
          <div className="dossier-prose-col">
            <h2 className="dossier-heading">
              <span className="dossier-sec-no mono-label">§1</span>
              <span>{lang === 'zh' ? '问题与背景' : 'Problem & Context'}</span>
            </h2>
            {work.brief?.problem && (
              <p className="dossier-lead"><RichText text={t(work.brief.problem)} /></p>
            )}
            <p className="dossier-body"><RichText text={t(work.overview)} /></p>
          </div>

          <aside className="dossier-margin">
            {work.basis && (
              <div className="margin-note">
                <span className="mono-label muted">{t(UI.domain.meta.basis)}</span>
                <p><RichText text={t(work.basis)} /></p>
              </div>
            )}
            <div className="margin-note">
              <span className="mono-label muted">{lang === 'zh' ? '全部技术栈' : 'FULL STACK'}</span>
              <p className="mono-value">{work.stack.join(' / ')}</p>
            </div>
            {work.entry?.note && (
              <div className="margin-note">
                <span className="mono-label muted">{lang === 'zh' ? '交付说明' : 'DELIVERY'}</span>
                <p>{t(work.entry.note)}</p>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* §2 Key Trade-offs & Alternating Text/FIG Spreads */}
      <section id="work-s2" className="dossier-section">
        <h2 className="dossier-heading">
          <span className="dossier-sec-no mono-label">§2</span>
          <span>{lang === 'zh' ? '关键取舍与机制' : 'Key Decisions & Mechanisms'}</span>
        </h2>

        {work.decisions?.find((d) => d.pullQuote) && (
          <blockquote className="dossier-pullquote">
            <p>{t(work.decisions.find((d) => d.pullQuote).pullQuote)}</p>
          </blockquote>
        )}

        {(work.decisions || work.points || []).map((item, idx) => {
          const plate = spreadPlates[idx] || null;
          const isFlipped = idx % 2 === 1;
          const title = item.title ? t(item.title) : '';
          const body = item.choice ? t(item.choice) : t(item.body);
          const why = item.why ? t(item.why) : null;

          if (plate) {
            return (
              <div key={title + idx} className={`dossier-spread ${isFlipped ? 'is-flipped' : ''}`}>
                <div className="spread-text">
                  <span className="mono-label muted">0{idx + 1}</span>
                  <h3 className="spread-title">{title}</h3>
                  <p className="dossier-body"><RichText text={body} /></p>
                  {why && (
                    <p className="spread-why"><RichText text={why} /></p>
                  )}
                </div>
                <div className="spread-media">
                  <FigPlate
                    figCode={plate.figCode || `FIG ${work.code}-${String.fromCharCode(66 + idx)}`}
                    surface={plate.surface || surface}
                    media={plate}
                    layout="main"
                    onZoom={() => setLightboxIdx(zoomIndexFor(plate))}
                    lang={lang}
                    t={t}
                  />
                </div>
              </div>
            );
          }

          return (
            <div key={title + idx} className="dossier-decision-row">
              <span className="mono-label muted">0{idx + 1}</span>
              <div>
                <h3 className="spread-title">{title}</h3>
                <p className="dossier-body"><RichText text={body} /></p>
                {why && <p className="spread-why"><RichText text={why} /></p>}
              </div>
            </div>
          );
        })}
      </section>

      {/* §3 System Architecture / Full-Width Diagram */}
      {(wideDiagram || work.architectureNote) && (
        <section id="work-s3" className="dossier-section">
          <h2 className="dossier-heading">
            <span className="dossier-sec-no mono-label">§3</span>
            <span>{lang === 'zh' ? '系统结构' : 'System Structure'}</span>
          </h2>
          {work.architectureNote && (
            <p className="dossier-body dossier-arch-lead">
              <RichText text={t(work.architectureNote)} />
            </p>
          )}
          {wideDiagram && (
            <FigPlate
              figCode={wideDiagram.figCode || `FIG ${work.code}-C`}
              surface={wideDiagram.surface || surface}
              media={wideDiagram}
              layout="full"
              onZoom={() => setLightboxIdx(zoomIndexFor(wideDiagram))}
              lang={lang}
              t={t}
            />
          )}
        </section>
      )}

      {/* §4 Outcome, Ownership & Evolution Timeline */}
      <section id="work-s4" className="dossier-section">
        <div className="dossier-outcome-grid">
          <div className="outcome-col">
            <h2 className="dossier-heading">
              <span className="dossier-sec-no mono-label">§4</span>
              <span>{lang === 'zh' ? '结果与我负责的部分' : 'Outcome & Ownership'}</span>
            </h2>
            {work.brief?.outcome && (
              <p className="dossier-lead"><RichText text={t(work.brief.outcome)} /></p>
            )}
            {work.ownership && work.ownership.length > 0 && (
              <ul className="ownership-list">
                {work.ownership.map((item) => (
                  <li key={item.en || item.zh}>
                    <span className="mono-label muted" aria-hidden="true">—</span>
                    <span><RichText text={t(item)} /></span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="timeline-col">
            <h3 className="section-label mono-label">
              {work.roadmap?.length
                ? t(UI.domain.roadmapTitle)
                : lang === 'zh' ? '演进节点' : 'EVOLUTION TIMELINE'}
            </h3>
            {work.roadmap && work.roadmap.length > 0 ? (
              <div className="rule-list">
                {work.roadmap.map((step) => (
                  <div key={step.phase} className="rule-list-item">
                    <span
                      className="mono-label"
                      style={step.status === 'active' ? { color: domain.accent } : undefined}
                    >
                      {step.phase}
                    </span>
                    <div>
                      <h4 className="item-heading">{t(step.title)}</h4>
                      <p className="item-body"><RichText text={t(step.note)} /></p>
                    </div>
                  </div>
                ))}
              </div>
            ) : work.timeline && work.timeline.length > 0 ? (
              <div className="rule-list">
                {work.timeline.map((ev) => (
                  <div key={ev.date + ev.label.en} className="rule-list-item ledger-item">
                    <span className="mono-label muted">{ev.date}</span>
                    <div>
                      <h4 className="item-heading">{t(ev.label)}</h4>
                      <p className="item-body"><RichText text={t(ev.detail)} /></p>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Remaining Gallery Plates (if any) */}
      {galleryRemainder.length > 0 && (
        <section className="dossier-section">
          <h2 className="dossier-heading">
            <span className="dossier-sec-no mono-label">§5</span>
            <span>{lang === 'zh' ? '补充图版' : 'Additional Plates'}</span>
          </h2>
          <div className="dossier-plates-stack">
            {galleryRemainder.map((plate, i) => (
              <FigPlate
                key={plate.src}
                figCode={plate.figCode || `FIG ${work.code}-${String.fromCharCode(68 + i)}`}
                surface={plate.surface || surface}
                media={plate}
                layout={plate.layout || (plate.wide ? 'full' : 'main')}
                onZoom={() => setLightboxIdx(zoomIndexFor(plate))}
                lang={lang}
                t={t}
              />
            ))}
          </div>
        </section>
      )}

      {/* Adjacent Work Switcher */}
      <nav className="adjacent-rail" aria-label="Adjacent works">
        <button
          type="button"
          className="adjacent-cell"
          onClick={() => navigate(`#/work/${prev.work.id}`)}
        >
          <span className="mono-label muted">← {prev.work.code}</span>
          <span className="adjacent-name">{t(prev.work.name)}</span>
        </button>

        <button
          type="button"
          className="adjacent-cell is-right"
          onClick={() => navigate(`#/work/${next.work.id}`)}
        >
          <span className="mono-label muted">{next.work.code} →</span>
          <span className="adjacent-name">{t(next.work.name)}</span>
        </button>
      </nav>

      {/* Drawing Title Block (Quadrant Weights & Orbital Elements) */}
      <aside className="drawing-title-block" aria-label={t(UI.domain.alignment)}>
        <div className="dtb-head mono-label">
          <span>
            {lang === 'zh'
              ? `图签 // ${domain.no} ${t(domain.name)}`
              : `TITLE BLOCK // ${domain.no} ${t(domain.name)}`}
          </span>
          <span className="muted">
            {pairedPillar ? `${pairedPillar.quadrant} · ${pairedPillar.no} ${t(pairedPillar.title)}` : ''}
          </span>
        </div>
        <div className="dtb-grid">
          <div className="dtb-weights">
            {CORE.pillars.map((pillar, i) => {
              const pct = Math.round((domain.weights?.[i] || 0.25) * 100);
              return (
                <div key={pillar.id} className="dtb-weight-cell">
                  <div className="dtb-weight-row mono-label">
                    <span>{pillar.no} · {t(pillar.title)}</span>
                    <span className="muted">{pct}%</span>
                  </div>
                  <div className="weight-track" aria-hidden="true">
                    <div
                      className="weight-fill"
                      style={{ width: `${pct}%`, backgroundColor: domain.accent }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <dl className="dtb-elements">
            <div>
              <dt className="mono-label muted">{lang === 'zh' ? '轨道 n' : 'ORBIT n'}</dt>
              <dd className="mono-value">{String(domain.orbit).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt className="mono-label muted">{lang === 'zh' ? '偏心率 e' : 'ECC e'}</dt>
              <dd className="mono-value">{(domain.eccentricity ?? 0).toFixed(3)}</dd>
            </div>
            <div>
              <dt className="mono-label muted">{lang === 'zh' ? '近拱点 ω' : 'PERI ω'}</dt>
              <dd className="mono-value">{fmtDeg(domain.periapsisDeg ?? 0)}</dd>
            </div>
            <div>
              <dt className="mono-label muted">{lang === 'zh' ? '初相 φ₀' : 'PHASE φ₀'}</dt>
              <dd className="mono-value">{(domain.phase ?? 0).toFixed(2)} rad</dd>
            </div>
          </dl>
        </div>
      </aside>

      <MediaLightbox
        items={mediaList}
        index={lightboxIdx}
        onChangeIndex={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
        lang={lang}
        t={t}
      />
    </article>
  );
}
