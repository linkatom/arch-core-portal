/**
 * Post-build prerenderer for static hosting (CloudBase / Vite).
 * Generates per-route index.html with unique title, description, canonical URL,
 * Open Graph tags and <noscript> content, plus sitemap.xml and robots.txt.
 *
 * Runs automatically via `npm run build` (`vite build && node scripts/prerender.mjs`).
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CORE, DOMAINS, OWNER, RESUME, SITE_CONFIG } from '../src/data/cosmos.js';
import { NOTES_META } from '../src/data/notesMeta.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const ORIGIN = (SITE_CONFIG.siteOrigin || SITE_CONFIG.cloudOrigin).replace(/\/+$/, '');

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRoutes() {
  const owner = OWNER.name?.zh || CORE.codename;
  const routes = [
    {
      relPath: '',
      title: `${owner} — ${CORE.index.zh}`,
      description: `${CORE.claim.zh.join('')}：${OWNER.role.zh}`,
      ogImage: 'home',
      noscript: `${CORE.claim.zh.join('')} — ${OWNER.role.zh}`,
    },
    {
      relPath: 'architecture',
      title: `方法（星核）· ${owner}`,
      description: CORE.thesis.zh,
      ogImage: 'architecture',
      noscript: CORE.thesis.zh,
    },
    {
      relPath: 'resume',
      title: `履历 · ${owner}`,
      description: `${OWNER.role.zh} — ${RESUME.bio.zh}`,
      ogImage: 'resume',
      noscript: RESUME.bio.zh,
    },
    {
      relPath: 'notes',
      title: `工程札记 · ${owner}`,
      description: '围绕多智能体协作、科学可视化与技术图版排版的实践拆解。',
      ogImage: 'notes',
      noscript: NOTES_META.map((n) => `${n.title.zh}：${n.summary.zh}`).join(' | '),
    },
  ];

  for (const d of DOMAINS) {
    routes.push({
      relPath: `domains/${d.slug}`,
      title: `${d.name.zh} · ${owner}`,
      description: `${d.line.zh} — ${d.overview.zh}`,
      ogImage: `domain-${d.slug}`,
      noscript: `${d.name.zh}：${d.overview.zh}`,
    });
    for (const m of d.moons || []) {
      routes.push({
        relPath: `work/${m.id}`,
        title: `${m.name.zh} — ${d.name.zh} · ${owner}`,
        description: `${m.line.zh} — ${m.overview.zh}`,
        ogImage: `work-${m.id}`,
        noscript: `${m.name.zh}：${m.brief?.approach?.zh || m.overview.zh}`,
      });
    }
  }

  for (const n of NOTES_META) {
    routes.push({
      relPath: `notes/${n.slug}`,
      title: `${n.title.zh} · ${owner}`,
      description: n.summary.zh,
      ogImage: `note-${n.slug}`,
      noscript: `${n.title.zh} — ${n.summary.zh}`,
    });
  }

  return routes;
}

function stampHtml(template, route) {
  const urlPath = route.relPath ? `/${route.relPath}/` : '/';
  const fullUrl = `${ORIGIN}${urlPath}`;
  const ogImg = `${ORIGIN}/portal-assets/og/${route.ogImage}.png`;

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(route.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/i,
    `<meta name="description" content="${esc(route.description)}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${esc(fullUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:title" content="${esc(route.title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:description" content="${esc(route.description)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${esc(fullUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:image" content="${esc(ogImg)}" />`,
  );
  if (route.noscript) {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    <noscript><p>${esc(route.noscript)}</p></noscript>`,
    );
  }
  return html;
}

async function main() {
  const templatePath = path.join(DIST, 'index.html');
  const template = await readFile(templatePath, 'utf8');
  const routes = buildRoutes();
  const today = new Date().toISOString().slice(0, 10);

  for (const route of routes) {
    const outFile = route.relPath
      ? path.join(DIST, route.relPath, 'index.html')
      : templatePath;
    await mkdir(path.dirname(outFile), { recursive: true });
    await writeFile(outFile, stampHtml(template, route), 'utf8');
    console.log(`prerender  ${route.relPath ? `/${route.relPath}/` : '/'}`);
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => {
    const loc = `${ORIGIN}${r.relPath ? `/${r.relPath}/` : '/'}`;
    return `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`;
  })
  .join('\n')}
</urlset>
`;
  await writeFile(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');
  await writeFile(
    path.join(DIST, 'robots.txt'),
    `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`,
    'utf8',
  );
  console.log(`sitemap.xml + robots.txt (${routes.length} routes)`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
