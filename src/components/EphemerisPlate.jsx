import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CORE, DOMAINS, STATUS, UI } from '../data/cosmos.js';
import StatusMark from './StatusMark.jsx';

const TICKS = Array.from({ length: 72 }, (_, i) => i * 5);
const CARDINALS = [
  { deg: 0, label: '000°' },
  { deg: 90, label: '090°' },
  { deg: 180, label: '180°' },
  { deg: 270, label: '270°' },
];

function pointOnKeplerOrbit({ a, b, c, w, cx, cy, tiltY, theta }) {
  const rxLocal = a * Math.cos(theta) - c;
  const ryLocal = b * Math.sin(theta);
  const rotX = rxLocal * Math.cos(w) - ryLocal * Math.sin(w);
  const rotY = rxLocal * Math.sin(w) + ryLocal * Math.cos(w);
  return {
    x: cx + rotX,
    y: cy + rotY * tiltY,
  };
}

function buildWakeSegments(params, theta) {
  const bands = [
    { start: 0.05, end: 0.22, opacity: 0.42 },
    { start: 0.22, end: 0.42, opacity: 0.22 },
    { start: 0.42, end: 0.65, opacity: 0.09 },
  ];
  return bands.map((band) => {
    const steps = 6;
    const pts = [];
    for (let i = 0; i <= steps; i += 1) {
      const tAngle = theta - (band.start + ((band.end - band.start) * i) / steps);
      const p = pointOnKeplerOrbit({ ...params, theta: tAngle });
      pts.push(`${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`);
    }
    return { d: pts.join(' '), opacity: band.opacity };
  });
}

function DomainPlanetShape({ shape, x, y, isFocused, isLive }) {
  const coreClass = isFocused || isLive ? 'planet-core is-accent' : 'planet-core';

  if (shape === 'diamond') {
    return (
      <>
        <rect
          x={x - 8}
          y={y - 8}
          width="16"
          height="16"
          transform={`rotate(45 ${x} ${y})`}
          className="planet-ring-outer"
        />
        <circle cx={x} cy={y} r="3.4" className={coreClass} />
      </>
    );
  }

  if (shape === 'tilted') {
    return (
      <>
        <ellipse
          cx={x}
          cy={y}
          rx="13"
          ry="5.2"
          transform={`rotate(-28 ${x} ${y})`}
          className="planet-ring-outer"
        />
        <circle cx={x} cy={y} r="4.5" className={coreClass} />
      </>
    );
  }

  if (shape === 'dashed') {
    return (
      <>
        <circle cx={x} cy={y} r="10.5" className="planet-ring-dashed" />
        <circle cx={x} cy={y} r="4" className="planet-ring-dashed" />
      </>
    );
  }

  if (shape === 'cross') {
    return (
      <>
        <circle cx={x} cy={y} r="9.5" className="planet-ring-outer" />
        <line x1={x - 5} y1={y} x2={x + 5} y2={y} className="planet-cross" />
        <line x1={x} y1={y - 5} x2={x} y2={y + 5} className="planet-cross" />
      </>
    );
  }

  // Default: 'concentric'
  return (
    <>
      <circle cx={x} cy={y} r="10" className="planet-ring-outer" />
      <circle cx={x} cy={y} r="4.6" className={coreClass} />
    </>
  );
}

