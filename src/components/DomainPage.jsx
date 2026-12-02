import React, { useMemo, useState } from 'react';
import { CORE, DOMAINS, SITE_CONFIG, STATUS, UI } from '../data/cosmos.js';
import { assetUrl } from '../utils/assetUrl.js';
import MediaLightbox from './MediaLightbox.jsx';
import StatusMark from './StatusMark.jsx';
import RichText from './RichText.jsx';

function isLocalHost() {
  if (typeof window === 'undefined') return false;
  return window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
}

function formatHostPort(rawUrl) {
  try {
    const u = new URL(rawUrl);
    return u.host;
  } catch {
    return rawUrl;
  }
}

/**
 * Enlarged local sub-plate showing the active Domain Planet at origin
 * and all attached Project Moons along concentric satellite orbits.
 */
function DomainSubPlate({ domain, activeMoonId, onSelectMoon, t }) {
  const moons = domain.moons || [];
  const W = 480;
  const H = moons.length > 2 ? 256 : 232;
  const cx = 122;
  const cy = H / 2;
  const outerR = 44 + Math.max(0, moons.length - 1) * 26 + 22;
  const dialTicks = Array.from({ length: 36 }, (_, i) => i * 10);

  return (
    <div className="subplate-box sheet-marks">
      <div className="subplate-head">
        <span className="mono-label muted">SECTOR {domain.no} // LOCAL EPHEMERIS</span>
        <span className="mono-label" style={{ color: domain.accent }}>
          {String(moons.length).padStart(2, '0')} MOONS
        </span>
      </div>

      <svg className="subplate-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t(domain.name)}>
        <line x1={cx - outerR - 14} y1={cy} x2={cx + outerR + 14} y2={cy} className="axis-line" />
        <line x1={cx} y1={cy - outerR * 0.72 - 14} x2={cx} y2={cy + outerR * 0.72 + 14} className="axis-line" />

        {/* Local dial ring with graduations */}
        <ellipse cx={cx} cy={cy} rx={outerR} ry={outerR * 0.72} className="dial-ring" />
        {dialTicks.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const major = deg % 90 === 0;
          const inner = outerR - (major ? 7 : 3.5);
          return (
            <line
              key={deg}
              x1={cx + Math.cos(rad) * inner}
              y1={cy + Math.sin(rad) * inner * 0.72}
              x2={cx + Math.cos(rad) * outerR}
              y2={cy + Math.sin(rad) * outerR * 0.72}
              className={major ? 'dial-tick major' : 'dial-tick'}
            />
          );
        })}

        {/* Central Domain Planet */}
        <circle cx={cx} cy={cy} r="18" fill="none" stroke={domain.accent} strokeWidth="1.2" />
        <circle cx={cx} cy={cy} r="6" fill={domain.accent} />
        <text x={cx - 26} y={cy + 3.5} textAnchor="end" className="core-svg-label">
          {domain.no}
        </text>

        {/* Concentric Moon Orbits & Selectable Satellites */}
        {moons.map((moon, idx) => {
          const r = 44 + idx * 26;
          const ry = r * 0.72;
          const spread = moons.length > 1 ? -0.62 + (idx / (moons.length - 1)) * 1.24 : -0.38;
          const mx = cx + Math.cos(spread) * r;
          const my = cy + Math.sin(spread) * ry;
          const isSelected = moon.id === activeMoonId;
          const labelX = 256;
          const stepY = moons.length > 2 ? 54 : 52;
          const labelY = cy - ((moons.length - 1) * stepY) / 2 + idx * stepY;

          return (
            <g
              key={moon.id}
              className={`subplate-moon ${isSelected ? 'is-selected' : ''}`}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onSelectMoon(moon.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectMoon(moon.id);
                }
              }}
            >
              <ellipse
                cx={cx}
                cy={cy}
                rx={r}
                ry={ry}
                fill="none"
                stroke={isSelected ? domain.accent : 'rgba(236, 234, 228, 0.16)'}
                strokeDasharray={moon.status === 'planned' || moon.status === 'incubating' ? '3 4' : undefined}
                style={{ pointerEvents: 'none' }}
              />
              {isSelected && (
                <line
                  x1={cx}
                  y1={cy}
                  x2={mx}
                  y2={my}
                  stroke={domain.accent}
                  strokeDasharray="2 3"
                  opacity="0.7"
                  style={{ pointerEvents: 'none' }}
                />
              )}
              <circle cx={mx} cy={my} r="14" fill="transparent" />
              <circle
                cx={mx}
                cy={my}
                r={isSelected ? 6 : 4}
                fill={isSelected ? domain.accent : 'var(--paper)'}
              />
              {isSelected && (
                <circle cx={mx} cy={my} r="10" fill="none" stroke={domain.accent} strokeWidth="1" />
              )}
              <polyline
                points={`${mx},${my} ${labelX - 10},${labelY} ${labelX},${labelY}`}
                fill="none"
                stroke={isSelected ? domain.accent : 'rgba(236, 234, 228, 0.25)'}
                strokeWidth="1"
              />
              <text
                x={labelX + 6}
                y={labelY - 3}
                className="leader-no"
                style={isSelected ? { fill: domain.accent } : undefined}
              >
                {moon.code}
              </text>
              <text
                x={labelX + 6}
                y={labelY + 11}
                className="leader-name"
                style={isSelected ? { fill: 'var(--paper)' } : undefined}
              >
                {t(moon.name)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function DomainPage({ slug, itemId, lang, t, navigate }) {
  const idx = DOMAINS.findIndex((d) => d.slug === slug);
  const domain = idx >= 0 ? DOMAINS[idx] : DOMAINS[0];
  const prev = DOMAINS[(idx - 1 + DOMAINS.length) % DOMAINS.length];
  const next = DOMAINS[(idx + 1) % DOMAINS.length];

  const moons = domain.moons || [];
  const activeMoon = useMemo(
    () => moons.find((m) => m.id === itemId) || moons[0] || null,
    [itemId, moons],
  );

  const [lightboxIdx, setLightboxIdx] = useState(null);

  const localEnv = isLocalHost();
  const selectMoon = (id) => {
    setLightboxIdx(null);
    navigate(`#/domains/${domain.slug}?item=${id}`);
  };

  const cloudHref = activeMoon?.entry?.cloud
    ? localEnv
      ? `${SITE_CONFIG.cloudOrigin}${activeMoon.entry.cloud}`
      : activeMoon.entry.cloud
    : null;

  const showLocalUrl = localEnv && Boolean(activeMoon?.entry?.local);

  const pairedPillar = CORE.pillars.find((p) => p.id === domain.quadrantPillarId);
  const fmtDeg = (v) => `${v < 0 ? '−' : '+'}${String(Math.abs(v)).padStart(3, '0')}°`;
  const orbitalElements = [
    { key: lang === 'zh' ? '轨道序 n' : 'ORBIT n', value: String(domain.orbit).padStart(2, '0') },
    { key: lang === 'zh' ? '偏心率 e' : 'ECC. e', value: (domain.eccentricity ?? 0).toFixed(3) },
    { key: lang === 'zh' ? '近拱点 ω' : 'PERI. ω', value: fmtDeg(domain.periapsisDeg ?? 0) },
    { key: lang === 'zh' ? '初相 φ₀' : 'PHASE φ₀', value: `${(domain.phase ?? 0).toFixed(2)} rad` },
    {
      key: lang === 'zh' ? '象限' : 'QUADRANT',
      value: pairedPillar ? `${pairedPillar.quadrant} · ${pairedPillar.no}` : '—',
    },
    { key: lang === 'zh' ? '项目' : 'PROJECTS', value: String(moons.length).padStart(2, '0') },
  ];

  const mediaList = activeMoon?.media || [];

  return (
    <article
      className="editorial-page page-enter"
      style={{ '--domain-accent': domain.accent }}
    >
      {/* Top Breadcrumb Rail */}
      <div className="subpage-rail">
        <button type="button" className="rail-back mono-label" onClick={() => navigate('#/')}>
          ← {t(UI.domain.back)}
        </button>
        <div className="rail-coord mono-label">
          <span className="rail-domain-badge" style={{ color: domain.accent }}>
            DOMAIN {domain.no} / 0{DOMAINS.length}
          </span>
          <span className="sep">·</span>
          <span>{domain.latin}</span>
        </div>
      </div>

      {/* Domain Monograph Header */}
      <header className="domain-hero stagger-1">
        <div className="domain-hero-main">
          <div className="monograph-kicker">
            <span className="kicker-status">
              <StatusMark status={domain.status} size={9} color={domain.accent} />
              <span className="mono-label" style={{ color: domain.accent }}>
                {t(STATUS[domain.status])}
              </span>
            </span>
            <span className="sep">·</span>
            <span className="mono-label muted kicker-latin">{domain.latin}</span>
          </div>
          <h1 className="display-title">{t(domain.name)}</h1>
          <p className="monograph-lead">{t(domain.line)}</p>
          <p className="body-prose domain-overview"><RichText text={t(domain.overview)} /></p>
        </div>

        {/* Domain Four-Quadrant Alignment Bars */}
        <div className="domain-triad-panel">
          <span className="mono-label muted">{t(UI.domain.alignment)}</span>
          <div className="triad-rows">
            {CORE.pillars.map((pillar, i) => {
              const weightPct = Math.round((domain.weights?.[i] || 0.25) * 100);
              return (
                <div key={pillar.id} className="triad-row">
                  <div className="triad-row-head">
                    <span className="mono-label">{pillar.no} · {t(pillar.title)}</span>
                    <span className="mono-label muted">{weightPct}%</span>
                  </div>
                  <p className="muted-copy">{t(domain.axes[pillar.id])}</p>
                  <div className="weight-track" aria-hidden="true">
                    <div
                      className="weight-fill"
                      style={{ width: `${weightPct}%`, backgroundColor: domain.accent }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </header>

      {/* 01 / Local Sub-Plate & Project Moon Switcher */}
      <section className="page-section stagger-2">
        <h2 className="section-label mono-label">{t(UI.domain.subplateTitle)}</h2>

        <div className="sector-grid">
          <DomainSubPlate
            domain={domain}
            activeMoonId={activeMoon?.id}
            onSelectMoon={selectMoon}
            t={t}
          />

          <div className="moon-switcher-col">
            <div className="moon-switcher-list" role="tablist" aria-label={t(UI.domain.subplateTitle)}>
              {moons.map((moon) => {
                const selected = activeMoon?.id === moon.id;
                return (
                  <button
                    key={moon.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`moon-tab ${selected ? 'is-selected' : ''}`}
                    onClick={() => selectMoon(moon.id)}
                  >
                    <div className="moon-tab-top">
                      <span className="mono-label" style={selected ? { color: domain.accent } : undefined}>
                        {moon.code}
                      </span>
                      <span className="moon-tab-status">
                        <StatusMark
                          status={moon.status}
                          size={8}
                          color={selected ? domain.accent : undefined}
                        />
                        <span className="mono-label muted">{t(STATUS[moon.status])}</span>
                      </span>
                    </div>
                    <strong className="moon-tab-title">{t(moon.name)}</strong>
                    <p className="moon-tab-desc">{t(moon.line)}</p>
                  </button>
                );
              })}
            </div>

            {/* Orbital elements readout */}
            <div className="orbital-elements">
              <div className="orbital-elements-head mono-label">
                <span>{lang === 'zh' ? '轨道要素' : 'Orbital Elements'}</span>
                <span className="muted">EPOCH 2026.12</span>
              </div>
              <dl className="orbital-grid">
                {orbitalElements.map((el) => (
                  <div key={el.key} className="orbital-cell">
                    <dt className="mono-label muted">{el.key}</dt>
                    <dd className="mono-value">{el.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Active Project Dossier */}
      {activeMoon && (
        <section className="active-moon-dossier stagger-3" key={activeMoon.id}>
          <header className="monograph-header">
            <div className="monograph-title-col">
              <div className="monograph-kicker">
                <span className="mono-label" style={{ color: domain.accent }}>
                  {activeMoon.code}
                </span>
                <span className="sep">·</span>
                <span className="kicker-status">
                  <StatusMark status={activeMoon.status} size={9} color={domain.accent} />
                  <span className="mono-label">{t(STATUS[activeMoon.status])}</span>
                </span>
                <span className="sep">·</span>
                <span className="mono-label muted">{activeMoon.version}</span>
              </div>
              <h2 className="moon-display">{t(activeMoon.name)}</h2>
              <p className="monograph-lead">{t(activeMoon.line)}</p>
            </div>

            {/* Live Entry + Related Note / GitHub Actions */}
            <div className="monograph-cta-col">
              <div className="action-pair">
                {cloudHref ? (
                  <a
                    href={cloudHref}
                    target="_blank"
                    rel="noreferrer"
                    className="signal-action domain-cta"
                    style={{ backgroundColor: domain.accent, borderColor: domain.accent }}
                  >
                    <span>{t(activeMoon.entry.label)}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : showLocalUrl ? (
                  <a
                    href={activeMoon.entry.local}
                    target="_blank"
                    rel="noreferrer"
                    className="outline-action"
                    style={{ borderColor: domain.accent, color: domain.accent }}
                  >
                    <span>{t(activeMoon.entry.label)}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="planned-action mono-label">
                    {t(activeMoon.entry.label)}
                  </span>
                )}

                {activeMoon.entry?.relay && (
                  <a
                    href={localEnv ? `${SITE_CONFIG.cloudOrigin}${activeMoon.entry.relay}` : activeMoon.entry.relay}
                    target="_blank"
                    rel="noreferrer"
                    className="outline-action"
                  >
                    <span>{lang === 'zh' ? '协作看板' : 'Relay Board'}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}

                <button
                  type="button"
                  className="outline-action"
                  onClick={() => navigate(`#/work/${activeMoon.id}`)}
                >
                  <span>{t(UI.domain.openDossier)}</span>
                  <span aria-hidden="true">→</span>
                </button>

                {activeMoon.github && (
                  <a
                    href={activeMoon.github}
                    target="_blank"
                    rel="noreferrer"
                    className="outline-action"
                  >
                    <span>{t(UI.domain.meta.githubOpen)}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}

                {activeMoon.noteSlug && (
                  <button
                    type="button"
                    className="outline-action"
                    onClick={() => navigate(`#/notes/${activeMoon.noteSlug}`)}
                  >
                    <span>{t(UI.domain.readNote)}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                )}
              </div>

              {cloudHref && showLocalUrl && (
                <a
                  href={activeMoon.entry.local}
                  target="_blank"
                  rel="noreferrer"
                  title={activeMoon.entry.local}
                  className="quiet-link mono-label"
                >
                  {t(UI.domain.meta.localEntry)} ({formatHostPort(activeMoon.entry.local)}) ↗
                </a>
              )}

              {!cloudHref && !showLocalUrl && (
                <p className="cta-note">
                  {activeMoon.entry?.note
                    ? t(activeMoon.entry.note)
                    : activeMoon.status === 'planned' || activeMoon.status === 'incubating'
                      ? t(UI.domain.meta.plannedNote)
                      : t(UI.domain.meta.localOnlyPublicNote)}
                </p>
              )}

              {!cloudHref && showLocalUrl && (
                <p className="cta-note">{t(UI.domain.meta.localOnlyLocalNote)}</p>
              )}
            </div>
          </header>

          {/* Key Figures Strip (only when real figures exist) */}
          {activeMoon.figures && activeMoon.figures.length > 0 && (
            <div className="figures-strip">
              {activeMoon.figures.map((fig) => (
                <div key={fig.label.en} className="figure-cell">
                  <span className="figure-value">{fig.value}</span>
                  <span className="mono-label muted">{t(fig.label)}</span>
                </div>
              ))}
            </div>
          )}

          {/* 12-Col Spec Body */}
          <div className="monograph-grid">
            <aside className="meta-ledger">
              <dl className="meta-list">
                <div className="meta-row">
                  <dt className="mono-label">{t(UI.domain.meta.status)}</dt>
                  <dd className="meta-status">
                    <StatusMark status={activeMoon.status} size={8} color={domain.accent} />
                    <span>{t(STATUS[activeMoon.status])}</span>
                  </dd>
                </div>
                <div className="meta-row">
                  <dt className="mono-label">{t(UI.domain.meta.version)}</dt>
                  <dd className="mono-value">{activeMoon.version}</dd>
                </div>
                <div className="meta-row">
                  <dt className="mono-label">{t(UI.domain.meta.year)}</dt>
                  <dd className="mono-value">{activeMoon.year}</dd>
                </div>
                <div className="meta-row">
                  <dt className="mono-label">{t(UI.domain.meta.role)}</dt>
                  <dd>{t(activeMoon.role)}</dd>
                </div>
                <div className="meta-row">
                  <dt className="mono-label">{t(UI.domain.meta.stack)}</dt>
                  <dd className="stack-list">
                    {activeMoon.stack.map((tech) => (
                      <span key={tech} className="stack-item mono-label">
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
                {activeMoon.basis && (
                  <div className="meta-row">
                    <dt className="mono-label">{t(UI.domain.meta.basis)}</dt>
                    <dd className="muted-copy"><RichText text={t(activeMoon.basis)} /></dd>
                  </div>
                )}
              </dl>
            </aside>

            <div className="monograph-content">
              {/* Case Brief (Problem -> Approach -> Outcome) */}
              {activeMoon.brief && (
                <section className="content-block">
                  <h3 className="section-label mono-label">{t(UI.domain.briefTitle)}</h3>
                  <div className="brief-grid">
                    <div className="brief-row">
                      <span className="mono-label brief-key">{t(UI.domain.briefProblem)}</span>
                      <p className="item-body"><RichText text={t(activeMoon.brief.problem)} /></p>
                    </div>
                    <div className="brief-row">
                      <span className="mono-label brief-key">{t(UI.domain.briefApproach)}</span>
                      <p className="item-body"><RichText text={t(activeMoon.brief.approach)} /></p>
                    </div>
                    <div className="brief-row">
                      <span className="mono-label brief-key">{t(UI.domain.briefOutcome)}</span>
                      <p className="item-body"><RichText text={t(activeMoon.brief.outcome)} /></p>
                    </div>
                  </div>
                </section>
              )}

              {/* Visual Evidence Gallery (Images & Silent Loops) */}
              {mediaList.length > 0 && (
                <section className="content-block">
                  <h3 className="section-label mono-label">{t(UI.domain.mediaTitle)}</h3>
                  <div className="media-grid">
                    {mediaList.map((m, mIdx) => (
                      <figure
                        key={m.src}
                        className={`media-frame ${m.wide ? 'is-wide' : ''}`}
                      >
                        <button
                          type="button"
                          className="media-trigger"
                          onClick={() => setLightboxIdx(mIdx)}
                          aria-label={`${t(m.caption)} (${lang === 'zh' ? '点击放大' : 'Enlarge'})`}
                        >
                          {m.type === 'video' ? (
                            <video
                              src={assetUrl(m.src)}
                              poster={m.poster ? assetUrl(m.poster) : undefined}
                              width={m.w}
                              height={m.h}
                              autoPlay
                              loop
                              muted
                              playsInline
                              preload="metadata"
                            />
                          ) : (
                            <img
                              src={assetUrl(m.src)}
                              alt={t(m.caption)}
                              width={m.w}
                              height={m.h}
                              loading="lazy"
                              decoding="async"
                            />
                          )}
                          <span className="media-zoom-tag mono-label">
                            {m.type === 'video' ? 'LOOP ↗' : 'ZOOM ↗'}
                          </span>
                        </button>
                        <figcaption className="mono-label muted">{t(m.caption)}</figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              )}

              {/* Milestone Roadmap (for planned / blueprint projects) */}
              {activeMoon.roadmap && activeMoon.roadmap.length > 0 && (
                <section className="content-block">
                  <h3 className="section-label mono-label">{t(UI.domain.roadmapTitle)}</h3>
                  <div className="rule-list">
                    {activeMoon.roadmap.map((step) => (
                      <div key={step.phase} className="rule-list-item">
                        <span className="mono-label" style={step.status === 'active' ? { color: domain.accent } : undefined}>
                          {step.phase}
                        </span>
                        <div>
                          <h4 className="item-heading">{t(step.title)}</h4>
                          <p className="item-body"><RichText text={t(step.note)} /></p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section className="content-block">
                <h3 className="section-label mono-label">{t(UI.domain.overview)}</h3>
                <p className="body-prose"><RichText text={t(activeMoon.overview)} /></p>
              </section>

              <section className="content-block">
                <h3 className="section-label mono-label">{t(UI.domain.mechanisms)}</h3>
                <div className="rule-list">
                  {activeMoon.points.map((pt, i) => (
                    <div key={pt.title.en} className="rule-list-item">
                      <span className="mono-label muted">0{i + 1}</span>
                      <div>
                        <h4 className="item-heading">{t(pt.title)}</h4>
                        <p className="item-body"><RichText text={t(pt.body)} /></p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </section>
      )}

      {/* Adjacent Domain Switcher */}
      <nav className="adjacent-rail" aria-label="Adjacent domains">
        <button
          type="button"
          className="adjacent-cell"
          onClick={() => navigate(`#/domains/${prev.slug}`)}
        >
          <span className="mono-label muted">← {prev.no}</span>
          <span className="adjacent-name">{t(prev.name)}</span>
        </button>

        <button
          type="button"
          className="adjacent-cell is-right"
          onClick={() => navigate(`#/domains/${next.slug}`)}
        >
          <span className="mono-label muted">{next.no} →</span>
          <span className="adjacent-name">{t(next.name)}</span>
        </button>
      </nav>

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
