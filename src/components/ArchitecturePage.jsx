import React, { useState } from 'react';
import { CORE, DOMAINS, UI } from '../data/cosmos.js';

/**
 * Four-Quadrant Star Core coordinate diagram.
 * Divides space via orthogonal axes (Q1 Science, Q2 Philosophy, Q3 Ergonomics, Q4 Aesthetics),
 * mapping each Domain Planet 1-to-1 into its quadrant and rendering a 4-axis radar overlay on hover.
 */
function QuadrantPlot({ hoveredSlug, onHoverSlug, navigate, t }) {
  const W = 480;
  const H = 390;
  const cx = 240;
  const cy = 195;
  const maxR = 148;

  // Quadrant layout positions (Top-Left Q1, Top-Right Q2, Bottom-Right Q3, Bottom-Left Q4)
  const quadrantSlots = [
    { pillar: CORE.pillars[0], angleDeg: -135, nx: cx - 86, ny: cy - 68, lx: 22, ly: 32, anchor: 'start' },
    { pillar: CORE.pillars[1], angleDeg: -45, nx: cx + 86, ny: cy - 68, lx: W - 22, ly: 32, anchor: 'end' },
    { pillar: CORE.pillars[2], angleDeg: 45, nx: cx + 86, ny: cy + 68, lx: W - 22, ly: H - 22, anchor: 'end' },
    { pillar: CORE.pillars[3], angleDeg: 135, nx: cx - 86, ny: cy + 68, lx: 22, ly: H - 22, anchor: 'start' },
  ];

  const nodes = DOMAINS.map((domain, idx) => {
    const slot = quadrantSlots[idx % 4];
    return {
      domain,
      slot,
      x: slot.nx,
      y: slot.ny,
      labelAlignLeft: slot.nx < cx,
    };
  });

  const activeNode = nodes.find((n) => n.domain.slug === hoveredSlug) || null;

  // Compute 4-axis radar polygon points along the four quadrant diagonals
  const radarPoints = activeNode
    ? quadrantSlots
        .map((slot, i) => {
          const w = activeNode.domain.weights?.[i] || 0.25;
          const r = 24 + (w / 0.52) * (maxR - 32);
          const rad = (slot.angleDeg * Math.PI) / 180;
          return `${(cx + Math.cos(rad) * r).toFixed(1)},${(cy + Math.sin(rad) * r).toFixed(1)}`;
        })
        .join(' ')
    : null;

  return (
    <div className="ternary-wrap sheet-marks">
      <div className="ternary-head">
        <span className="mono-label muted">{t(UI.arch.quadrantFig)}</span>
        <span
          className="mono-label"
          style={activeNode ? { color: activeNode.domain.accent } : undefined}
        >
          {activeNode
            ? `${activeNode.domain.no} · ${activeNode.domain.weights.map((w) => Math.round(w * 100)).join(' / ')}`
            : 'I · II · III · IV'}
        </span>
      </div>

      <svg className="ternary-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t(UI.arch.quadrantFig)}>
        {/* Concentric reference rings */}
        {[52, 98, maxR].map((r) => (
          <circle key={r} cx={cx} cy={cy} r={r} className="quadrant-ring" />
        ))}

        {/* Orthogonal crosshair axes dividing the 4 quadrants */}
        <line x1={cx - maxR - 18} y1={cy} x2={cx + maxR + 18} y2={cy} className="quadrant-axis" />
        <line x1={cx} y1={cy - maxR - 18} x2={cx} y2={cy + maxR + 18} className="quadrant-axis" />

        {/* Subtle diagonal quadrant bisectors */}
        <line x1={cx - 115} y1={cy - 115} x2={cx + 115} y2={cy + 115} className="quadrant-diag" />
        <line x1={cx + 115} y1={cy - 115} x2={cx - 115} y2={cy + 115} className="quadrant-diag" />

        {/* Corner Quadrant Headers */}
        {quadrantSlots.map((slot) => (
          <text
            key={slot.pillar.id}
            x={slot.lx}
            y={slot.ly}
            textAnchor={slot.anchor}
            className="ternary-vertex-label"
          >
            {slot.pillar.no} · {t(slot.pillar.title)}
          </text>
        ))}

        {/* Dynamic 4-axis weight polygon when hovering a domain */}
        {radarPoints && activeNode && (
          <polygon
            points={radarPoints}
            fill={activeNode.domain.accent}
            fillOpacity="0.1"
            stroke={activeNode.domain.accent}
            strokeWidth="1.2"
            style={{ pointerEvents: 'none' }}
          />
        )}

        {/* Central Star origin */}
        <circle cx={cx} cy={cy} r="3.2" fill="var(--paper)" />

        {/* Domain Nodes placed in their corresponding Quadrant */}
        {nodes.map(({ domain, x, y }) => {
          const isActive = hoveredSlug === domain.slug;
          const goRight = x > cx;
          return (
            <g
              key={domain.slug}
              className={`ternary-node ${isActive ? 'is-active' : ''}`}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => onHoverSlug(domain.slug)}
              onMouseLeave={() => onHoverSlug(null)}
              onClick={() => navigate(`#/domains/${domain.slug}`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate(`#/domains/${domain.slug}`);
                }
              }}
            >
              <circle cx={x} cy={y} r="22" fill="transparent" />
              <circle
                cx={x}
                cy={y}
                r={isActive ? 11 : 7}
                style={isActive ? { stroke: domain.accent } : undefined}
                className="ternary-halo"
              />
              <circle
                cx={x}
                cy={y}
                r="4"
                style={isActive ? { fill: domain.accent } : undefined}
                className="ternary-dot"
              />
              <text
                x={x}
                y={y + (y < cy ? -16 : 22)}
                textAnchor={goRight ? 'middle' : 'middle'}
                className="ternary-node-label"
              >
                {domain.no} {t(domain.plateLabel || domain.name)}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="ternary-caption">{t(UI.arch.quadrantNote)}</p>
    </div>
  );
}

export default function ArchitecturePage({ lang, t, navigate }) {
  const [hoveredSlug, setHoveredSlug] = useState(null);

  return (
    <article className="editorial-page page-enter">
      <div className="subpage-rail">
        <button type="button" className="rail-back mono-label" onClick={() => navigate('#/')}>
          ← {t(UI.domain.back)}
        </button>
        <button
          type="button"
          className="rail-back mono-label"
          onClick={() => navigate('#/resume')}
        >
          {t(UI.arch.switchResume)}
        </button>
      </div>

      {/* L1 Header + Four-Quadrant Star Core Diagram */}
      <section className="arch-hero stagger-1">
        <div className="arch-hero-copy">
          <p className="mono-label eyebrow">{t(UI.arch.eyebrow)}</p>
          <h1 className="display-title">{t(UI.arch.title)}</h1>
          <p className="monograph-lead">{t(CORE.lead)}</p>
          <p className="body-prose">{t(CORE.thesis)}</p>
        </div>

        <QuadrantPlot
          hoveredSlug={hoveredSlug}
          onHoverSlug={setHoveredSlug}
          navigate={navigate}
          t={t}
        />
      </section>

      {/* Four Quadrant Disciplines (2x2 Grid paired 1-to-1 with Planets) */}
      <section className="page-section stagger-2">
        <h2 className="section-label mono-label">{t(UI.arch.pillarsTitle)}</h2>
        <div className="quadrants-grid">
          {CORE.pillars.map((pillar) => {
            const pairedDomain = DOMAINS.find((d) => d.slug === pillar.domainSlug);
            const active = pairedDomain && hoveredSlug === pairedDomain.slug;
            return (
              <div
                key={pillar.id}
                className={`quadrant-cell ${active ? 'is-active' : ''}`}
                style={pairedDomain ? { '--domain-accent': pairedDomain.accent } : undefined}
                onMouseEnter={() => pairedDomain && setHoveredSlug(pairedDomain.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
              >
                <div className="quadrant-cell-head">
                  <span
                    className="mono-label"
                    style={active && pairedDomain ? { color: pairedDomain.accent } : { color: 'var(--signal)' }}
                  >
                    {pillar.quadrant} · {pillar.no}
                  </span>
                  {pairedDomain && (
                    <button
                      type="button"
                      className="quadrant-domain-link mono-label"
                      onClick={() => navigate(`#/domains/${pairedDomain.slug}`)}
                    >
                      ↔ {pairedDomain.no} {t(pairedDomain.plateLabel || pairedDomain.name)} →
                    </button>
                  )}
                </div>
                <h3 className="pillar-title">{t(pillar.title)}</h3>
                <p className="pillar-axiom">{t(pillar.axiom)}</p>
                <p className="item-body">{t(pillar.body)}</p>
                <ul className="principle-list">
                  {pillar.principles.map((pr) => (
                    <li key={pr.en}>{t(pr)}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cross-Domain Four-Quadrant Matrix */}
      <section className="page-section stagger-3">
        <h2 className="section-label mono-label">{t(UI.arch.matrixTitle)}</h2>
        <div className="matrix-scroll">
          <table className="swiss-table">
            <thead>
              <tr>
                <th className="mono-label">{lang === 'zh' ? '领域行星' : 'DOMAIN'}</th>
                {CORE.pillars.map((p) => (
                  <th key={p.id} className="mono-label">
                    {p.no} · {t(p.title)}
                  </th>
                ))}
                <th />
              </tr>
            </thead>
            <tbody>
              {DOMAINS.map((domain) => {
                const isActive = hoveredSlug === domain.slug;
                return (
                  <tr
                    key={domain.slug}
                    className={isActive ? 'is-active' : ''}
                    onMouseEnter={() => setHoveredSlug(domain.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    onClick={() => navigate(`#/domains/${domain.slug}`)}
                  >
                    <td>
                      <span
                        className="mono-label muted"
                        style={isActive ? { color: domain.accent } : undefined}
                      >
                        {domain.no}
                      </span>
                      <span className="table-system-name">{t(domain.name)}</span>
                    </td>
                    {CORE.pillars.map((p) => (
                      <td key={p.id}>{t(domain.axes[p.id])}</td>
                    ))}
                    <td
                      className="table-arrow"
                      style={isActive ? { color: domain.accent } : undefined}
                    >
                      →
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