function CelestialInset({ domain, accent, plateH = 600, t }) {
  // Bottom-left technical inset box (x=16, w=116, h=116), anchored to plate bottom
  const bx = 16;
  const by = plateH - 16 - 116;
  const bw = 116;
  const icx = bx + bw / 2;
  const icy = by + 52;
  const insetType = domain ? domain.insetType : 'core';
  const strokeColor = domain ? accent : 'var(--paper-2)';

  return (
    <g className="celestial-inset" aria-hidden="true">
      <rect x={bx} y={by} width={bw} height={bw} className="inset-frame" />
      <line x1={bx} y1={by + 92} x2={bx + bw} y2={by + 92} className="inset-divider" />

      {insetType === 'core' && (
        <g>
          <circle cx={icx} cy={icy} r="24" fill="none" stroke="rgba(236,234,228,0.22)" strokeWidth="1" />
          <line x1={icx - 24} y1={icy} x2={icx + 24} y2={icy} stroke="rgba(236,234,228,0.25)" strokeWidth="1" />
          <line x1={icx} y1={icy - 24} x2={icx} y2={icy + 24} stroke="rgba(236,234,228,0.25)" strokeWidth="1" />
          <polygon
            points={`${icx},${icy - 17} ${icx + 17},${icy} ${icx},${icy + 17} ${icx - 17},${icy}`}
            fill="none"
            stroke="var(--paper-2)"
            strokeWidth="1"
          />
          <circle cx={icx} cy={icy} r="3" fill="var(--paper)" />
        </g>
      )}

      {insetType === 'globe-lattice' && (
        <g stroke={strokeColor} fill="none" strokeWidth="1">
          <circle cx={icx} cy={icy} r="22" opacity="0.85" />
          <ellipse cx={icx} cy={icy} rx="22" ry="9" opacity="0.55" />
          <ellipse cx={icx} cy={icy} rx="9" ry="22" opacity="0.55" />
          <ellipse cx={icx} cy={icy} rx="29" ry="11" transform={`rotate(-26 ${icx} ${icy})`} opacity="0.7" />
        </g>
      )}

      {insetType === 'layered-frames' && (
        <g stroke={strokeColor} fill="none" strokeWidth="1">
          {[38, 28, 18, 8].map((sz, idx) => (
            <rect
              key={sz}
              x={icx - sz / 2}
              y={icy - sz / 2}
              width={sz}
              height={sz}
              opacity={0.45 + idx * 0.16}
            />
          ))}
        </g>
      )}

      {insetType === 'waveform' && (
        <g stroke={strokeColor} fill="none" strokeWidth="1">
          <line x1={bx + 16} y1={icy} x2={bx + bw - 16} y2={icy} opacity="0.3" />
          <polyline
            points={`${bx + 18},${icy} ${bx + 32},${icy - 6} ${bx + 42},${icy + 12} ${bx + 54},${icy - 20} ${bx + 64},${icy + 15} ${bx + 76},${icy - 8} ${bx + 88},${icy + 4} ${bx + 98},${icy}`}
          />
          <polyline
            points={`${bx + 18},${icy + 12} ${bx + 36},${icy + 6} ${bx + 54},${icy - 4} ${bx + 72},${icy + 8} ${bx + 98},${icy + 10}`}
            opacity="0.45"
          />
        </g>
      )}

      {insetType === 'lissajous' && (
        <g stroke={strokeColor} fill="none" strokeWidth="1">
          <ellipse cx={icx} cy={icy} rx="24" ry="11" transform={`rotate(30 ${icx} ${icy})`} opacity="0.7" />
          <ellipse cx={icx} cy={icy} rx="24" ry="11" transform={`rotate(-30 ${icx} ${icy})`} opacity="0.7" />
          <circle cx={icx} cy={icy} r="22" strokeDasharray="2 4" opacity="0.4" />
        </g>
      )}

      <text x={bx + 8} y={by + 107} className="inset-caption">
        {domain ? `${domain.no} · ${domain.moons.length} MOONS` : '00 · 4 QUADRANTS'}
      </text>
    </g>
  );
}

/**
 * Astronomical ephemeris technical plate (Direction A: geometric cartography).
 * Renders Keplerian elliptical domain orbits, fading orbital wakes, satellite orbits,
 * an interactive cursor azimuth pointer, and a geometric celestial inset.
 */
const MIN_TILT_DEG = 0;
const MAX_TILT_DEG = 75;
const DEFAULT_TILT_DEG = 45;

