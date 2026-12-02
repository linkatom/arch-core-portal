import React from 'react';

/**
 * Blueprint schematic SVG for 03.1 Intelligent Spectrum Workbench (Domain 03: Oscilloscope Paper).
 * Visualizes the synchronized Time–Frequency Waterfall, Instantaneous Spectral Slice,
 * and Spatial Footprint Window connected to a decoupled adapter contract.
 */
export default function SpectrumSchematic({ lang, compact = false }) {
  const W = 820;
  const H = compact ? 360 : 410;
  const wfY = 42;
  const wfH = compact ? 154 : 182;
  const sliceY = wfY + wfH + 22;
  const sliceH = compact ? 104 : 118;

  const waterfallBands = [
    { x: 118, y: wfY + 18, w: 68, h: 42, o: 0.25 },
    { x: 132, y: wfY + 60, w: 46, h: 66, o: 0.42 },
    { x: 248, y: wfY + 26, w: 28, h: wfH - 40, o: 0.68, accent: true },
    { x: 356, y: wfY + 34, w: 84, h: 24, o: 0.28 },
    { x: 374, y: wfY + 78, w: 54, h: 52, o: 0.36 },
  ];

  const slicePts =
    `28,${sliceY + sliceH - 18} 72,${sliceY + sliceH - 22} 118,${sliceY + sliceH - 36} ` +
    `152,${sliceY + sliceH - 58} 178,${sliceY + sliceH - 26} 232,${sliceY + sliceH - 20} ` +
    `262,${sliceY + 18} 292,${sliceY + sliceH - 22} 348,${sliceY + sliceH - 24} ` +
    `398,${sliceY + sliceH - 48} 430,${sliceY + sliceH - 25} 478,${sliceY + sliceH - 18}`;

  return (
    <svg
      className="spectrum-schematic"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={lang === 'zh' ? '智能频谱工作台三维联动架构示意图' : 'Intelligent Spectrum Workbench T-F-S Blueprint'}
    >
      {/* Top Instrument Bus Header */}
      <text x="20" y="24" className="sch-mono">
        {lang === 'zh' ? 'SYNCHRONIZED T–F–S BUS // 零遮挡时频空联动视图' : 'SYNCHRONIZED T–F–S BUS // ZERO-OCCLUSION VIEWPORT'}
      </text>
      <text x={W - 20} y="24" textAnchor="end" className="sch-mono sch-accent">
        ADAPTER PIPELINE · 60 FPS TARGET
      </text>

      {/* Left Column Top: Waterfall History */}
      <rect x="20" y={wfY} width="470" height={wfH} className="sch-frame" />
      <text x="30" y={wfY + 16} className="sch-label">
        {lang === 'zh' ? '01 / 时频瀑布 HISTORY (T × F)' : '01 / WATERFALL (T × F)'}
      </text>
      {[0.25, 0.5, 0.75].map((p) => (
        <line
          key={`wg-${p}`}
          x1={20 + 470 * p}
          y1={wfY + 22}
          x2={20 + 470 * p}
          y2={wfY + wfH}
          className="sch-grid"
        />
      ))}
      {waterfallBands.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={b.y}
          width={b.w}
          height={b.h}
          fill={b.accent ? '#47C4A1' : '#ECEAE4'}
          fillOpacity={b.o}
        />
      ))}
      {/* Synced cursor lines across Waterfall + Slice */}
      <line x1="262" y1={wfY} x2="262" y2={sliceY + sliceH} className="sch-cursor" />
      <line x1="20" y1={wfY + 86} x2="490" y2={wfY + 86} className="sch-cursor-h" />
      <circle cx="262" cy={wfY + 86} r="4.5" fill="#47C4A1" />
      <text x="252" y={wfY + 81} textAnchor="end" className="sch-mono sch-accent">
        LOCK f₀=2.418 GHz · t=-14.2s
      </text>

      {/* Left Column Bottom: Instantaneous Spectral Slice */}
      <rect x="20" y={sliceY} width="470" height={sliceH} className="sch-frame" />
      <text x="30" y={sliceY + 16} className="sch-label">
        {lang === 'zh' ? '02 / 瞬时频谱切片 SLICE (PSD dBm)' : '02 / SPECTRAL SLICE (PSD dBm)'}
      </text>
      <line x1="28" y1={sliceY + sliceH - 18} x2="478" y2={sliceY + sliceH - 18} className="sch-grid" />
      <polyline points={slicePts} fill="none" stroke="#47C4A1" strokeWidth="1.6" />
      <circle cx="262" cy={sliceY + 18} r="3.5" fill="#ECEAE4" />
      <text x="272" y={sliceY + 32} className="sch-mono">
        {lang === 'zh' ? '候选特征标注 · 待人工定性' : 'AI CUE · PENDING VERIFY'}
      </text>

      {/* Right Column: Spatial Coverage & Adapter Stack */}
      <rect x="512" y={wfY} width="288" height={wfH} className="sch-frame" />
      <text x="524" y={wfY + 16} className="sch-label">
        {lang === 'zh' ? '03 / 空间态势窗口 SPATIAL' : '03 / SPATIAL FOOTPRINT'}
      </text>
      <circle cx="656" cy={wfY + wfH / 2 + 8} r="58" className="sch-grid" />
      <circle cx="656" cy={wfY + wfH / 2 + 8} r="34" className="sch-grid" />
      <ellipse
        cx="656"
        cy={wfY + wfH / 2 + 8}
        rx="64"
        ry="24"
        transform={`rotate(-22 656 ${wfY + wfH / 2 + 8})`}
        fill="#47C4A1"
        fillOpacity="0.1"
        stroke="#47C4A1"
        strokeWidth="1.2"
      />
      <circle cx="656" cy={wfY + wfH / 2 + 8} r="4" fill="#ECEAE4" />
      <line x1="490" y1={wfY + 86} x2="592" y2={wfY + wfH / 2 + 8} className="sch-link" />

      {/* Right Column Bottom: Adapter Decoupling Contract */}
      <rect x="512" y={sliceY} width="288" height={sliceH} className="sch-frame" />
      <text x="524" y={sliceY + 16} className="sch-label">
        {lang === 'zh' ? '04 / 信号适配器解耦 CONTRACT' : '04 / ADAPTER CONTRACT'}
      </text>
      {[
        { y: sliceY + 34, label: lang === 'zh' ? '合成演示信号流' : 'SYNTHETIC STREAM' },
        { y: sliceY + 60, label: lang === 'zh' ? '离线回放样本包' : 'OFFLINE REPLAY' },
        { y: sliceY + 86, label: lang === 'zh' ? '辅助标注建议回路' : 'ASSISTED CUES' },
      ].map((row, idx) => (
        <g key={row.label}>
          <rect x="526" y={row.y} width="260" height="20" className="sch-box" />
          <text x="536" y={row.y + 13.5} className="sch-mono">
            0{idx + 1} · {row.label}
          </text>
          <circle cx="772" cy={row.y + 10} r="2.5" fill={idx === 0 ? '#47C4A1' : '#A19E96'} />
        </g>
      ))}
    </svg>
  );
}
