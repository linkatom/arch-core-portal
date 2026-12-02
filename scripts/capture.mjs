/**
 * Headless capture helper built on playwright-core + the system Microsoft Edge
 * (no browser download required).
 *
 *   node scripts/capture.mjs shots [baseUrl] [outDir]   # portal route screenshots (desktop + mobile)
 *   node scripts/capture.mjs cloud [outDir]             # live project screenshots from CloudBase subpaths
 */
import { chromium } from 'playwright-core';
import { preview } from 'vite';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLOUD = 'https://earth-observation-demo-dc30d4676-1302277736.tcloudbaseapp.com';

const ROUTES = [
  ['home', '#/'],
  ['domain-simulation', '#/domains/simulation'],
  ['domain-systems', '#/domains/systems'],
  ['domain-instruments', '#/domains/instruments'],
  ['domain-media', '#/domains/media'],
  ['domain-media-design', '#/domains/media?item=portal-design'],
  ['work-constellation', '#/work/constellation'],
  ['work-hypervolume', '#/work/hypervolume'],
  ['work-muse-office', '#/work/muse-office'],
  ['work-spectrum', '#/work/spectrum'],
  ['work-portal-design', '#/work/portal-design'],
  ['architecture', '#/architecture'],
  ['resume', '#/resume'],
  ['notes', '#/notes'],
  ['note-design', '#/notes/portal-design-system'],
  ['prerender-sim', 'domains/simulation/'],
  ['prerender-work', 'work/muse-office/'],
];

const VIEWPORTS = [
  ['desktop', { width: 1440, height: 900 }],
  ['mobile', { width: 390, height: 844, isMobile: true, deviceScaleFactor: 1 }],
];

async function launch() {
  return chromium.launch({
    channel: 'msedge',
    headless: true,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });
}

async function shots(baseUrl = 'http://127.0.0.1:5180/', outDir = 'shots', routeSubset = null) {
  const out = path.resolve(ROOT, outDir);
  await mkdir(out, { recursive: true });
  const browser = await launch();
  const errors = [];
  const targets = routeSubset ? ROUTES.filter(([n]) => routeSubset.includes(n)) : ROUTES;
  for (const [vpName, vp] of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.isMobile, deviceScaleFactor: vp.deviceScaleFactor || 1, reducedMotion: 'reduce' });
    const page = await context.newPage();
    page.on('pageerror', (e) => errors.push(`[${vpName}] pageerror: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && errors.push(`[${vpName}] console: ${m.text()}`));
    page.on('response', (res) => {
      if (res.status() >= 400) errors.push(`[${vpName}] HTTP ${res.status()} ${res.url()}`);
    });
    for (const [name, hash] of targets) {
      await page.goto(new URL(hash, baseUrl).href, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      const brokenImgs = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('img'));
        for (const img of imgs) {
          img.loading = 'eager';
        }
        await Promise.all(imgs.map((img) => img.decode().catch(() => {})));
        return imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src);
      });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(80);
      if (brokenImgs.length) errors.push(`[${vpName}] ${name}: broken images ${brokenImgs.join(', ')}`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (overflow > 1) errors.push(`[${vpName}] ${name}: horizontal overflow ${overflow}px`);
      await page.screenshot({ path: path.join(out, `${vpName}-${name}.png`), fullPage: true });
      console.log(`shot ${vpName}-${name}`);
    }
    await context.close();
  }
  await browser.close();
  if (errors.length) {
    console.log('\nISSUES:\n' + errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log('\nNo console errors, 4xx/5xx responses, or horizontal overflow.');
  }
}

async function verifyDist(outDir = 'shots-final', only = null) {
  const srv = await preview({ root: ROOT, preview: { host: '127.0.0.1', port: 4182, strictPort: true } });
  const baseUrl = `http://127.0.0.1:4182/`;
  try {
    await shots(baseUrl, outDir, only ? only.split(',') : null);
    if (!only) {
      // Quick interactive check: open lightbox on domain-simulation, toggle EN, open Ctrl+K
      const browser = await launch();
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      await page.goto(new URL('#/domains/simulation', baseUrl).href, { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);
      await page.click('.media-trigger >> nth=0');
      await page.waitForSelector('.lightbox-overlay');
      await page.keyboard.press('Escape');
      await page.keyboard.press('Control+k');
      await page.waitForSelector('.cmd-overlay');
      await page.keyboard.press('Escape');
      await page.click('.lang-switch');
      const lang = await page.evaluate(() => document.documentElement.lang);
      if (lang !== 'en') throw new Error(`Expected lang=en after toggle, got ${lang}`);
      // Reset back to zh for clean localStorage if shared
      await page.click('.lang-switch');
      // Verify DomainPage -> WorkPage transition and Relay Board link
      await page.goto(new URL('#/domains/systems', baseUrl).href, { waitUntil: 'networkidle' });
      await page.waitForTimeout(300);
      await page.click('button:has-text("查看项目全卷")');
      await page.waitForSelector('.work-dossier');
      await page.waitForSelector('a:has-text("协作看板")');
      await page.waitForSelector('a:has-text("GitHub 仓库")');
      console.log('interactive checks ok (lightbox, Ctrl+K, lang switch, Domain -> Work dossier)');
      await browser.close();
    }
  } finally {
    await srv.httpServer.close();
  }
}

async function cloud(outDir = 'scratch-cloud') {
  const out = path.resolve(ROOT, outDir);
  await mkdir(out, { recursive: true });
  const targets = [
    ['joint-observation', '/joint-observation/', 25000],
    ['earth-hypervolume', '/earth-hypervolume/', 25000],
    ['office', '/office/', 20000],
  ];
  const browser = await launch();
  for (const [name, sub, wait] of targets) {
    const context = await browser.newContext({ viewport: { width: 1600, height: 900 } });
    const page = await context.newPage();
    try {
      await page.goto(CLOUD + sub, { waitUntil: 'load', timeout: 60000 });
      await page.waitForTimeout(wait);
      await page.screenshot({ path: path.join(out, `${name}.png`) });
      console.log(`cloud ${name} ok`);
    } catch (e) {
      console.log(`cloud ${name} failed: ${e.message}`);
    }
    await context.close();
  }
  await browser.close();
}

const [mode, ...rest] = process.argv.slice(2);
if (mode === 'shots') await shots(...rest);
else if (mode === 'verify') await verifyDist(...rest);
else if (mode === 'cloud') await cloud(...rest);
else {
  console.log('usage: node scripts/capture.mjs shots [baseUrl] [outDir] | verify [outDir] [routeCsv] | cloud [outDir]');
  process.exitCode = 1;
}