export default function EphemerisPlate({
  activeSlug,
  onHoverSlug,
  navigate,
  t,
}) {
  const svgRef = useRef(null);
  const [tiltDeg, setTiltDeg] = useState(DEFAULT_TILT_DEG);
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState(0);
  const [cursorDeg, setCursorDeg] = useState(null);
  const [cursorPt, setCursorPt] = useState(null);

  const timeRef = useRef(0);
  const scaleRef = useRef(1);
  const activeRef = useRef(activeSlug);
  const pausedRef = useRef(paused);

  activeRef.current = activeSlug;
  pausedRef.current = paused;

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    let rafId = 0;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const targetScale = pausedRef.current ? 0 : activeRef.current ? 0.06 : 1;
      scaleRef.current += (targetScale - scaleRef.current) * 0.1;
      timeRef.current += dt * scaleRef.current;
      setPhase(timeRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const W = 860;
  const H = 560;
  const cx = 446;
  const cy = 278;
  const tiltY = Math.cos((tiltDeg * Math.PI) / 180);
  const tiltPct = `${((tiltDeg - MIN_TILT_DEG) / (MAX_TILT_DEG - MIN_TILT_DEG)) * 100}%`;
  // Fit-to-sheet: when the ecliptic is tilted the plate gains vertical room, so the
  // whole system is drawn at a larger scale instead of leaving dead margins.
  const fit = Math.min(1.24, Math.max(0.92, (H / 2 - 46) / (228 * tiltY + 26)));
  const dialR = 228 * fit;
  const beltR = 212 * fit;

  const featuredDomains = useMemo(
    () => DOMAINS.filter((d) => d.visibility !== 'archive'),
    [],
  );

  const bodies = useMemo(() => {
    const count = featuredDomains.length;
    const minA = 76 * fit;
    const maxA = 184 * fit;
    const step = count > 1 ? (maxA - minA) / (count - 1) : 0;

    return featuredDomains.map((domain, idx) => {
      const a = minA + idx * step;
      const e = domain.eccentricity || 0.06;
      const b = a * Math.sqrt(1 - e * e);
      const c = a * e;
      const periapsisDeg = domain.periapsisDeg || 0;
      const w = (periapsisDeg * Math.PI) / 180;
      const omega = 0.085 / Math.pow(1 + idx * 0.45, 0.85);
      const theta = domain.phase + phase * omega;

      const params = { a, b, c, w, cx, cy, tiltY };
      const { x, y } = pointOnKeplerOrbit({ ...params, theta });
      const wake = buildWakeSegments(params, theta);

      const dx = x - cx;
      const dy = (y - cy) / tiltY;
      const deg = (((Math.atan2(dy, dx) * 180) / Math.PI) % 360 + 360) % 360;
      const au = (Math.hypot(dx, dy) / (260 * fit)).toFixed(2);

      // Radial leader line outward from focus, deflecting vertically away from 0°/180° axis cardinals
      const dist = Math.hypot(x - cx, y - cy) || 1;
      const ux = (x - cx) / dist;
      const uy = (y - cy) / dist;
      const elbowX = x + ux * 24;
      let elbowY = y + uy * 20;
      if (Math.abs(elbowY - cy) < 28) {
        elbowY = cy + (uy >= 0 ? 30 : -30);
      }
      const dirRight = ux >= -0.05;
      const shelfX = elbowX + (dirRight ? 26 : -26);

      // Orbiting satellite moons around this domain planet
      const satR = 21;
      const moons = (domain.moons || []).map((moon, mIdx) => {
        const mAngle = phase * 0.48 + mIdx * ((Math.PI * 2) / Math.max(1, domain.moons.length)) + 0.5;
        return {
          moon,
          mx: x + Math.cos(mAngle) * satR,
          my: y + Math.sin(mAngle) * satR * tiltY,
        };
      });

      return {
        domain,
        a,
        b,
        c,
        periapsisDeg,
        x,
        y,
        wake,
        deg,
        au,
        elbowX,
        elbowY,
        shelfX,
        dirRight,
        satR,
        moons,
      };
    });
  }, [featuredDomains, phase, tiltY, fit]);

  const focusedBody = bodies.find((b) => b.domain.slug === activeSlug) || null;
  const isCoreFocused = activeSlug === 'core';
  const activeAccent = focusedBody ? focusedBody.domain.accent : '#FF5A1F';

  const handlePointerMove = (e) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const sx = ((e.clientX - rect.left) / rect.width) * W;
    const sy = ((e.clientY - rect.top) / rect.height) * H;
    const dx = sx - cx;
    const dy = (sy - cy) / tiltY;
    const ang = (((Math.atan2(dy, dx) * 180) / Math.PI) % 360 + 360) % 360;
    setCursorDeg(ang);
    setCursorPt({ x: sx, y: sy, r: Math.hypot(dx, dy) / (260 * fit) });
  };

  const cursorVernier = useMemo(() => {
    if (cursorDeg == null) return null;
    const rad = (cursorDeg * Math.PI) / 180;
    const px = cx + Math.cos(rad) * (dialR + 4);
    const py = cy + Math.sin(rad) * (dialR + 4) * tiltY;
    const rot = (Math.atan2(Math.sin(rad) * tiltY, Math.cos(rad)) * 180) / Math.PI;
    return { px, py, rot };
  }, [cursorDeg, tiltY]);

  return (
    <div
      className="ephemeris-plate sheet-marks"
      style={{ '--domain-accent': activeAccent }}
    >
      {/* Top Marginalia */}
      <div className="plate-bar plate-top">
        <div className="plate-meta-left">
          <span className="mono-label muted">{t(UI.plate.fig)}</span>
          <span
            className="mono-label focus-readout"
            style={focusedBody ? { color: focusedBody.domain.accent } : undefined}
          >
            {focusedBody
              ? `${focusedBody.domain.no} / ${t(focusedBody.domain.name)}`
              : isCoreFocused
                ? `00 / ${CORE.codename}`
                : `00 / ${CORE.codename}`}
          </span>
        </div>

        <div className="plate-controls">
          <label className="tilt-control mono-label">
            <span className="tilt-label">{t(UI.plate.tilt)}</span>
            <input
              type="range"
              className="tilt-slider"
              min={MIN_TILT_DEG}
              max={MAX_TILT_DEG}
              step={1}
              value={tiltDeg}
              style={{ '--tilt-pct': tiltPct }}
              onChange={(e) => setTiltDeg(Number(e.target.value))}
              aria-label={`${t(UI.plate.tilt)} ${tiltDeg}°`}
              aria-valuetext={`${tiltDeg}°`}
            />
            <span className="tilt-value">{tiltDeg}°</span>
          </label>
          <button
            type="button"
            className="plate-toggle mono-label"
            onClick={() => setPaused((v) => !v)}
          >
            <span className={!paused ? 'is-on' : ''}>{t(UI.plate.motion)}</span>
            <span className="sep">/</span>
            <span className={paused ? 'is-on' : ''}>{t(UI.plate.hold)}</span>
          </button>
        </div>
      </div>

      {/* Main Astronomical SVG Stage */}
      <div className="plate-svg-stage">
        <svg
          ref={svgRef}
          className="plate-svg"
          viewBox={`0 0 ${W} ${H}`}
          onMouseMove={handlePointerMove}
          onMouseLeave={() => {
            setCursorDeg(null);
            setCursorPt(null);
          }}
          role="img"
          aria-label={t(UI.plate.fig)}
        >
          {/* Coordinate Crosshairs */}
          <line x1={cx - dialR - 14} y1={cy} x2={cx + dialR + 14} y2={cy} className="axis-line" />
          <line x1={cx} y1={cy - dialR * tiltY - 14} x2={cx} y2={cy + dialR * tiltY + 14} className="axis-line" />

          {/* Drafting cursor hairlines (instrument crosshair) */}
          {cursorPt && (
            <g className="cursor-hair" aria-hidden="true">
              <line x1={0} y1={cursorPt.y} x2={W} y2={cursorPt.y} />
              <line x1={cursorPt.x} y1={0} x2={cursorPt.x} y2={H} />
              <text
                x={Math.min(cursorPt.x + 8, W - 92)}
                y={Math.max(cursorPt.y - 8, 14)}
                className="cursor-hair-label"
              >
                {`X ${(cursorPt.x - cx).toFixed(0).padStart(4, ' ')} · R ${cursorPt.r.toFixed(2)}`}
              </text>
            </g>
          )}

          {/* Outer Astrolabe Dial & Graduations */}
          <ellipse cx={cx} cy={cy} rx={dialR} ry={dialR * tiltY} className="dial-ring" pathLength="1" />
          {TICKS.map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const isMajor = deg % 30 === 0;
            const inner = dialR - (isMajor ? 8 : 4);
            return (
              <line
                key={deg}
                x1={cx + Math.cos(rad) * inner}
                y1={cy + Math.sin(rad) * inner * tiltY}
                x2={cx + Math.cos(rad) * dialR}
                y2={cy + Math.sin(rad) * dialR * tiltY}
                className={isMajor ? 'dial-tick major' : 'dial-tick'}
                style={{ '--i': idx }}
              />
            );
          })}

          {CARDINALS.map(({ deg, label }) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <text
                key={deg}
                x={cx + Math.cos(rad) * (dialR + 20)}
                y={cy + Math.sin(rad) * (dialR + 20) * tiltY}
                textAnchor="middle"
                dominantBaseline="central"
                className="dial-cardinal"
              >
                {label}
              </text>
            );
          })}

          {/* Cursor Azimuth Vernier Triangle */}
          {cursorVernier && (
            <polygon
              points="-4,0 2,-3 2,3"
              transform={`translate(${cursorVernier.px.toFixed(1)}, ${cursorVernier.py.toFixed(1)}) rotate(${cursorVernier.rot.toFixed(1)})`}
              className="dial-vernier"
            />
          )}

          {/* Outer Archive & Tooling Belt */}
          <ellipse
            cx={cx}
            cy={cy}
            rx={beltR}
            ry={beltR * tiltY}
            className="orbit-belt"
          />

          {/* Keplerian Elliptical Domain Orbits */}
          {bodies.map(({ domain, a, b, c, periapsisDeg }, idx) => {
            const active = activeSlug === domain.slug;
            const planned = domain.status === 'planned' || domain.status === 'incubating';
            return (
              <g
                key={domain.slug}
                transform={`translate(${cx}, ${cy}) scale(1, ${tiltY}) rotate(${periapsisDeg})`}
              >
                <ellipse
                  cx={-c}
                  cy={0}
                  rx={a}
                  ry={b}
                  pathLength={planned ? undefined : 1}
                  style={{ ...(active ? { stroke: domain.accent } : null), '--i': idx }}
                  className={`orbit-ring ${active ? 'is-active' : ''} ${planned ? 'is-planned' : ''}`}
                />
              </g>
            );
          })}

          {/* Geometric Orbital Wake Arcs */}
          <g className="wake-layer">
            {bodies.map(({ domain, wake }) => {
              const active = activeSlug === domain.slug;
              return wake.map((seg, idx) => (
                <path
                  key={`${domain.slug}-wake-${idx}`}
                  d={seg.d}
                  fill="none"
                  stroke={active ? domain.accent : 'var(--paper)'}
                  strokeWidth={active ? 1.2 : 1}
                  opacity={active ? seg.opacity * 1.45 : seg.opacity * 0.55}
                />
              ));
            })}
          </g>

          {/* Radial Focus Projection Vector */}
          {focusedBody && (
            <g className="focus-vector">
              <line
                x1={cx}
                y1={cy}
                x2={focusedBody.x}
                y2={focusedBody.y}
                stroke={focusedBody.domain.accent}
                className="vector-ray"
              />
              <circle
                cx={focusedBody.x}
                cy={focusedBody.y}
                r="17"
                stroke={focusedBody.domain.accent}
                className="vector-reticle"
              />
            </g>
          )}

          {/* Central Four-Quadrant Star Core */}
          <g
            className={`core-group ${isCoreFocused ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onMouseEnter={() => onHoverSlug('core')}
            onMouseLeave={() => onHoverSlug(null)}
            onClick={() => navigate('#/architecture')}
            role="button"
            tabIndex={0}
            aria-label={CORE.codename}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                navigate('#/architecture');
              }
            }}
          >
            <circle cx={cx} cy={cy} r="36" fill="transparent" />
            <circle cx={cx} cy={cy} r="27" className="core-outer-ring" />
            <circle cx={cx} cy={cy} r="17" className="core-inner-ring" />
            <polygon
              points={`${cx},${cy - 13} ${cx + 13},${cy} ${cx},${cy + 13} ${cx - 13},${cy}`}
              className="core-triad"
            />
            <circle cx={cx} cy={cy} r="4.2" className="core-dot" />
            <text x={cx} y={cy + 40} textAnchor="middle" className="core-svg-label">
              {CORE.codename}
            </text>
          </g>

          {/* Orbiting Domain Planets + Satellite Moon Orbits */}
          {bodies.map(({ domain, x, y, elbowX, elbowY, shelfX, dirRight, satR, moons }) => {
            const active = activeSlug === domain.slug;
            const live = domain.status === 'live';

            return (
              <g
                key={domain.slug}
                className={`planet-group ${active ? 'is-active' : ''}`}
                style={{ '--domain-accent': domain.accent }}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => onHoverSlug(domain.slug)}
                onMouseLeave={() => onHoverSlug(null)}
                onClick={() => navigate(`#/domains/${domain.slug}`)}
                role="button"
                tabIndex={0}
                aria-label={`${domain.no} ${t(domain.name)}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`#/domains/${domain.slug}`);
                  }
                }}
              >
                <circle cx={x} cy={y} r="28" fill="transparent" />

                {/* Satellite sub-orbit ring around this Domain Planet */}
                {moons.length > 0 && (
                  <ellipse
                    cx={x}
                    cy={y}
                    rx={satR}
                    ry={satR * tiltY}
                    className={`sat-orbit ${active ? 'is-active' : ''}`}
                  />
                )}

                {/* Project Moons revolving on the satellite orbit */}
                {moons.map(({ moon, mx, my }) => (
                  <g
                    key={moon.id}
                    className="moon-node"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`#/domains/${domain.slug}?item=${moon.id}`);
                    }}
                  >
                    <circle cx={mx} cy={my} r="7" fill="transparent" />
                    <circle
                      cx={mx}
                      cy={my}
                      r={active ? 3.2 : 2.3}
                      className={`moon-dot ${moon.status === 'live' ? 'is-live' : ''} ${
                        moon.status === 'planned' || moon.status === 'incubating' ? 'is-hollow' : ''
                      }`}
                    />
                  </g>
                ))}

                {/* Domain Geometric Body */}
                <DomainPlanetShape
                  shape={domain.shape}
                  x={x}
                  y={y}
                  isFocused={active}
                  isLive={live}
                />

                {/* Precision 45° Drafting Leader Line */}
                <polyline
                  points={`${x},${y} ${elbowX},${elbowY} ${shelfX},${elbowY}`}
                  className="leader-line"
                />
                <text
                  x={shelfX + (dirRight ? 6 : -6)}
                  y={elbowY - 3}
                  textAnchor={dirRight ? 'start' : 'end'}
                  className="leader-no"
                >
                  {domain.no}
                </text>
                <text
                  x={shelfX + (dirRight ? 6 : -6)}
                  y={elbowY + 11}
                  textAnchor={dirRight ? 'start' : 'end'}
                  className="leader-name"
                >
                  {t(domain.plateLabel || domain.name)}
                </text>
              </g>
            );
          })}

          {/* Celestial Geometric Inset Diagram */}
          <CelestialInset
            domain={focusedBody?.domain || null}
            accent={activeAccent}
            plateH={H}
            t={t}
          />

          {/* Drawing Title Block (cartouche) */}
          <g className="title-block" aria-hidden="true">
            <rect x={W - 16 - 176} y={H - 16 - 72} width="176" height="72" className="inset-frame" />
            <line x1={W - 16 - 176} y1={H - 16 - 48} x2={W - 16} y2={H - 16 - 48} className="inset-divider" />
            <line x1={W - 16 - 176} y1={H - 16 - 24} x2={W - 16} y2={H - 16 - 24} className="inset-divider" />
            <line x1={W - 16 - 88} y1={H - 16 - 72} x2={W - 16 - 88} y2={H - 16 - 48} className="inset-divider" />
            <line x1={W - 16 - 88} y1={H - 16 - 24} x2={W - 16 - 88} y2={H - 16} className="inset-divider" />

            <text x={W - 16 - 168} y={H - 16 - 56} className="tb-key">SHEET</text>
            <text x={W - 16 - 96} y={H - 16 - 56} textAnchor="end" className="tb-val">01/04</text>
            <text x={W - 16 - 80} y={H - 16 - 56} className="tb-key">REV</text>
            <text x={W - 16 - 8} y={H - 16 - 56} textAnchor="end" className="tb-val">3.0</text>

            <text x={W - 16 - 168} y={H - 16 - 32} className="tb-key">EPOCH</text>
            <text
              x={W - 16 - 8}
              y={H - 16 - 32}
              textAnchor="end"
              className={`tb-val ${paused ? '' : 'is-live'}`}
            >
              {`T+${phase.toFixed(1).padStart(7, '0')}`}
            </text>

            <text x={W - 16 - 168} y={H - 16 - 8} className="tb-key">PROJ</text>
            <text x={W - 16 - 96} y={H - 16 - 8} textAnchor="end" className="tb-val">
              {tiltDeg === 0 ? 'ORTHO' : `ECL ${tiltDeg}°`}
            </text>
            <text x={W - 16 - 80} y={H - 16 - 8} className="tb-key">SCALE</text>
            <text x={W - 16 - 8} y={H - 16 - 8} textAnchor="end" className="tb-val">
              {`×${fit.toFixed(2)}`}
            </text>
          </g>
        </svg>
      </div>

      {/* Fixed-Width & Fixed-Height Bottom Telemetry Strip */}
      <div className="plate-bar plate-bottom">
        <div className="plate-telemetry mono-label">
          {focusedBody ? (
            <span className="telemetry-line">
              <span style={{ color: focusedBody.domain.accent }}>
                AZ {focusedBody.deg.toFixed(1)}°
              </span>
              <span className="sep"> · </span>
              <span>R {focusedBody.au} AU</span>
              <span className="sep"> · </span>
              <span>
                {focusedBody.domain.moons.map((m) => `${m.code} ${t(m.name)}`).join(' / ')}
              </span>
            </span>
          ) : cursorDeg != null ? (
            <span className="telemetry-line">
              <span>CURSOR AZ {cursorDeg.toFixed(1)}°</span>
              <span className="sep"> · </span>
              <span className="muted">
                {tiltDeg === 0 ? 'ORTHOGRAPHIC 0°' : `ECLIPTIC ${tiltDeg}°`}
              </span>
            </span>
          ) : (
            <span
              className="telemetry-line telemetry-core-link"
              onClick={() => navigate('#/architecture')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate('#/architecture');
                }
              }}
            >
              {t(UI.plate.idleReadout)}
            </span>
          )}
        </div>

        <div className="plate-legend" aria-label="Status Legend">
          {['live', 'active', 'integrating', 'planned'].map((key) => (
            <span key={key} className="legend-item mono-label">
              <StatusMark status={key} size={8} />
              <span>{t(STATUS[key])}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
