/**
 * Generates 1200x630 Open Graph share plates for every route into
 * public/portal-assets/og/<slug>.png using headless Edge + SVG technical plates.
 *
 *   node scripts/generate-og.mjs
 */
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CORE, DOMAINS, OWNER, RESUME } from '../src/data/cosmos.js';
import { NOTES_META } from '../src/data/notesMeta.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public', 'portal-assets', 'og');

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildPlateHtml({ sheet, kicker, title, sub, accent = '#FF5A1F', metaRight }) {
  const owner = OWNER.name?.zh || CORE.codename;
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; }
  html, body {
    margin: 0; width: 1200px; height: 630px; overflow: hidden;
    background: #0a0a0b; color: #eceae4;
    font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
  }
  .plate {
    position: relative; width: 1200px; height: 630px; padding: 56px 64px;
    display: flex; flex-direction: column; justify-content: space-between;
    background-image:
      linear-gradient(rgba(236,234,228,0.035) 1px, transparent 1px),
      linear-gradient(90deg, rgba(236,234,228,0.035) 1px, transparent 1px);
    background-size: 120px 120px;
  }
  .frame {
    position: absolute; inset: 28px;
    border: 1px solid rgba(236,234,228,0.14);
    pointer-events: none;
  }
  .top {
    display: flex; align-items: center; justify-content: space-between;
    border-bottom: 1px solid rgba(236,234,228,0.14); padding-bottom: 18px;
  }
  .mono {
    font-family: Consolas, ui-monospace, monospace;
    font-size: 15px; letter-spacing: 0.1em; text-transform: uppercase;
  }
  .brand { display: flex; align-items: center; gap: 12px; }
  .dot { width: 10px; height: 10px; border-radius: 50%; background: ${accent}; }
  .muted { color: #a19e96; }
  .main { display: flex; align-items: center; justify-content: space-between; gap: 40px; }
  .copy { max-width: 720px; display: flex; flex-direction: column; gap: 18px; }
  .kicker { color: ${accent}; }
  h1 {
    margin: 0; font-size: 54px; font-weight: 500; line-height: 1.14;
    letter-spacing: -0.02em; color: #eceae4;
  }
  .sub {
    margin: 0; font-size: 22px; line-height: 1.5; color: #a19e96;
  }
  .bottom {
    display: flex; align-items: center; justify-content: space-between;
    border-top: 1px solid rgba(236,234,228,0.14); padding-top: 18px;
    color: #a19e96;
  }
</style>
</head>
<body>
  <div class="plate">
    <div class="frame"></div>
    <div class="top">
      <div class="brand mono">
        <span class="dot"></span>
        <span>${esc(owner)}</span>
        <span class="muted">/ SHEET ${esc(sheet)}</span>
      </div>
      <div class="mono muted">${esc(metaRight)}</div>
    </div>
    <div class="main">
      <div class="copy">
        <div class="mono kicker">${esc(kicker)}</div>
        <h1>${esc(title)}</h1>
        <p class="sub">${esc(sub)}</p>
      </div>
      <svg width="260" height="260" viewBox="0 0 260 260" aria-hidden="true">
        <circle cx="130" cy="130" r="112" fill="none" stroke="rgba(236,234,228,0.16)" stroke-width="1"/>
        <ellipse cx="130" cy="130" rx="100" ry="68" fill="none" stroke="rgba(236,234,228,0.22)" stroke-width="1" transform="rotate(-18 130 130)"/>
        <ellipse cx="130" cy="130" rx="74" ry="48" fill="none" stroke="rgba(236,234,228,0.28)" stroke-width="1" transform="rotate(24 130 130)"/>
        <ellipse cx="130" cy="130" rx="46" ry="30" fill="none" stroke="${accent}" stroke-width="1.3" opacity="0.85"/>
        <line x1="10" y1="130" x2="250" y2="130" stroke="rgba(236,234,228,0.09)" stroke-width="1"/>
        <line x1="130" y1="10" x2="130" y2="250" stroke="rgba(236,234,228,0.09)" stroke-width="1"/>
        <polygon points="130,114 146,130 130,146 114,130" fill="none" stroke="rgba(236,234,228,0.55)" stroke-width="1.2"/>
        <circle cx="130" cy="130" r="5" fill="${accent}"/>
        <circle cx="176" cy="130" r="6" fill="#0a0a0b" stroke="${accent}" stroke-width="2"/>
        <circle cx="176" cy="130" r="2.5" fill="${accent}"/>
      </svg>
    </div>
    <div class="bottom mono">
      <span>${esc(CORE.codename)} // TECHNICAL PLATE v3.1</span>
      <span>${esc(OWNER.role.zh)}</span>
    </div>
  </div>
</body>
</html>`;
}

function getEntries() {
  const entries = [
    {
      name: 'home',
      sheet: '01/04',
      kicker: 'PERSONAL ENGINEERING ATLAS',
      title: CORE.claim.zh.join(''),
      sub: CORE.lead.zh,
      accent: '#FF5A1F',
      metaRight: 'WORKS · 04 DOMAINS',
    },
    {
      name: 'architecture',
      sheet: '02/04',
      kicker: 'METHOD · FOUR QUADRANTS',
      title: '方法 · 四象限星核',
      sub: CORE.lead.zh,
      accent: '#FF5A1F',
      metaRight: 'Q1 · Q2 · Q3 · Q4',
    },
    {
      name: 'resume',
      sheet: '03/04',
      kicker: 'RESUME · BUILDER TRAJECTORY',
      title: OWNER.name?.zh ? `${OWNER.name.zh} · 工程履历` : `${RESUME.codename} · 工程履历`,
      sub: OWNER.role.zh,
      accent: '#FF5A1F',
      metaRight: RESUME.location.zh,
    },
    {
      name: 'notes',
      sheet: '04/04',
      kicker: 'ENGINEERING NOTES',
      title: '工程札记',
      sub: '多智能体协作、科学可视化与技术图版排版的实践拆解。',
      accent: '#FF5A1F',
      metaRight: `${String(NOTES_META.length).padStart(2, '0')} ARTICLES`,
    },
  ];

  for (const d of DOMAINS) {
    entries.push({
      name: `domain-${d.slug}`,
      sheet: `01.${d.no}`,
      kicker: `DOMAIN ${d.no} // ${d.latin}`,
      title: d.name.zh,
      sub: d.line.zh,
      accent: d.accent,
      metaRight: `${String(d.moons?.length || 0).padStart(2, '0')} PROJECTS`,
    });
    for (const m of d.moons || []) {
      entries.push({
        name: `work-${m.id}`,
        sheet: m.code,
        kicker: `DOSSIER ${m.code} // ${m.latin}`,
        title: m.name.zh,
        sub: m.line.zh,
        accent: d.accent,
        metaRight: m.version,
      });
    }
  }

  for (const [i, n] of NOTES_META.entries()) {
    entries.push({
      name: `note-${n.slug}`,
      sheet: `04.0${i + 1}`,
      kicker: `${n.no} · ${n.date}`,
      title: n.title.zh,
      sub: n.summary.zh,
      accent: '#FF5A1F',
      metaRight: `${n.readMinutes} MIN READ`,
    });
  }

  return entries;
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const entries = getEntries();

  for (const entry of entries) {
    await page.setContent(buildPlateHtml(entry), { waitUntil: 'load' });
    const outPath = path.join(OUT_DIR, `${entry.name}.png`);
    await page.screenshot({ path: outPath });
    console.log(`og  portal-assets/og/${entry.name}.png`);
  }

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
